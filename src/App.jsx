
import { useState, useEffect } from 'react'
import {
  HashRouter,
  Routes,
  Route,
  Link,
  useParams
} from 'react-router-dom'

import './App.css'

function Books() {
  const [books, setBooks] = useState([])

  useEffect(() => {
    fetch('https://seussology.info/api/books')
      .then(response => response.json())
      .then(data => setBooks(data))
      .catch(error => console.log(error))
  }, [])

  return (
    <div className="books">
      {books.map(book => (
        <Link to={'/book/' + book.id} key={book.id}>
          <img src={book.image} alt={book.title} />
        </Link>
      ))}
    </div>
  )
}

function BookDetails() {
  const { id } = useParams()
  const [book, setBook] = useState(null)

  useEffect(() => {
    fetch('https://seussology.info/api/books/' + id)
      .then(response => response.json())
      .then(data => setBook(data))
      .catch(error => console.log(error))
  }, [id])

  if (book === null) {
    return <p>Loading...</p>
  }

  return (
    <div className="book-details">
      <img src={book.image} alt={book.title} />

      <div>
        <h2>{book.title}</h2>
        <p>{book.description}</p>
      </div>
    </div>
  )
}

function Quotes() {
  const [quotes, setQuotes] = useState([])

  useEffect(() => {
    fetch('https://seussology.info/api/quotes/random/10')
      .then(response => response.json())
      .then(data => setQuotes(data))
      .catch(error => console.log(error))
  }, [])

  return (
    <div className="quotes">
      {quotes.map(quote => (
        <div className="quote" key={quote.id}>
          <p>{quote.text}</p>
          <small>
            — Dr. Seuss in <i>{quote.book.title}</i>
          </small>
        </div>
      ))}
    </div>
  )
}

function App() {
  return (
    <HashRouter>
      <nav className="navbar">
        <Link className="brand" to="/">
          Seuss Treasury
        </Link>

        <Link to="/">Books</Link>
        <Link to="/quotes">Quotes</Link>
      </nav>

      <header className="hero">
        <h1>Seuss Treasury</h1>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Books />} />
          <Route path="/book/:id" element={<BookDetails />} />
          <Route path="/quotes" element={<Quotes />} />
        </Routes>
      </main>
    </HashRouter>
  )
}

export default App
