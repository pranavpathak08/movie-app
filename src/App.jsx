import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import Search from './components/Search'

function App() {

  const [searchTerm, setSearchtTerm] = useState('');

  return (
    <>
      <main>
        <div className="pattern" />
        <div>
          <header>
            <img src="./hero-img.png" alt="Hero Banner" />
            <h1>Find <span className="text-gradient">Movies</span> You'll Enjoy Without the Hassle</h1>
          </header>

          <Search searchTerm={searchTerm} setSearchTerm={setSearchtTerm} />
          <h1>{ searchTerm }</h1>
        </div>
      </main>
    </>
  )
}

export default App
