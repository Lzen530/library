import Link from 'next/link';
import { notFound } from 'next/navigation';
import books, { genres } from '@/data/books';

export function generateStaticParams() {
  return books.map(({ id }) => ({ id }));
}

async function getBook(params) {
  const { id } = await params;
  const book = books.find((item) => item.id === id || encodeURIComponent(item.id) === id);
  if (!book) notFound();
  return book;
}

export async function generateMetadata({ params }) {
  const book = await getBook(params);
  return { title: book.title, description: book.description };
}

export default async function BookDetail({ params }) {
  const book = await getBook(params);
  const genre = genres.find((item) => item.id === book.genre);

  return (
    <main className="book-detail">
      <h2>{book.title}</h2>
      <p>{book.author} · {genre.name}</p>
      <p className="book-rating" aria-label={`별점 ${book.rating}점`}>
        {'★'.repeat(book.rating)}{'☆'.repeat(5 - book.rating)}
      </p>
      <h3>도서 소개</h3>
      <p>{book.description}</p>
      <Link href="/">← 책장으로 돌아가기</Link>
    </main>
  );
}
