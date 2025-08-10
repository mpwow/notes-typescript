import styles from "./Main.module.scss"
import {useCallback, useMemo} from "react";
import Header from "../../components/Header/Header.tsx";
import NotesForm from "../../components/NotesForm/NotesForm.tsx";
import Search from "../../components/Search/Search.tsx";
import TagList from "../../components/TagsList/TagsList.tsx";
import NotesList from "../../components/NotesList/NotesList.tsx";
import {useNotesStore} from "../../store/noteStore.ts";


function Main() {
    const {
        notes,
        searchQuery,
        addNote,
        deleteNote,
        setSearchQuery
    } = useNotesStore();

    const uniqueTags = useMemo(() => {
        return Array.from(new Set(notes.flatMap(note => note.tags)));
    }, [notes]);

    const filteredNotes = useMemo(() => {
        return notes.filter(note =>
            note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
            note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
        );
    }, [notes, searchQuery]);

    const onTagClick = useCallback((tag: string) => {
        setSearchQuery(tag);
    }, [setSearchQuery])

    return (
        <div className={styles.app}>
            <div className={styles.container}>
                <Header count={notes.length}/>
                <NotesForm onAddNote={addNote}/>
                <Search value={searchQuery} onChange={setSearchQuery}/>
                <TagList tags={uniqueTags} onTagClick={onTagClick}/>
                <NotesList notes={filteredNotes} deleteNote={deleteNote}/>
            </div>
        </div>
    )
}

export default Main
