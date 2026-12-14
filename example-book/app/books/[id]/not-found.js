import Link from 'next/link';

export default function BookNotFound() {
  return (
    <main className="book-detail">
      <h2>도서를 찾을 수 없습니다.</h2>
      <Link href="/">← 책장으로 돌아가기</Link>
    </main>
  );
}
