import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

const API = 'http://localhost:3000';

const CATEGORY_COLORS = {
  Food: 'bg-orange-500',
  Travel: 'bg-blue-500',
  Recharge: 'bg-purple-500',
  Other: 'bg-gray-500',
};

function App() {
  const [expenses, setExpenses] = useState([]);
  const [label, setLabel] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchExpenses = async () => {
    try {
      const { data } = await axios.get(`${API}/expenses`);
      setExpenses(data);
    } catch {
      setError('Could not load expenses. Is the backend running?');
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!label.trim() || !amount) return;
    setSubmitting(true);
    setError('');
    try {
      await axios.post(`${API}/expenses`, {
        label: label.trim(),
        amount: parseFloat(amount),
        category,
      });
      setLabel('');
      setAmount('');
      setCategory('Food');
      await fetchExpenses();
    } catch {
      setError('Failed to add expense.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/expenses/${id}`);
      setExpenses((prev) => prev.filter((e) => e.id !== id));
    } catch {
      setError('Failed to delete expense.');
    }
  };

  const total = expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col items-center px-4 py-8">
      {/* Header */}
      <header className="w-full max-w-md mb-8 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          💸 UPI Expense Tracker
        </h1>
        <p className="mt-1 text-sm text-gray-400">Daily spending for Indian users</p>
        <div className="mt-4 rounded-2xl bg-gray-900 border border-gray-800 py-5">
          <p className="text-sm text-gray-400 uppercase tracking-widest">Total Spent</p>
          <p className="text-4xl font-extrabold text-green-400 mt-1">
            ₹{total.toFixed(2)}
          </p>
        </div>
      </header>

      {/* Error */}
      {error && (
        <div className="w-full max-w-md mb-4 rounded-lg bg-red-900/50 border border-red-700 px-4 py-2 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-5 mb-8 flex flex-col gap-3"
      >
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-1">
          Add Expense
        </h2>
        <input
          type="text"
          placeholder="Label (e.g. Lunch at Darshini)"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          required
          className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2.5 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="number"
          placeholder="Amount (₹)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0.01"
          step="0.01"
          required
          className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2.5 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2.5 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {['Food', 'Travel', 'Recharge', 'Other'].map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 py-2.5 text-sm font-semibold transition-colors"
        >
          {submitting ? 'Adding…' : '+ Add Expense'}
        </button>
      </form>

      {/* Expense list */}
      <section className="w-full max-w-md flex flex-col gap-3">
        {expenses.length === 0 ? (
          <p className="text-center text-gray-600 text-sm py-10">
            No expenses yet. Add your first one above!
          </p>
        ) : (
          expenses.map((exp) => (
            <div
              key={exp.id}
              className="flex items-center justify-between bg-gray-900 border border-gray-800 rounded-xl px-4 py-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`shrink-0 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold text-white ${CATEGORY_COLORS[exp.category] ?? 'bg-gray-500'}`}
                >
                  {exp.category}
                </span>
                <span className="truncate text-sm text-gray-100">{exp.label}</span>
              </div>
              <div className="flex items-center gap-3 ml-3 shrink-0">
                <span className="text-sm font-semibold text-green-400">
                  ₹{parseFloat(exp.amount).toFixed(2)}
                </span>
                <button
                  onClick={() => handleDelete(exp.id)}
                  aria-label={`Delete ${exp.label}`}
                  className="text-gray-600 hover:text-red-400 transition-colors text-lg leading-none"
                >
                  ×
                </button>
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default App;

