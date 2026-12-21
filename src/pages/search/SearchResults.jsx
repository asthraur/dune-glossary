import { SearchResult } from "./SearchResult";

export function SearchResults({results}) {
    return (
        <div className='search-result-container'>
            {
                results && results.map((result) => {
                    return (
                        <SearchResult
                            key={result.id}
                            title={result.title}
                            definition={result.definition}
                            searchTerm={result.searchTerm}
                        />
                    );
                })
            }
        </div>
    );
}