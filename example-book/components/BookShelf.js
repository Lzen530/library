'use client';

import { useEffect, useState } from 'react';
import GenreSection from '@/components/GenreSection';
import BookForm from '@/components/BookForm';
import { genres } from '@/data/books';

const storageKey = 'my-bookshelf';

function isValidShelf(items) {
  return Array.isArray(items) && items.every((book) =>
    book && (typeof book.id === 'string' || Number.isInteger(book.id)) &&
    typeof book.title === 'string' && book.title.trim() &&
    typeof book.author === 'string' && genres.some(({ id }) => id === book.genre) &&
    Number.isInteger(book.rating) && book.rating >= 1 && book.rating <= 5 &&
    typeof book.isRead === 'boolean'
  ) && new Set(items.map((book) => String(book.id))).size === items.length;
}

export default function BookShelf({ initialBooks }) {
  const [query, setQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [books, setBooks] = useState(initialBooks);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (isValidShelf(saved)) {
        setBooks(saved.map((book) => ({
          ...book,
          isCustom: !initialBooks.some(({ id }) => id === book.id),
        })));
      }
    } catch {
      // 저장소를 읽을 수 없으면 기본 책장을 사용한다.
    }
    setLoaded(true);
  }, [initialBooks]);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(books));
    } catch {
      // 저장 공간이 부족해도 현재 화면에서 편집할 수 있다.
    }
  }, [books, loaded]);

  const searchTerm = query.trim().toLowerCase();
  const filteredBooks = books.filter((book) =>
    (selectedGenre === 'all' || book.genre === selectedGenre) &&
    book.title.toLowerCase().includes(searchTerm)
  );
  const totalBooks = books.length;
  const finishedBooks = books.filter((book) => book.isRead).length;
  const progress = totalBooks === 0 ? 0 : Math.round((finishedBooks / totalBooks) * 100);
  const recommendations = books.filter((book) => book.rating === 5).map((book) => book.title);

  function toggleRead(id) {
    setBooks((currentBooks) => currentBooks.map((book) =>
      book.id === id ? { ...book, isRead: !book.isRead } : book
    ));
  }

  function changeRating(id, rating) {
    setBooks((current) => current.map((book) =>
      book.id === id ? { ...book, rating } : book
    ));
  }

  function addBook(fields) {
    const book = {
      ...fields, id: String(Date.now()), rating: 1,
      isRead: false, isBest: false, isCustom: true,
    };
    setBooks((current) => [...current, book]);
    setQuery('');
    setSelectedGenre('all');
  }

  function deleteBook(id) {
    setBooks((current) => current.filter((book) => book.id !== id));
  }

  return (
    <>
      <section className="reading-overview" aria-label="독서 현황">
        <div className="summary-grid">
          <p className="summary-item">전체 <strong>{totalBooks}권</strong></p>
          <p className="summary-item">다 읽은 책 <strong>{finishedBooks}권</strong></p>
          <p className="summary-item">독서 진행률 <strong>{progress}%</strong></p>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-label="독서 진행률"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </section>

      {recommendations.length > 0 && (
        <aside className="recommendation">
          <span className="recommendation-star" aria-hidden="true">★</span>
          <p><strong>별점 5점 추천:</strong> {recommendations.join(', ')}</p>
        </aside>
      )}

      <BookForm genres={genres} onAdd={addBook} />

      <div className="shelf-controls">
        <label htmlFor="book-search">책 제목 검색</label>
        <input
          id="book-search"
          type="search"
          placeholder="책 제목을 입력하세요"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="genre-tabs" role="group" aria-label="장르 선택">
          {[{ id: 'all', name: '전체' }, ...genres].map(({ id, name }) => (
            <button
              key={id}
              type="button"
              aria-pressed={selectedGenre === id}
              onClick={() => setSelectedGenre(id)}
            >
              {name}
            </button>
          ))}
        </div>
        <p role="status">
          검색 결과 {filteredBooks.length}권
          {filteredBooks.length === 0 && (
            <span className="empty-message">조건에 맞는 책이 없습니다.</span>
          )}
        </p>
      </div>

      {filteredBooks.length > 0 && genres
        .filter((genre) => selectedGenre === 'all' || genre.id === selectedGenre)
        .map((genre) => (
          <GenreSection
            key={genre.id}
            label={genre.title}
            books={filteredBooks.filter((book) => book.genre === genre.id)}
            onToggleRead={toggleRead}
            onChangeRating={changeRating}
            onDelete={deleteBook}
          />
        ))}
    </>
  );
}
