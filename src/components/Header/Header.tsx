import styles from "./Header.module.scss";
import {ThemeContext} from "../../contexts/themeContext/ThemeContext.tsx";
import {useContext} from "react";

type HeaderProps = {
    count: number;
};

const Header = ({ count }: HeaderProps) => {

    const {theme, toggleTheme} = useContext(ThemeContext);

    return (
        <header className={styles.header}>
            <div className={styles.titlesBlock}>
                <h1 className={styles.title}>
                    <span className={styles.ya}>М</span>
                    <span className={styles.text}>ои Заметки</span>
                </h1>
                <div className={styles.notesCount}>
                    Всего заметок: <span id="notesCount">{count}</span>
                </div>
            </div>
            <div className={styles.controlBlock}>
                <button className={styles.themeButton} onClick={toggleTheme}>
                    Change to {theme === 'light' ? 'dark' : 'light'} theme
                </button>
            </div>
        </header>
    );
};

export default Header;