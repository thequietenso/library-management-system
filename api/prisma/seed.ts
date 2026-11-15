import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  await prisma.review.deleteMany();
  await prisma.book.deleteMany();
  await prisma.genre.deleteMany();
  await prisma.user.deleteMany();

  // Create a librarian and a patron
  const hashedPassword = await bcrypt.hash('password123', 10);

  await prisma.user.create({
    data: {
      email: 'librarian@library.com',
      password: hashedPassword,
      name: 'Adayo Librarian',
      role: 'LIBRARIAN',
    },
  });

  await prisma.user.create({
    data: {
      email: 'patron@library.com',
      password: hashedPassword,
      name: 'Adayo Patron',
      role: 'PATRON',
    },
  });

  const genres = await Promise.all([
    prisma.genre.create({ data: { name: 'Fantasy', slug: 'fantasy' } }),
    prisma.genre.create({ data: { name: 'Science Fiction', slug: 'science-fiction' } }),
    prisma.genre.create({ data: { name: 'Mystery', slug: 'mystery' } }),
    prisma.genre.create({ data: { name: 'Biography', slug: 'biography' } }),
  ]);

  const getGenreId = (name: string) => {
    const g = genres.find((g) => g.name === name);
    if (!g) throw new Error(`Genre ${name} not found`);
    return g.id;
  };

  const books = [
    { title: 'The Hobbit', author: 'J.R.R. Tolkien', isbn: '9780547928227', totalCopies: 5, genreId: getGenreId('Fantasy') },
    { title: 'The Name of the Wind', author: 'Patrick Rothfuss', isbn: '9780756404741', totalCopies: 3, genreId: getGenreId('Fantasy') },
    { title: 'A Game of Thrones', author: 'George R.R. Martin', isbn: '9780553386790', totalCopies: 4, genreId: getGenreId('Fantasy') },
    { title: 'Dune', author: 'Frank Herbert', isbn: '9780441172719', totalCopies: 4, genreId: getGenreId('Science Fiction') },
    { title: 'Neuromancer', author: 'William Gibson', isbn: '9780441569595', totalCopies: 2, genreId: getGenreId('Science Fiction') },
    { title: 'The Martian', author: 'Andy Weir', isbn: '9780553418026', totalCopies: 5, genreId: getGenreId('Science Fiction') },
    { title: 'The Big Sleep', author: 'Raymond Chandler', isbn: '9780394752631', totalCopies: 3, genreId: getGenreId('Mystery') },
    { title: 'Gone Girl', author: 'Gillian Flynn', isbn: '9780307588371', totalCopies: 4, genreId: getGenreId('Mystery') },
    { title: 'Educated', author: 'Tara Westover', isbn: '9780399590504', totalCopies: 4, genreId: getGenreId('Biography') },
    { title: 'Steve Jobs', author: 'Walter Isaacson', isbn: '9781451648539', totalCopies: 3, genreId: getGenreId('Biography') },
    { title: 'Becoming', author: 'Michelle Obama', isbn: '9781524763138', totalCopies: 5, genreId: getGenreId('Biography') },
    { title: 'Foundation', author: 'Isaac Asimov', isbn: '9780553293357', totalCopies: 3, genreId: getGenreId('Science Fiction') },
    { title: 'The Way of Kings', author: 'Brandon Sanderson', isbn: '9780765326355', totalCopies: 3, genreId: getGenreId('Fantasy') },
    { title: 'The Girl with the Dragon Tattoo', author: 'Stieg Larsson', isbn: '9780307454546', totalCopies: 3, genreId: getGenreId('Mystery') },
    { title: 'Pride and Prejudice', author: 'Jane Austen', isbn: '9780141439518', totalCopies: 4, genreId: getGenreId('Fantasy') },
  ];

  for (const book of books) {
    await prisma.book.create({
      data: {
        ...book,
        availableCopies: book.totalCopies,
      },
    });
  }

  console.log(`Created ${genres.length} genres and ${books.length} books`);
  console.log('Seed users:');
  console.log('  librarian@library.com / password123  (LIBRARIAN)');
  console.log('  patron@library.com / password123     (PATRON)');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
