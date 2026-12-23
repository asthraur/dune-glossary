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

    if (searchTerm === "everything") {
        for (let key in glossary) {
            resultsArray.push(
                {
                    id: crypto.randomUUID(),
                    title: key,
                    definition: glossary[key].definition,
                    searchTerm: "",
                    priority: false
                });
        }
    } else {

        for (let key in glossary) {
            if (regExp.test(key)) {
                resultsArray.push(
                    {
                        id: crypto.randomUUID(),
                        title: key,
                        definition: glossary[key].definition,
                        searchTerm: searchTerm,
                        priority: true
                    });
            }
        }

        for (let key in glossary) {
            if (advancedSearch && regExp.test(glossary[key].definition)) {
                resultsArray.push(
                    {
                        id: crypto.randomUUID(),
                        title: key,
                        definition: glossary[key].definition,
                        searchTerm: searchTerm,
                        priority: false
                    });
            }
        }
    }
    setResults(resultsArray);
}