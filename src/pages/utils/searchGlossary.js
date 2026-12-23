//functionalities I would like very much:

//search for occurrences of the search term only at the beginning of words - yippiiiieee
//choose whether you want to search for the terms only in the titles or in the definitions themselves also -- wowie
//highlight the part of the results that matched your search term - yucheee
//make sentence beginning capitalized -- doneee
//make website adjust to different formats --supiii
//save advanced search in path to access on reloading the page --easyy
//carry search term on page load -- jaaa
//add button show all entries - yuchei
//clean up the code

export function searchGlossary(glossary, searchTerm, setResults, advancedSearch) {

    const regExp = new RegExp(`\\b${searchTerm}`, "i");
    let resultsArray = [];

    if(searchTerm === "everything"){
        for (let entryTitle in glossary){
            resultsArray.push(
                {
                    id: crypto.randomUUID(),
                    title: entryTitle,
                    definition: glossary[entryTitle].definition,
                    searchTerm: "",
                    priority: false
                });
        }
        setResults(resultsArray);
        return 0;
    }

    for (let entryTitle in glossary) {
        
        if (regExp.test(entryTitle)) {
            resultsArray.push(
                {
                    id: crypto.randomUUID(),
                    title: entryTitle,
                    definition: glossary[entryTitle].definition,
                    searchTerm: searchTerm,
                    priority: true
                });
        }
        setResults(resultsArray);
    }

    for (let entryTitle in glossary) {
    if (advancedSearch && regExp.test(glossary[entryTitle].definition)) {
        
            resultsArray.push(
                {
                    id: crypto.randomUUID(),
                    title: entryTitle,
                    definition: glossary[entryTitle].definition,
                    searchTerm: searchTerm,
                    priority: false
                });
        }
    }
    
}