
import { useState } from "react";

function App() {
  const [expenses, setExpenses] = useState([
    { id: 1, title: "Groceries", category: "Food", amount: 850, date: "Today" },
    { id: 2, title: "Bus Pass", category: "Transport", amount: 500, date: "Yesterday" },
    { id: 3, title: "Coffee", category: "Food", amount: 180, date: "Today" },
    { id: 4, title: "Movie", category: "Entertainment", amount: 350, date: "Yesterday" },
  ]);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  const budget = 10000;
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const remaining = budget - total;

  function addExpense(e) {
    e.preventDefault();
    if (!title || !amount || Number(amount) <= 0) return;

    setExpenses([
      {
        id: Date.now(),
        title,
        category,
        amount: Number(amount),
        date: "Today",
      },
      ...expenses,
    ]);

    setTitle("");
    setAmount("");
  }

  function deleteExpense(id) {
    setExpenses(expenses.filter((e) => e.id !== id));
  }

  return (
    <div className="min-h-screen bg-slate-100 md:flex text-slate-800">

      {/* Sidebar */}
      <aside className="bg-slate-950 text-white p-7 md:w-64">
        <h1 className="text-3xl font-bold text-indigo-400">SpendWise.</h1>
        <p className="text-slate-400 mt-2">Personal Finance</p>

        <nav className="mt-12 space-y-4">
          <div className="bg-indigo-600 p-3 rounded-xl">🏠 Dashboard</div>
          <div className="p-3 text-slate-300">💳 Transactions</div>
          <div className="p-3 text-slate-300">📊 Analytics</div>
          <div className="p-3 text-slate-300">⚙️ Settings</div>
        </nav>

        <div className="mt-16 bg-slate-900 p-4 rounded-xl">
          <p className="text-sm text-slate-400">Monthly Budget</p>
          <h2 className="text-2xl font-bold mt-2">₹10,000</h2>
          <p className="text-indigo-400 text-sm mt-2">Stay on track!</p>
        </div>
      </aside>

      {/* Main Dashboard */}
      <main className="flex-1 p-6 md:p-10">
        <header className="flex justify-between items-center mb-8">
          <div>
            <p className="text-slate-500">Welcome back 👋</p>
            <h2 className="text-3xl font-bold mt-1">Dashboard</h2>
          </div>
          <div className="bg-white rounded-full p-3 shadow">👤</div>
        </header>

        {/* Stats */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="bg-indigo-600 text-white p-6 rounded-2xl shadow-lg">
            <p className="text-indigo-200">Monthly Budget</p>
            <h2 className="text-3xl font-bold mt-3">₹{budget.toLocaleString("en-IN")}</h2>
            <p className="mt-3 text-indigo-200">Your spending limit</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <p className="text-slate-500">Total Spent</p>
            <h2 className="text-3xl font-bold mt-3 text-red-500">₹{total.toLocaleString("en-IN")}</h2>
            <p className="mt-3 text-slate-400">This month's expenses</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <p className="text-slate-500">Remaining Balance</p>
            <h2 className="text-3xl font-bold mt-3 text-emerald-500">₹{remaining.toLocaleString("en-IN")}</h2>
            <p className="mt-3 text-slate-400">Money left in budget</p>
          </div>
        </section>

        {/* Progress */}
        <section className="bg-white p-6 rounded-2xl shadow-sm mt-7">
          <div className="flex justify-between mb-3">
            <h3 className="font-bold">Budget Overview</h3>
            <span className="text-indigo-600 font-semibold">
              {Math.round((total / budget) * 100)}% used
            </span>
          </div>
          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
            <div
              className="bg-indigo-600 h-3 rounded-full"
              style={{ width: `${Math.min((total / budget) * 100, 100)}%` }}
            />
          </div>
        </section>

        {/* Add Expense */}
        <section className="bg-white p-6 rounded-2xl shadow-sm mt-7">
          <h3 className="text-xl font-bold mb-5">➕ Add New Expense</h3>

          <form onSubmit={addExpense} className="grid md:grid-cols-4 gap-4">
            <input
              className="border border-slate-200 rounded-xl p-3 outline-indigo-500"
              placeholder="Expense name"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <input
              type="number"
              className="border border-slate-200 rounded-xl p-3 outline-indigo-500"
              placeholder="Amount ₹"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="1"
              required
            />

            <select
              className="border border-slate-200 rounded-xl p-3 outline-indigo-500"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Food</option>
              <option>Transport</option>
              <option>Shopping</option>
              <option>Entertainment</option>
              <option>Education</option>
              <option>Other</option>
            </select>

            <button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl p-3 font-semibold">
              Add Expense
            </button>
          </form>
        </section>

        {/* Transactions */}
        <section className="bg-white p-6 rounded-2xl shadow-sm mt-7">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-xl font-bold">Recent Transactions</h3>
            <span className="text-indigo-600 text-sm">{expenses.length} records</span>
          </div>

          <div className="space-y-4">
            {expenses.map((expense) => (
              <div
                key={expense.id}
                className="flex justify-between items-center border-b border-slate-100 pb-4"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-indigo-50 p-3 rounded-xl">💸</div>
                  <div>
                    <p className="font-semibold">{expense.title}</p>
                    <p className="text-sm text-slate-400">
                      {expense.category} · {expense.date}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <p className="font-bold text-red-500">
                    -₹{expense.amount.toLocaleString("en-IN")}
                  </p>
                  <button
                    onClick={() => deleteExpense(expense.id)}
                    className="text-slate-400 hover:text-red-500"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="text-center text-slate-400 mt-8">
          SpendWise © 2026 · Manage money smarter.
        </footer>
      </main>
    </div>
  );
}

export default App;
