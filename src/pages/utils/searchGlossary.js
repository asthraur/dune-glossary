export function searchGlossary(searchTerm, glossary, setResults) {

    const regExp = new RegExp(searchTerm, "i");
    let resultsArray = [];

    for (let entryTitle in glossary) {
        if (regExp.test(entryTitle)) {
            resultsArray.push(
                {
                    id: crypto.randomUUID(),
                    title: entryTitle,
                    definition: glossary[entryTitle].definition
                });
        }

        setResults(resultsArray);
    }

    console.log(searchTerm);
}