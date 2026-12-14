export default function StarRating({ id, rating, onChangeRating }) {
  return (
    <div className="book-rating" role="group" aria-label={`별점 ${rating}점`}>
      {[1, 2, 3, 4, 5].map((score) => (
        <button key={score} type="button" aria-label={`${score}점`}
          aria-pressed={score === rating} onClick={() => onChangeRating(id, score)}>
          {score <= rating ? '★' : '☆'}
        </button>
      ))}
    </div>
  );
}
