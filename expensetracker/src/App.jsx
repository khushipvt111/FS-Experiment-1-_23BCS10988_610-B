import { useState } from "react";

function App() {
  const [t, setT] = useState(""); 
  const [a, setA] = useState(""); 
  const [c, setC] = useState("Food");
  const [f, setF] = useState("All"); 
  const [ex, setEx] = useState([]); 

  
  const add = () => {
    if (!t || !a) return;

    const newExp = {
      key: ex.length + 1, 
      t,                  
      a: Number(a),       
      c                   
    };

    setEx([...ex, newExp]);
    setT("");
    setA("");
  };

  
  const del = (k) => {
    setEx(ex.filter(e => e.key !== k));
  };

  
  const filtered = f === "All" ? ex : ex.filter(e => e.c === f);

  
  const total = filtered.reduce((s, e) => s + e.a, 0);

  return (
    <div>
      <h2>Expense Tracker</h2>

      
      <input placeholder="Title" value={t} onChange={e => setT(e.target.value)} />
      <br />
      <input type="number" placeholder="Amount" value={a} onChange={e => setA(e.target.value)} />
      <br />
      <select value={c} onChange={e => setC(e.target.value)}>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Other</option>
      </select>
      <br />
      <button onClick={add}>Add</button>
      <hr />

      
      <select value={f} onChange={e => setF(e.target.value)}>
        <option>All</option>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Other</option>
      </select>

      
      {filtered.length === 0 && <p>No expenses</p>}

      <ul>
        {filtered.map(e => (
          <li key={e.key}>
            {e.t} - ₹{e.a} ({e.c})
            <button onClick={() => del(e.key)}>Delete</button>
          </li>
        ))}
      </ul>

      <h3>Total: ₹{total}</h3>
    </div>
  );
}

export default App;
