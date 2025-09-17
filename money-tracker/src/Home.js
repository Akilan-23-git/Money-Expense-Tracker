import React, { useState } from "react";
import "./Home.css";

function Home() {
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState("");
  const [text, setText] = useState("");

  const addTransaction = (e) => {
    e.preventDefault();
    if (!amount || !text) return;

    const newTransaction = {
      id: Date.now(),
      text,
      amount: parseFloat(amount),
    };

    setTransactions([newTransaction, ...transactions]);
    setAmount("");
    setText("");
  };

  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income + expense;

  return (
    <div className="container">
      <h1>💰 Money Tracker</h1>
      <div className="balance">
        <h2>Balance: ₹{balance.toFixed(2)}</h2>
      </div>

      <div className="summary">
        <div className="income">
          <h3>Income</h3>
          <p>+₹{income.toFixed(2)}</p>
        </div>
        <div className="expense">
          <h3>Expense</h3>
          <p>-₹{Math.abs(expense).toFixed(2)}</p>
        </div>
      </div>

      <form onSubmit={addTransaction} className="form">
        <input
          type="text"
          placeholder="Enter description..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <input
          type="number"
          placeholder="Enter amount (+ income, - expense)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit">Add Transaction</button>
      </form>

      <ul className="transactions">
        {transactions.map((t) => (
          <li key={t.id} className={t.amount < 0 ? "expense-item" : "income-item"}>
            {t.text} <span>{t.amount < 0 ? "-" : "+"}₹{Math.abs(t.amount)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;
