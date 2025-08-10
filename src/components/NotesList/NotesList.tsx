// NotesList.tsx
import styles from "./NotesList.module.scss";
import Note from "../Note/Note";
import type { NoteType } from '../../types'

// Пропсы компонента NotesList
type NotesListProps = {
    notes: NoteType[];
    deleteNote: (id: string) => void;
};

const NotesList = ({ notes, deleteNote }: NotesListProps) => {
    return (
        <div className={styles.notesList}>
            {notes.map((note : NoteType) => (
                <Note
                    key={note.id}
                    id={note.id}
                    title={note.title}
                    content={note.content}
                    tags={note.tags}
                    onDelete={() => deleteNote(note.id)}
                />
            ))}
        </div>
    );
};

export default NotesList;
