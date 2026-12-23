import { Link, useLocation, useNavigate, useParams } from 'react-router';
import searchIcon from '../assets/search-icon.png';
import Logo from '../assets/logo.svg'
import { searchGlossary } from '../pages/utils/searchGlossary';
import './SearchBar.css'
import { useEffect } from 'react';

export function SearchBar({ glossary, setResults, advancedSearch, setAdvancedSearch }) {

    const navigate = useNavigate();
    const location = useLocation();
    let { searchTerm, advancedSearchParam } = useParams();

    useEffect(() => {
        searchGlossary(glossary, searchTerm, setResults, advancedSearch);
    }, [glossary, searchTerm, setResults, advancedSearch])

    useEffect(() => {
        setAdvancedSearch(advancedSearchParam ? true : false);
    }, [advancedSearchParam, setAdvancedSearch])


    function changePath(searchTerm, advancedSearch) {
        navigate(`/search/${searchTerm}/${advancedSearch ? "advancedSearch" : ""}`)
    }

    return (
        <>
            <div className='search-bar-container'>
                {location.pathname !== "/" &&
                    (<Link to={`/`}>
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
                            console.log(searchTerm)
                        }}
                        defaultValue={searchTerm}
                        onKeyDown={(event) => {
                            if (event.key === "Enter") {
                                searchGlossary(glossary, searchTerm, setResults, advancedSearch);
                                changePath(event.target.value, advancedSearch);
                            }
                        }} />
                    <button
                        className='search-button'
                        onClick={() => {
                            searchGlossary(glossary, searchTerm, setResults, advancedSearch)
                            changePath(searchTerm, advancedSearch);
                        }}>
                        <img className="search-icon" src={searchIcon} />
                    </button>

                </div>
            </div>
            <div className='checkbox-container'>
                <div>
                    <input
                        className="checkbox-advanced-search"
                        id='checkbox-advanced-search'
                        type="checkbox"
                        checked={advancedSearch}
                        onChange={(event) => {
                            if (searchTerm) {
                                changePath(searchTerm, event.target.checked);
                            } else {
                                setAdvancedSearch(event.target.checked)
                            }

                        }}
                    />
                    <label for="checkbox-advanced-search">Advanced Search</label>
                </div>
                <button
                    className='browse-entire-glossary-button'
                    onClick={() => {
                        searchGlossary(glossary, "everything", setResults, advancedSearch);
                        changePath("everything", advancedSearch);
                    }}
                >Browse Entire Glossary</button>
            </div>
        </>
    );
}