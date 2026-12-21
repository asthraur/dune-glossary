import { SearchBar } from '../../components/SearchBar';
import './SearchPage.css'
import { SearchResults } from './SearchResults';


export function SearchPage({ results, setResults, glossary }) {

    return (
        <div className='search-page-container'>
            <SearchBar
                glossary={glossary}
                setResults={setResults}
            />
            <p>{results.length} Results</p>

            <SearchResults results={results} />
        </div>
    );
}