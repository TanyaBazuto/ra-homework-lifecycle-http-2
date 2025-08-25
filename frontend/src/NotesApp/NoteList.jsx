import '../App.css';

export default function NoteList({ note, onDelete }) {

  return (
    <div className={'note'}>
      <div className={'note_wrapper'}>
        <p className={'note_text'}>{note.content}</p>
        <button className={'btn-delete'} onClick={() => onDelete(note.id)}>
        </button>
      </div>
    </div>
  );
};
