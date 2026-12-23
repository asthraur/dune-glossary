import { Outlet } from "react-router";

export function SearchResult({ title, definition, searchTerm, advancedSearch, priority }) {

    function highlightText(text) {

        // highlight the part of the text that was entered into the searchbar

        //split the text around the searchTerm
        const regex = new RegExp(`(${searchTerm})`, "i");
        const textArray = text.split(regex);

        //identify the searchTerms index in the resulting array
        const lowerCaseArray = textArray.map(text => text.toLowerCase());
        const lowerCaseSearchTerm = searchTerm.toLowerCase();
        const searchIndex = lowerCaseArray.indexOf(lowerCaseSearchTerm)

        //highlight the searchTerm
        textArray[searchIndex] = <span
            key={crypto.randomUUID}
            className={priority?"keyword-priority":"keyword"}
        >{textArray[searchIndex]}</span>;

        return textArray;
    }

    return (
        <div className={priority ? 'search-result-priority' : 'search-result'}>
            <p className='result-heading'> {highlightText(title)} </p>
            <p className='result-content'>{advancedSearch ? highlightText(definition) : definition}</p>
        </div>
    );
}