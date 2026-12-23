import { SearchBar } from '../../components/SearchBar';
import './SearchPage.css'
import { SearchResults } from './SearchResults';


export function SearchPage({ glossary, results, setResults, advancedSearch, setAdvancedSearch}) {

    return (
        <div className='search-page-container'>
            <SearchBar
                glossary={glossary}
                setResults={setResults}
                advancedSearch={advancedSearch}
                setAdvancedSearch={setAdvancedSearch}
            />
            
            <p>{results.length} Results</p>

            <SearchResults 
                glossary={glossary}
                results={results} 
                advancedSearch={advancedSearch}
            />
        </div>
    );
}