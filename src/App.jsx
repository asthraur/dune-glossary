import { useState } from 'react'
import { Routes, Route } from 'react-router'
import { HomePage } from './pages/home/HomePage'
import { SearchPage } from './pages/search/SearchPage'
import { glossary_data } from './data/glossary_data'

function App() {

  const [results, setResults] = useState([]);
  const [advancedSearch, setAdvancedSearch] = useState(false);

  // load glossary data and capitalize definitions
  let glossary = glossary_data;

  for(let entry in glossary){
    const definition = glossary[entry].definition;
    glossary[entry].definition = definition.charAt(0).toUpperCase() + definition.slice(1)
  }

  return (
    <Routes>
      <Route path='/dune-glossary/' element={
        <HomePage
          glossary={glossary}
          setResults={setResults}
          advancedSearch={advancedSearch}
          setAdvancedSearch={setAdvancedSearch}
        />
      } />
      <Route path="/search/:searchTerm?/:advancedSearchParam?" element={
        <SearchPage
          glossary={glossary}
          results={results}
          setResults={setResults}
          advancedSearch={advancedSearch}
          setAdvancedSearch={setAdvancedSearch}
        />} />
    </Routes>
  )
}

export default App
