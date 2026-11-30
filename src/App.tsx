import { useEffect, useState } from 'react'
import './App.css'
import type { Book } from './Book'

function App() {
  const API_URL = "http://localhost:3000/books"
  const [books, setBooks] = useState<Book[]>([])

  useEffect(() => {
    async function loadProducts() {
      const response = await fetch(API_URL)
      const data = await response.json()
      setBooks(data)
    }

    loadProducts()
  }, [])

  function handleChange(
    id: string,
    field: keyof Book,
    value: string | boolean | number
  ) {
    setBooks((oldBooks) =>
      oldBooks.map((book) =>
        book.id === id
          ? { ...book, [field]: value }
          : book
      )
    );
  };

async function handleSave(book: Book) {
    try {
      const response = await fetch(`${API_URL}/${book.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(book)
      })
      if (!response.ok) {
        throw new Error("Hiba a mentés során!");
      }

      const savedBook: Book = await response.json();

      setBooks((previousBooks) =>
        previousBooks.map((item) =>
          item.id === savedBook.id ? savedBook : item
        )
      );
      alert("Sikeres mentés!");
    } catch {
      alert("Sikertelen mentés!");
    }
  }

  return (
    <>
      {books.map((book) => (
        <div
          key={book.id}
          style={{
            backgroundColor: book.coverColor,
            padding: "20px",
            margin: "20px",
            borderRadius: "10px"
          }}
        >

          <h2>{book.title}</h2>

          {book.isAvailable ? (
            <p style={{ color: "green", fontWeight: "bold" }}>
              Kölcsönözhető
            </p>
          ) : (
            <p style={{ color: "red", fontWeight: "bold" }}>
              Kikölcsönözve
            </p>
          )}

          {book.rating >= 8 && (
            <span
              style={{
                backgroundColor: "gold",
                padding: "5px 10px",
                borderRadius: "5px"
              }}
            >
              Népszerű
            </span>
          )}

          <br /><br />

          <label>Cím:</label>
          <input
            type="text"
            value={book.title}
            onChange={(e) =>
              handleChange(book.id, "title", e.target.value)
            }
          />

          <br />

          <label>Szerző:</label>
          <input
            type="text"
            value={book.author}
            onChange={(e) =>
              handleChange(book.id, "author", e.target.value)
            }
          />

          <br />

          <label>Évszám:</label>
          <input
            type="number"
            value={book.year}
            onChange={(e) =>
              handleChange(book.id, "year", Number(e.target.value))
            }
          />

          <br />

          <label>Kategória:</label>

          {["Fantasy", "Sci-fi", "Krimi", "Történelmi"].map((category) => (
            <label key={category}>
              <input
                type="radio"
                name={`category-${book.id}`}
                checked={book.category === category}
                onChange={() =>
                  handleChange(book.id, "category", category)
                }
              />
              {category}
            </label>
          ))}

          <br />

          <label>
            <input
              type="checkbox"
              checked={book.isAvailable}
              onChange={(e) =>
                handleChange(book.id, "isAvailable", e.target.checked)
              }
            />
            Kölcsönözhető
          </label>

          <br />

          <label>Értékelés: {book.rating}</label>
          <input
            type="range"
            min="1"
            max="10"
            value={book.rating}
            onChange={(e) =>
              handleChange(book.id, "rating", Number(e.target.value))
            }
          />

          <br />

          <label>Borító színe:</label>
          <input
            type="color"
            value={book.coverColor}
            onChange={(e) =>
              handleChange(book.id, "coverColor", e.target.value)
            }
          />

          <br />

          <button onClick={() => handleSave(book)}>
            Mentés
          </button>

        </div>
      ))}
    </>
  );
}

export default App
