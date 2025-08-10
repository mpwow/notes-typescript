import Note from "../../components/Note/Note.tsx";
import {Link, useNavigate, useParams} from "react-router-dom";
import styles from "./SingleNote.module.scss";
import type {NoteType} from "../../types";
import {useEffect} from "react";
import {useNotesStore} from "../../store/noteStore.ts";


export function SingleNote() {
    const {notes} = useNotesStore();
    const params = useParams<{ noteId: string }>();
    const noteToRender: NoteType | undefined = notes.find((note) => note.id === params.noteId);
    const navigate = useNavigate();

    useEffect(() => {
        if (!noteToRender && params.noteId) {
            navigate('/404', {replace: true});
        }
    }, [navigate, noteToRender, params.noteId]);


    if (!noteToRender) {
        return null; // TO DO - добавить очко загрузки
    }

    return (
        <div className={styles.container}>
            <Link to="/">
                <span className={styles.return}>
                    На главную
                </span>
            </Link>
            <Note title={noteToRender.title} content={noteToRender.content} tags={noteToRender.tags}
                  id={noteToRender.id} NoteOpenedAsSinglePage={true}/>
        </div>
    )
}