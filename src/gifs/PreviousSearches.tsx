import styles from './PreviousSearches.module.css'
interface Props {
    searches: string[];
    onLabelClicked: (term: string) => void;
}

export function PreviousSearches({ searches, onLabelClicked }: Props) {
    return (
        <div className={styles.previousSearches}>
            <h2>Busquedas previas</h2>
            <ul className={styles.previousSearchesList}>
                {searches.map(term => (
                    <li key={term} onClick={() => onLabelClicked(term)}>{term}</li>
                ))}
            </ul>
        </div>
    )
}