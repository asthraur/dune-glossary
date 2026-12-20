import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router'
import { glossary_data } from './data/glossary_data'
import './App.css'
import { HomePage } from './pages/home/HomePage'
import { SearchPage } from './pages/search/SearchPage'

function App() {

  const [glossary, setGlossary] = useState([]);
  const [results, setResults] = useState([])

  useEffect(() => {
    setGlossary(glossary_data);
  }, [])

  return (
    <Routes>
      <Route index element={
        <HomePage
          setResults={setResults}
          glossary={glossary}
        />
      } />
      <Route path="/search/:searchTerm?" element={
        <SearchPage
          results={results}
          setResults={setResults}
          glossary={glossary}
        />} />
    </Routes>
  )
}

export default App
