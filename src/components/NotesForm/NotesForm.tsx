import styles from "./NotesForm.module.scss";
import {useState} from "react";

type NoteFormData = {
    title: string;
    content: string;
    tags: string;
}

type NotesFormProps = {
    onAddNote: (note: {
        id: string,
        title: string,
        content: string,
        tags: string[];
    }) => void;
};

function NotesForm({ onAddNote }: NotesFormProps) {
    const [formData, setFormData] = useState<NoteFormData>({
        title: '',
        content: '',
        tags: ''
    });
    const [error, setError] = useState<string>('');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }))

        setError('');
    }

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (formData.title.length === 0) {
            setError('Укажите заголовок');
            return;
        }

        onAddNote({
            id: (Math.random() * 1000).toString(),
            title: formData.title,
            content: formData.content,
            tags: formData.tags.length ? formData.tags.split(',') : []
        });


        setFormData({
            title: '',
            content: '',
            tags: ''
        })
    }

    return (
        <form className={styles.notesForm} onSubmit={onSubmit}>
            <input
                type="text"
                name="title"
                placeholder="Заголовок заметки"
                value={formData.title}
                onChange={handleInputChange}
                className={styles.inputField}
            />
            {error && <span className={styles.error}>{error}</span>}

            <textarea
                name="content"
                placeholder="Содержание заметки"
                value={formData.content}
                onChange={handleInputChange}
                className={styles.inputField}
            />

            <input
                type="text"
                name="tags"
                placeholder="Теги (через запятую)"
                value={formData.tags}
                onChange={handleInputChange}
                className={styles.inputField}
            />

            <button type="submit" className={styles.button}>
                Добавить заметку
            </button>
        </form>
    );
}

export default NotesForm;