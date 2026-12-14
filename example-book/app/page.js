import BookShelf from '@/components/BookShelf';
import books from '@/data/books';

export default function Home() {
  return (
    <main>
      <BookShelf initialBooks={books} />
    </main>
  );
}
