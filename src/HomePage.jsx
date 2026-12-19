import { useEffect, useState } from 'react';
import Logo from './assets/logo.svg'
import './HomePage.css';
import { glossary_data } from './glossary_data';
import { SearchResult } from './SearchResult';


export function HomePage() {

    const [terms, setTerms] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [results, setResults] = useState([])

    
    useEffect(() => {
        setTerms(glossary_data);
    }, [])

    function searchGlossary() {
        
        const regExp = new RegExp(searchTerm, "i");
        let resultsArray = [];

        for (let term in terms) {
            if (regExp.test(term)) {
                resultsArray.push(
                    {
                        id: crypto.randomUUID(),
                        term: term,
                        definition: terms[term].definition
                    });
            }

            setResults(resultsArray);
        }
    }

    return (
        <div className='homepage-container'>
            <img
                className='logo'
                src={Logo}
                alt="Dune"
            />
            <div>
                <input
                    className='search-bar'
                    placeholder='Search for Dune related Terminology'
                    value={searchTerm}
                    onChange={(event) => { setSearchTerm(event.target.value) }}
                    onKeyDown={(event) => {
                        if (event.key === "Enter") {
                            searchGlossary();
                        }
                    }} />
            </div>
            <p>{results.length} Results</p>
            <div className='search-result-container'>
                {
                    results && results.map((result) => {
                        return (
                            <SearchResult
                                key={result.id}
                                term={result.term}
                                definition={result.definition} />
                        );
                    })
                }
            </div>
        </div>
    );
}