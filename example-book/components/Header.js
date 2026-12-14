import Link from 'next/link';

export default function Header() {
  return (
    <header className="library-header">
      <h1><Link href="/"><span aria-hidden="true">📚</span> 나의 책장</Link></h1>
    </header>
  );
}
