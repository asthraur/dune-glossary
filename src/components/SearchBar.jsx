import { Link, useLocation, useNavigate } from 'react-router';
import searchIcon from '../assets/search-icon.png';
import Logo from '../assets/logo.svg'
import { searchGlossary } from '../pages/utils/searchGlossary';
import './SearchBar.css'
import { useState } from 'react';

export function SearchBar({ glossary, setResults }) {

    const [searchTerm, setSearchTerm] = useState();
    const navigate = useNavigate();
    const location = useLocation();

    

    return (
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
                    value={searchTerm}
                    onChange={(event) => { setSearchTerm(event.target.value) }}
                    onKeyDown={(event) => {
                        if (event.key === "Enter") {
                            searchGlossary(searchTerm, glossary, setResults);
                            navigate(`/search/${searchTerm}`)
                        }
                    }} />
                <Link to={`/search/${searchTerm}`}>
                    <button 
                        className='search-button'
                        onClick={() => {searchGlossary(searchTerm, glossary, setResults)}}>
                        <img className="search-icon" src={searchIcon} />
                    </button>
                </Link>
            </div>
        </div>
    );
}