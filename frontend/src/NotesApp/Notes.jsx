import { useState } from 'react';
import '../App.css';

export default function Notes ({ onAdd }) {
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (content.trim()) {
      onAdd(content);
      setContent('');
    }
  };

  return (

    <form className="new-note_wrapper" onSubmit={handleSubmit}>
      <header className={'new-note_header'}>
      </header>
      <div className={'new-note_title'}>New Note</div>
      <div className="textarea-wrapper">
        <textarea
          className="new-note_input"
          name="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="8"
        ></textarea>
        <button className="btn-create"></button>
      </div>
    </form>

  );
};