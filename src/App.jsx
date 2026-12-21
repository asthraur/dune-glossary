import { useState } from 'react'
import { Routes, Route } from 'react-router'
import './App.css'
import { HomePage } from './pages/home/HomePage'
import { SearchPage } from './pages/search/SearchPage'

function App() {

  const [results, setResults] = useState([])

  return (
    <Routes>
      <Route index element={
        <HomePage
          setResults={setResults}
        />
      } />
      <Route path="/search/:searchTerm?" element={
        <SearchPage
          results={results}
          setResults={setResults}
        />} />
    </Routes>
  )
}

export default App
