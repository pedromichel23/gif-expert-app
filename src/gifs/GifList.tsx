import styles from './GifList.module.css'
import type { Gif } from "./interfaces/gif.interface";

interface Props {
    gifs: Gif[];
}

// interface Gif {
//     id: number;
//     url: string;
//     title: string;
//     width: number;
//     height: number;
// }

export function GifList({ gifs }: Props) {
    return (
        <div className={styles.gifsContainer}>
            {gifs.map(gif => (
                <div key={gif.id} className={styles.gifCard}>
                    <img src={gif.url} alt={gif.title} />
                    <h3>{gif.title}</h3>
                    <p>
                        {gif.width}x{gif.height} (1.5mb)
                    </p>
                </div>
            ))}
        </div>
    )
}