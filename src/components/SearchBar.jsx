import { Link, useParams } from 'react-router';

import { searchGlossary } from '../pages/utils/searchGlossary';
import './SearchBar.css'
import { useEffect } from 'react';
import { getPath } from '../pages/utils/getPath';
import searchIcon from '../assets/search-icon.png';
import Logo from '../assets/logo.svg'
import { useNavigate } from 'react-router';

export function SearchBar({ glossary, setResults, advancedSearch, setAdvancedSearch }) {

    let path = location.pathname;
    const navigate = useNavigate();

    // search the glossary  once on page-reload based on path params
    let { searchTerm, advancedSearchParam } = useParams();

    useEffect(() => {
        console.log(path);
        setAdvancedSearch(advancedSearchParam ? true : false);
    }, [advancedSearchParam, setAdvancedSearch, path])

    useEffect(() => {
        searchGlossary(glossary, searchTerm, setResults, advancedSearch);
    }, [glossary, searchTerm, setResults, advancedSearch])

    const possibleHomePaths = ["/dune-glossary", "/dune-glossary/"]
    
    return (
        <>
            <div className='search-bar-container'>
                {!possibleHomePaths.includes(path) &&
                    (<Link to={"/"}>
                        <img
                            className='logo-small'
                            src={Logo}
                            alt="Dune"
                        />
                    </Link>)}

                <div className='input-container'>

                    <input
                        className='search-bar'
                        placeholder='Search for Dune related Terminology'
                        onChange={(event) => {
                            searchTerm = event.target.value
                        }}
                        defaultValue={searchTerm}
                        onKeyDown={(event) => {
                            if (event.key === "Enter") {
                                searchGlossary(glossary, searchTerm, setResults, advancedSearch);
                                path = getPath(event.target.value, advancedSearch)
                                navigate(path);
                            }
                        }}
                    />

                    <button
                        className='search-button'
                        onClick={() => {
                            searchGlossary(glossary, searchTerm, setResults, advancedSearch);
                            path = getPath(searchTerm, advancedSearch);
                            navigate(path);
                        }}>
                        <img className="search-icon" src={searchIcon} />
                    </button>

                </div>
            </div>
            <div className='advanced-input-container'>
                <div>
                    <input
                        className="checkbox-advanced-search"
                        id='checkbox-advanced-search'
                        type="checkbox"
                        checked={advancedSearch}
                        onChange={(event) => {
                            console.log(searchTerm)
                            if (searchTerm) {
                                path = getPath(searchTerm, event.target.checked);
                                navigate(path);
                            } else {
                                setAdvancedSearch(event.target.checked)
                            }
                        }}
                    />
                    <label htmlFor="checkbox-advanced-search">Advanced Search</label>
                </div>

                <button
                    className='browse-entire-glossary-button'
                    onClick={() => {
                        searchGlossary(glossary, "everything", setResults, advancedSearch);
                        path = getPath("everything", advancedSearch);
                        navigate(path);
                    }}
                >Browse Entire Glossary</button>

            </div>
        </>
    );
}