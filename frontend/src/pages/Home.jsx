import React, {useEffect, useState} from 'react'
import BookCard from '../components/BookCard'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/books';

export default function Home(){
  const [allBooks, setAllBooks] = useState([])
  const [q, setQ] = useState('')
  const [rating, setRating] = useState('')
  const [inStock, setInStock] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [page, setPage] = useState(1)
  const perPage = 8

  useEffect(()=>{
    fetch(API)
      .then(r=>r.json())
      .then(data=> setAllBooks(Array.isArray(data) ? data : []))
      .catch(err=> console.error('Failed to load books', err))
  }, [])

  const filtered = allBooks.filter(b => {
    if (q && !b.title.toLowerCase().includes(q.toLowerCase())) return false
    if (rating && b.rating !== parseInt(rating)) return false
    if (inStock) {
      const want = inStock === 'true'
      if (b.availability !== want) return false
    }
    if (minPrice && b.price < parseFloat(minPrice)) return false
    if (maxPrice && b.price > parseFloat(maxPrice)) return false
    return true
  })

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const pageItems = filtered.slice((page-1)*perPage, page*perPage)

  return (
    <div className="container">
      <h1>Book Explorer</h1>

      <div className="controls">
        <input className="search" placeholder="Search title..." value={q} onChange={e=>{ setQ(e.target.value); setPage(1) }} />
        <select value={rating} onChange={e=>{ setRating(e.target.value); setPage(1) }}>
          <option value="">All ratings</option>
          <option value="5">5 stars</option>
          <option value="4">4 stars</option>
          <option value="3">3 stars</option>
          <option value="2">2 stars</option>
          <option value="1">1 star</option>
        </select>
        <select value={inStock} onChange={e=>{ setInStock(e.target.value); setPage(1) }}>
          <option value="">Any stock</option>
          <option value="true">In stock</option>
          <option value="false">Out of stock</option>
        </select>
        <input className="small" type="number" placeholder="min price" value={minPrice} onChange={e=>{ setMinPrice(e.target.value); setPage(1) }} />
        <input className="small" type="number" placeholder="max price" value={maxPrice} onChange={e=>{ setMaxPrice(e.target.value); setPage(1) }} />
      </div>

      <div className="grid">
        {pageItems.map(b => <BookCard key={b.id} book={b} />)}
      </div>

      <div className="pagination">
        <button onClick={()=> setPage(p=> Math.max(1,p-1))} disabled={page===1}>Prev</button>
        <span> Page {page} / {totalPages} </span>
        <button onClick={()=> setPage(p=> Math.min(totalPages, p+1))} disabled={page===totalPages}>Next</button>
        <div className="total">Total: {filtered.length} books</div>
      </div>

      <footer style={{marginTop:20, color:'#666'}}>Tip: Update <code>frontend/.env</code> to point to a deployed backend API.</footer>
    </div>
  )
}
