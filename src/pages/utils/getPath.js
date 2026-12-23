export function getPath(searchTerm, advancedSearch) {
        return(`/search/${searchTerm}/${advancedSearch ? "advancedSearch" : ""}`)
    }