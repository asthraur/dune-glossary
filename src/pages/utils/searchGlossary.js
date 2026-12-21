import { glossary_data } from "../../data/glossary_data";

//functionalities I would like very much:

//search for occurrences of the search term only at the beginning of words - yippiiiieee
//choose whether you want to search for the terms only in the titles or in the definitions themselves also
//highlight the part of the results that matched your search term - yucheee

export function searchGlossary(searchTerm, setResults) {

    const regExp = new RegExp(`\\b${searchTerm}`, "i");
    let resultsArray = [];

    const glossary = glossary_data;
    

    for (let entryTitle in glossary) {
        if (regExp.test(entryTitle)) {
            resultsArray.push(
                {
                    id: crypto.randomUUID(),
                    title: entryTitle,
                    definition: glossary[entryTitle].definition,
                    searchTerm: searchTerm
                });
        }

        setResults(resultsArray);
    }
}