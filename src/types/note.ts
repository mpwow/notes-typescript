import type { Tag } from './tag';

export type NoteType = {
    id: string;
    title: string;
    content: string;
    tags: Tag[];
};