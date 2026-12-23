import Logo from '../../assets/logo.svg'
import './HomePage.css';
import { SearchBar } from '../../components/SearchBar';
import SandwormImg from '../../assets/sandworm.png'

export function HomePage({ glossary, setResults, advancedSearch, setAdvancedSearch }) {

    return (
        <div className="homepage-container">
            <img className="sandworm-flipped" src={SandwormImg}></img>

            <div className='homepage-content-container'>

                <img
                    className='logo'
                    src={Logo}
                    alt="Dune"
                />
                <SearchBar
                    glossary={glossary}
                    setResults={setResults}
                    advancedSearch={advancedSearch}
                    setAdvancedSearch={setAdvancedSearch}
                />
                <p className='about-text'>
                    In studying the imperium, Arrakis, and the whole culture which produced Muad’Dib,
                    many unfamiliar terms occur. To increase understanding is a laudable goal,
                    hence the definitions and explanations that can be found in this Glossary.
                </p>

            </div>
            
            <img className="sandworm"src={SandwormImg}></img>
        </div>
    );
}