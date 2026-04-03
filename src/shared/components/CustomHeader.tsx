import styles from './CustomHeaer.module.css'

interface Props {
    title: string;
    description?: string;
}

export function CustomHeader({ title, description }: Props) {
    return (
        <div className={styles.contentCenter}>
            <h1 className={styles.title}>{title}</h1>
            <p>{description}</p>
        </div>
    )

}