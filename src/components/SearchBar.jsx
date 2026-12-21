import { Link, useLocation, useNavigate, useParams } from 'react-router';
import searchIcon from '../assets/search-icon.png';
import Logo from '../assets/logo.svg'
import { searchGlossary } from '../pages/utils/searchGlossary';
import './SearchBar.css'
import { useEffect } from 'react';

export function SearchBar({ setResults }) {

    const navigate = useNavigate();
    const location = useLocation();
    let {searchTerm} = useParams();
    
    useEffect(() => {
        searchGlossary(searchTerm, setResults);
    }, [searchTerm, setResults])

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
                    onKeyDown={(event) => {
                        if (event.key === "Enter") {
                            searchGlossary(searchTerm, setResults);
                            navigate(`/search/${event.target.value}`)
                        }
                    }} />
                <Link to={`/search/${searchTerm}`}>
                    <button 
                        className='search-button'
                        onClick={() => {searchGlossary(searchTerm, setResults)}}>
                        <img className="search-icon" src={searchIcon} />
                    </button>
                </Link>
            </div>
        </div>
    );
}