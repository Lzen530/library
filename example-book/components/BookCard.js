import Link from 'next/link';
import StarRating from './StarRating';

export default function BookCard({
  id, title, author, rating = 1, isRead = false, isBest = false, isCustom = false,
  onToggleRead, onChangeRating, onDelete,
}) {
  return (
    <article className="book-card">
      <h3 className="book-title">
        {isCustom ? title : <Link href={`/books/${id}`}>{title}</Link>}
        {isCustom && <span className="best-badge">내가 추가</span>}
        {isBest && <span className="best-badge">BEST</span>}
      </h3>
      <p className="book-author">{author}</p>
      <StarRating id={id} rating={rating} onChangeRating={onChangeRating} />
      <div className="book-actions">
        <button type="button" onClick={() => onToggleRead(id)}
          className={isRead ? 'book-status book-status-read' : 'book-status book-status-reading'}>
          {isRead ? '✅ 다 읽음' : '📖 읽는 중'}
        </button>
        <button type="button" className="delete" onClick={() => onDelete(id)}>삭제</button>
      </div>
    </article>
  );
}
