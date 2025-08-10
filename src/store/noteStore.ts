import {create} from 'zustand';
import type {NoteType} from "../types";

type NotesStore = {
    notes: NoteType[];
    searchQuery: string;
    addNote: (note: NoteType) => void;
    deleteNote: (id: string) => void;
    setSearchQuery: (searchQuery: string) => void;
}

export const useNotesStore = create<NotesStore>((set) => ({
    notes: [],
    searchQuery: '',
    addNote: (note) =>
        set((state) => ({notes: [...state.notes, note]})),
    deleteNote: (id) =>
        set((state) => ({notes: state.notes.filter(note => note.id !== id)})),
    setSearchQuery: (query) =>
        set({searchQuery: query}),
}))
