import styles from './Search.module.scss';

type SearchProps = {
    value: string;
    onChange: (value: string) => void;
}

function Search ({ value, onChange }: SearchProps)  {
    return (
        <input className={styles.search} type="text" placeholder="Поиск заметок..." value={value}
               onChange={(e) => onChange(e.target.value)}/>
    )
}

export default Search;