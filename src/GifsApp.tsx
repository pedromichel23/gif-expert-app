import { GifList } from "./gifs/GifList"
import { useGifs } from "./gifs/hooks/useGifs"
import { PreviousSearches } from "./gifs/PreviousSearches"
import { CustomHeader } from "./shared/components/CustomHeader"
import { CustomSearchBar } from "./shared/components/CustomSearchBar"


export function GifsApp() {
    const { gifs, handleSearch, previousTerms, handleTermClicked } = useGifs()

    return (
        <>
            {/* Header */}
            <CustomHeader title="Buscador de Gifs" description="Descubre y comparte el gif perfecto." />

            {/* Search */}
            <CustomSearchBar placeholder="Buscar gifs" btnText="Buscar" onQuery={handleSearch} />

            {/* Busquedas previas */}
            <PreviousSearches searches={previousTerms} onLabelClicked={handleTermClicked} />

            {/* Gifs */}
            <GifList gifs={gifs} />
        </>
    )
}