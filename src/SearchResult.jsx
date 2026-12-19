export function SearchResult({ term, definition }) {
    return (
        <div className='search-result'>
            <p className='result-heading'>{term}:</p>
            <p className='result-content'>{definition}</p>
        </div>
    );
}