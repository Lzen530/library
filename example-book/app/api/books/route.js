import books from '@/data/books';

export function GET(request) {
  const genre = request.nextUrl.searchParams.get('genre');
  return Response.json(genre === null ? books : books.filter((book) => book.genre === genre));
}
