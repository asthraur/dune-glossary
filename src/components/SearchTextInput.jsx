import { Link, useNavigate, useLocation } from "react-router";
import { searchGlossary } from "../pages/utils/searchGlossary";
import { getPath } from "../pages/utils/getPath";
import searchIcon from '../assets/search-icon.png';
import Logo from '../assets/logo.svg'

export function SearchTextInput({glossary, searchTerm, setResults, advancedSearch}) {

    const navigate = useNavigate();
    const location = useLocation();
    let path;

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
                    onChange={(event) => {
                        searchTerm = event.target.value
                        console.log(searchTerm)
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
    );
}