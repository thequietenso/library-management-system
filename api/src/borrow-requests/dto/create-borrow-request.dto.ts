import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateBorrowRequestDto {
  @IsInt()
  bookId: number;

  @IsOptional()
  @IsString()
  notes?: string;
}
