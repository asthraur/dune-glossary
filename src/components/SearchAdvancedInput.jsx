import { searchGlossary } from "../pages/utils/searchGlossary";
import { getPath } from "../pages/utils/getPath";
import { useNavigate } from "react-router";

export function SearchAdvancedInput({glossary, searchTerm, setResults, advancedSearch, setAdvancedSearch}) {

    const navigate = useNavigate();
    let path;

    return (
        <div className='checkbox-container'>
            <div>
                <input
                    className="checkbox-advanced-search"
                    id='checkbox-advanced-search'
                    type="checkbox"
                    checked={advancedSearch}
                    onChange={(event) => {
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
    );
}