import { Outlet } from "react-router";

export function SearchResult({ title, definition, searchTerm }) {

    const highlightText = () => {
        
        const regex = new RegExp(`(${searchTerm})`, "i");
        const textArray = title.split(regex);
        const lowerCaseArray = textArray.map(text => text.toLowerCase());
        const lowerCaseSearchTerm = searchTerm.toLowerCase();
        const searchIndex = lowerCaseArray.indexOf(lowerCaseSearchTerm)
        textArray[searchIndex] = <b style={{color: "rgb(226, 114, 50)"}}>{textArray[searchIndex]}</b>;
        console.log(textArray)

        return textArray;
    }

    return (
        <div className='search-result'>
            <p className='result-heading'> {highlightText()} </p>
            <p className='result-content'>{definition}</p>
        </div>
    );
}