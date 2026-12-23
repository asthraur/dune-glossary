import { Link, useParams } from 'react-router';

import { searchGlossary } from '../pages/utils/searchGlossary';
import './SearchBar.css'
import { useEffect } from 'react';
import { SearchTextInput } from './SearchTextInput';
import { SearchAdvancedInput } from './SearchAdvancedInput';

export function SearchBar({ glossary, setResults, advancedSearch, setAdvancedSearch }) {

    // search the glossary  once on page-reload based on path params
    let { searchTerm, advancedSearchParam } = useParams();

    useEffect(() => {
        setAdvancedSearch(advancedSearchParam ? true : false);
    }, [advancedSearchParam, setAdvancedSearch])

    useEffect(() => {
        searchGlossary(glossary, searchTerm, setResults, advancedSearch);
    }, [glossary, searchTerm, setResults, advancedSearch])

    return (
        <>
            <SearchTextInput
                glossary={glossary}
                searchTerm={searchTerm}
                setResults={setResults}
                advancedSearch={advancedSearch}
            />
            <SearchAdvancedInput
                glossary={glossary}
                searchTerm={searchTerm}
                setResults={setResults}
                advancedSearch={advancedSearch}
                setAdvancedSearch={setAdvancedSearch}
            />
        </>
    );
}