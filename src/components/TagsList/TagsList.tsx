import styles from './TagsList.module.scss';
import Tag from "../Tag/Tag.tsx";

type TagsListProps = {
    tags: string[];
    onTagClick: (value:string) => void;
}

function TagList({ tags, onTagClick }: TagsListProps) {
    return (
        <div className={styles.tags}>
            {tags.map((tag) => (
                <Tag key={tag} onClick={()=> onTagClick(tag)} tag={tag} />
            ))}
        </div>
    )
}

export default TagList;