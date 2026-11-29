import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { BorrowStatus } from '@prisma/client';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });
    if (!book) {
      throw new NotFoundException(`Book ${dto.bookId} not found`);
    }
    if (book.availableCopies < 1) {
      throw new BadRequestException('No copies available');
    }

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: dto.bookId,
        notes: dto.notes,
        status: BorrowStatus.PENDING,
      },
      include: { book: true, user: { select: { id: true, email: true, name: true } } },
    });
  }

  findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        book: true,
        user: { select: { id: true, email: true, name: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  findMine(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      include: { book: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const req = await this.prisma.borrowRequest.findUnique({
      where: { id },
      include: {
        book: true,
        user: { select: { id: true, email: true, name: true } },
      },
    });
    if (!req) {
      throw new NotFoundException(`Borrow request ${id} not found`);
    }
    return req;
  }

  /**
   * Librarian-only status update.
   * When status becomes RETURNED and return is late, fineAmount is calculated.
   */
  async updateStatus(id: number, dto: UpdateBorrowRequestDto) {
    const existing = await this.findOne(id);

    let fineAmount = existing.fineAmount;
    let returnDate = existing.returnDate;
    let dueDate = existing.dueDate;

    if (dto.dueDate) {
      dueDate = new Date(dto.dueDate);
    }

    if (dto.status === BorrowStatus.RETURNED) {
      returnDate = dto.returnDate ? new Date(dto.returnDate) : new Date();

      if (dueDate) {
        fineAmount = calculateFine(dueDate, returnDate);
      }
    }

    // When approved → borrowed, set a default due date (14 days) if none given
    if (
      dto.status === BorrowStatus.BORROWED &&
      !dueDate &&
      !dto.dueDate
    ) {
      dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 14);
    }

    // Adjust available copies
    if (
      dto.status === BorrowStatus.BORROWED &&
      existing.status !== BorrowStatus.BORROWED
    ) {
      await this.prisma.book.update({
        where: { id: existing.bookId },
        data: { availableCopies: { decrement: 1 } },
      });
    }

    if (
      dto.status === BorrowStatus.RETURNED &&
      existing.status === BorrowStatus.BORROWED
    ) {
      await this.prisma.book.update({
        where: { id: existing.bookId },
        data: { availableCopies: { increment: 1 } },
      });
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: dto.status,
        dueDate,
        returnDate,
        fineAmount,
        notes: dto.notes ?? existing.notes,
      },
      include: {
        book: true,
        user: { select: { id: true, email: true, name: true } },
      },
    });
  }
}
