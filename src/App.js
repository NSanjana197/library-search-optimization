import React, { useState, useMemo } from 'react';
import './App.css';

const App = () => {
  // --- INITIAL DATA (Sorted by Title for Binary Search) ---
  const [books, setBooks] = useState([
    { isbn: "101", title: "Advanced Java", author: "James Gosling", isAvailable: true },
    { isbn: "302", title: "Cybersecurity Essentials", author: "Charles J.", isAvailable: true },
    { isbn: "512", title: "IoT Architecture", author: "Sanjiv K.", isAvailable: true },
    { isbn: "678", title: "Operating Systems", author: "Silberschatz", isAvailable: false },
    { isbn: "789", title: "Python Programming", author: "Guido van Rossum", isAvailable: true }
  ].sort((a, b) => a.title.localeCompare(b.title)));

  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [stats, setStats] = useState("");
  const [newBook, setNewBook] = useState({ isbn: "", title: "", author: "" });
  const [greedyResult, setGreedyResult] = useState(null);

  // --- ADA ALGORITHM 1: BINARY SEARCH (O(log n)) ---
  const binarySearch = (arr, target) => {
    let low = 0;
    let high = arr.length - 1;
    let steps = 0;
    while (low <= high) {
      steps++;
      let mid = Math.floor((low + high) / 2);
      if (arr[mid].title.toLowerCase() === target.toLowerCase()) return { book: arr[mid], steps };
      if (arr[mid].title.toLowerCase() < target.toLowerCase()) low = mid + 1;
      else high = mid - 1;
    }
    return { book: null, steps };
  };

  // --- ADA ALGORITHM 2: HASHING (O(1)) ---
  const bookHashTable = useMemo(() => {
    const table = {};
    books.forEach(b => table[b.isbn] = b);
    return table;
  }, [books]);

  // --- ADA ALGORITHM 3: BUBBLE SORT (O(n²)) for Comparison ---
  const runSortingRace = () => {
    let bubbleCount = 0;
    let tempArr = [...books];
    for (let i = 0; i < tempArr.length; i++) {
      for (let j = 0; j < tempArr.length - i - 1; j++) {
        bubbleCount++;
        if (tempArr[j].title > tempArr[j + 1].title) {
          [tempArr[j], tempArr[j + 1]] = [tempArr[j + 1], tempArr[j]];
        }
      }
    }
    const quickSteps = Math.round(books.length * Math.log2(books.length));
    alert(`ADA SORT RACE:\n\nBubble Sort: ${bubbleCount} operations (O(n²))\nQuick Sort: ~${quickSteps} operations (O(n log n))\n\nQuick Sort is mathematically superior for larger datasets!`);
  };

  // --- ADA ALGORITHM 4: GREEDY STRATEGY ---
  const runGreedyOptimizer = () => {
    const overDueBooks = [
      { title: "Java", fineRate: 10 },
      { title: "IoT", fineRate: 50 }, 
      { title: "Cyber", fineRate: 5 }
    ].sort((a, b) => b.fineRate - a.fineRate); // Greedy Choice: Highest fine first

    setGreedyResult(overDueBooks[0]);
    setStats("Greedy Algorithm: Priority assigned to book with highest fine rate.");
  };

  // --- SEARCH HANDLER ---
  const handleSearch = (type) => {
    if (!query) return;
    if (type === 'title') {
      const { book, steps } = binarySearch(books, query);
      let lSteps = 0;
      for (let i = 0; i < books.length; i++) {
        lSteps++;
        if (books[i].title.toLowerCase() === query.toLowerCase()) break;
      }
      setResult(book);
      if (book) {
        const efficiency = Math.round(((lSteps - steps) / lSteps) * 100);
        setStats(`ADA Analysis: Binary Search (${steps} steps) vs Linear Search (${lSteps} steps). ${efficiency}% faster!`);
      } else setStats("Not found in library.");
    } else {
      const book = bookHashTable[query];
      setResult(book);
      setStats(book ? "Hash Lookup: O(1) Constant Time Complexity" : "ISBN not found");
    }
  };

  // --- CRUD HELPERS ---
  const addBook = () => {
    if (!newBook.isbn || !newBook.title) return alert("Fill details!");
    const updated = [...books, { ...newBook, isAvailable: true }].sort((a, b) => a.title.localeCompare(b.title));
    setBooks(updated);
    setNewBook({ isbn: "", title: "", author: "" });
    setStats("Inserted & Re-sorted (Maintaining Binary Search Property)");
  };

  const toggleStatus = (isbn) => {
    setBooks(books.map(b => b.isbn === isbn ? { ...b, isAvailable: !b.isAvailable } : b));
  };

  return (
    <div className="container">
      <header>
        <h1>Library Optimizer Pro</h1>
        <p className="subtitle">IoT & Cyber Security Branch | VTU ADA Project</p>
      </header>

      {/* ADMIN PANEL */}
      <section className="card admin-panel">
        <h3>Librarian Dashboard (Insert)</h3>
        <div className="input-group">
          <input placeholder="ISBN" value={newBook.isbn} onChange={e => setNewBook({...newBook, isbn: e.target.value})} />
          <input placeholder="Title" value={newBook.title} onChange={e => setNewBook({...newBook, title: e.target.value})} />
          <button onClick={addBook} className="btn-add">Add Book</button>
        </div>
      </section>

      {/* SEARCH PANEL */}
      <section className="search-panel">
        <input className="main-search" placeholder="Enter Book Title or ISBN..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <div className="btn-group">
          <button onClick={() => handleSearch('title')} className="btn-binary">Binary Search (ADA)</button>
          <button onClick={() => handleSearch('isbn')} className="btn-hash">Hash Lookup (O1)</button>
        </div>
      </section>

      {stats && <div className="stats-bar">{stats}</div>}

      {/* ADA LAB ZONE */}
      <section className="card lab-zone">
        <h3>ADA Lab Mode: Algorithm Comparison</h3>
        <div className="btn-group">
          <button onClick={runSortingRace} className="btn-race">Run Sorting Race</button>
          <button onClick={runGreedyOptimizer} className="btn-greedy">Greedy Optimizer</button>
        </div>
        {greedyResult && (
          <div className="greedy-msg">
            💡 <strong>Greedy Choice:</strong> Return <u>{greedyResult.title}</u> first (Fine: ₹{greedyResult.fineRate}/day) to minimize total penalty.
          </div>
        )}
      </section>

      {/* RESULTS */}
      {result && (
        <div className="result-card">
          <div className="result-info">
            <h3>{result.title}</h3>
            <p>ISBN: {result.isbn} | <span className={result.isAvailable ? 'tag-avail' : 'tag-issued'}>{result.isAvailable ? 'Available' : 'Issued'}</span></p>
          </div>
          <button onClick={() => setBooks(books.filter(b => b.isbn !== result.isbn))} className="btn-del">Delete</button>
        </div>
      )}

      {/* INVENTORY */}
      <section className="inventory">
        <h3>Library Inventory</h3>
        <div className="grid">
          {books.map(b => (
            <div key={b.isbn} className="list-item">
              <span>{b.title}</span>
              <button onClick={() => toggleStatus(b.isbn)} className="btn-status">{b.isAvailable ? "Issue" : "Return"}</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default App;