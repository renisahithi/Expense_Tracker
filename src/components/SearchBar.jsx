
import { useState } from 'react'

function SearchBar() {
  const [expName, setexpName] = useState('')
  const [expAmount, setexpAmount] = useState('')
  const [expenses, setexpenses] = useState([])

  const addExpenseList = () => {
    if (expName.trim() === '') return

    const Amount = Number(expAmount)
    if (Number.isNaN(Amount) || Amount <= 0) return

    const newExpenses = {
      id: Date.now(),
      name: expName,
      amount: Amount
    }

    setexpenses([...expenses, newExpenses])
    setexpAmount('')
    setexpName('')
  }

  const deleteExpense = (id) => {
    setexpenses(expenses.filter(exp => exp.id !== id))
  }

 
  const total = expenses.reduce(
    (sum, exp) => sum + exp.amount, 0
  )

  return (
    <div className="flex justify-center items-center p-4">

      <div className="w-full max-w-md bg-gray-900 text-white p-6 rounded-2xl shadow-2xl">

        <h1 className="text-2xl font-bold text-center mb-2">
          Expense Tracker
        </h1>

        <p className="text-gray-400 text-center mb-6">
          Track your daily expenses
        </p>

     
        <div className="flex gap-2 mb-6">

          <input
            type="text"
            value={expName}
            placeholder="Expense name"
            className="min-w-0 flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-3 outline-none focus:border-blue-500"
            onChange={e => setexpName(e.target.value)}
          />

          <input
            type="number"
            value={expAmount}
            placeholder="Amount"
            className="w-24 bg-gray-800 border border-gray-700 rounded-lg px-2 py-3 outline-none focus:border-blue-500"
            onChange={e => setexpAmount(e.target.value)}
          />

        </div>

        <button
          className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition mb-6"
          onClick={addExpenseList}
        >
          + Add Expense
        </button>

        <h2 className="text-lg font-semibold mb-3">
          Recent Expenses
        </h2>

        <ul className="space-y-3">

          {expenses.map(exp => (
            <li
              key={exp.id}
              className="flex justify-between items-center gap-2 bg-gray-800 p-3 rounded-xl border border-gray-700"
            >

              <span className="font-medium break-all">
                {exp.name}
              </span>

              <div className="flex items-center gap-3 shrink-0">

                <span className="text-green-400 font-semibold">
                  ₹{exp.amount}
                </span>

                <button
                  className="text-red-400 hover:bg-red-500 hover:text-white border border-red-500 px-3 py-1 rounded-lg transition"
                  onClick={() => deleteExpense(exp.id)}
                >
                  Delete
                </button>

              </div>
            </li>
          ))}

        </ul>

        <div className="mt-6 border-t border-gray-700 pt-4 flex justify-between items-center">

          <h2 className="text-lg font-semibold">
            Total Expense
          </h2>

          <span className="   font-bold text-green-400">
            ₹{total}
          </span>

        </div>

      </div>
    </div>
  )
}

export default SearchBar
