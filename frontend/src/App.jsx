import { useState, useEffect } from 'react';
import NoteList from './NotesApp/NoteList';
import Notes from './NotesApp/Notes';
import './App.css'

export default function App() {

  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    try {
      const response = await fetch('http://localhost:7070/notes');
      const data = await response.json();
      setNotes(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async (content) => {
    try {
      await fetch('http://localhost:7070/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ content })
      });
      fetchNotes();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteNote = async (id) => {
    try {
      await fetch(`http://localhost:7070/notes/${id}`, {
        method: 'DELETE'
      });
      fetchNotes();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="container">
        <header className={'header'}>
          <div className={'title'}>Notes</div>
          <button className={'btn-update'} onClick={fetchNotes}>
            <span className={'material-icons'}>refresh</span>
          </button>
        </header>
        <div className={'note_list'}>
          {notes.map((note) =>
            <div className={'notes'} key={note.id}>
              <NoteList key={note.id} note={note} onDelete={deleteNote} />
            </div>
          )}
        </div>
        <Notes onAdd={addNote} />
      </div>
    </>
  );
};
