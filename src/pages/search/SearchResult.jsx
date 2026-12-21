export function SearchResult({ title, definition }) {
    return (
        <div className='search-result'>
            <p className='result-heading'>{title}:</p>
            <p className='result-content'>{definition}</p>
        </div>
    );
}