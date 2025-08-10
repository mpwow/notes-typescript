import {Link} from "react-router-dom";
import styles from "./NotFoundPage.module.scss";

export function NotFoundPage() {
    return (
        <div className={styles.container}>
            <Link to="/">Вернуться на главную</Link>
            <h1 className={styles.title}>404 - Не найдено :(</h1>
            <p>Заметка не найдена</p>
        </div>
    );
}