import styles from './Tag.module.scss';

export type TagProps = {
    tag: string;
    onClick?: () => void;
};

const Tag = ({ tag, onClick }: TagProps) => {
    return (
        <button className={styles.tag} onClick={onClick}>
            {tag}
        </button>
    );
};

export default Tag;