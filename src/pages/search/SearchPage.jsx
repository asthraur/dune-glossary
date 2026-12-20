import { Link, useParams } from 'react-router';
import Logo from '../../assets/logo.svg'
import { SearchResult } from '../home/SearchResult';
import { SearchBar } from '../../components/SearchBar';
import './SearchPage.css'
import { useEffect } from 'react';
import { searchGlossary } from '../utils/searchGlossary';


export function SearchPage({ results, setResults, glossary }) {

    const {searchParam} = useParams();

        
    return (
        <div className='search-page-container'>
            <SearchBar
                glossary={glossary}
                setResults={setResults}
            />
            <p>{results.length} Results</p>
            <div className='search-result-container'>
                {
                    results && results.map((result) => {
                        return (
                            <SearchResult
                                key={result.id}
                                title={result.title}
                                definition={result.definition} />
                        );
                    })
                }
            </div>
        </div>
    );
}