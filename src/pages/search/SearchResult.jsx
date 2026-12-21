import { Outlet } from "react-router";

export function SearchResult({ title, definition, searchTerm, advancedSearch, priority }) {

    const highlightText = (text) => {

        const regex = new RegExp(`(${searchTerm})`, "i");

        const textArray = text.split(regex);

        const lowerCaseArray = textArray.map(text => text.toLowerCase());
        const lowerCaseSearchTerm = searchTerm.toLowerCase();
        const searchIndex = lowerCaseArray.indexOf(lowerCaseSearchTerm)

        textArray[searchIndex] = <b
            style={priority
                ? { color: "rgb(239, 224, 205)" }
                : { color: "rgb(226, 114, 50)" }
            }>{textArray[searchIndex]}</b>;
        console.log(advancedSearch)

        return textArray;
    }

    return (
        <div className={priority ? 'search-result-priority' : 'search-result'}>
            <p className='result-heading'> {highlightText(title)} </p>
            <p className='result-content'>{advancedSearch ? highlightText(definition) : definition}</p>
        </div>
    );
}