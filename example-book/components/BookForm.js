import { useState } from 'react';

export default function BookForm({ genres, onAdd }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('novel');

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) return;
    onAdd({ title: title.trim(), author: author.trim(), genre });
    setTitle('');
    setAuthor('');
    setGenre('novel');
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <label>도서 제목
        <input required pattern=".*\S.*" title="제목을 입력하세요" value={title}
          onChange={(event) => setTitle(event.target.value)} />
      </label>
      <label>저자
        <input value={author} onChange={(event) => setAuthor(event.target.value)} />
      </label>
      <label>장르
        <select value={genre} onChange={(event) => setGenre(event.target.value)}>
          {genres.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
        </select>
      </label>
      <button type="submit">도서 추가</button>
    </form>
  );
}
