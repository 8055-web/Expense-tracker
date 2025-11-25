import { useState, useEffect } from "react";

export default function App() {
  const [expense, setExpense] = useState("");
  const [amount, setAmount] = useState("");
  const [list, setList] = useState([]);
  const [editId, setEditId] = useState(null);

  // Load data from LocalStorage
  useEffect(() => {
    const savedExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
    setList(savedExpenses);
  }, []);

  // Save data to LocalStorage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(list));
  }, [list]);

  const handleAddOrEdit = () => {
    if (!expense || !amount) return;

    if (editId) {
      // Edit existing element
      const updatedList = list.map((item) =>
        item.id === editId ? { ...item, expense, amount: Number(amount) } : item
      );

      setList(updatedList);
      setEditId(null);
    } else {
      // Add new element
      const newItem = {
        id: Date.now(),
        expense,
        amount: Number(amount),
      };
      setList([...list, newItem]);
    }

    setExpense("");
    setAmount("");
  };

  const handleDelete = (id) => {
    setList(list.filter((item) => item.id !== id));
  };

  const handleEdit = (item) => {
    setExpense(item.expense);
    setAmount(item.amount);
    setEditId(item.id);
  };

  const total = list.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="w-full max-w-md bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-semibold mb-4">Expense Tracker</h1>

        <input
          type="text"
          placeholder="Expense"
          value={expense}
          onChange={(e) => setExpense(e.target.value)}
          className="w-full border p-2 rounded mb-3"
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full border p-2 rounded mb-3"
        />

        <button
          onClick={handleAddOrEdit}
          className="w-full bg-blue-600 text-white py-2 rounded mb-5 hover:bg-blue-700"
        >
          {editId ? "Update Expense" : "Add Expense"}
        </button>

        {/* Total Expense */}
        <div className="bg-green-100 border border-green-400 p-3 rounded mb-4 flex justify-between">
          <span className="font-semibold">Total Expense:</span>
          <span className="font-bold text-green-700">₹{total}</span>
        </div>

        {/* Expense List */}
        {list.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center border-b py-2"
          >
            <span className="font-medium">{item.expense}</span>
            <span>₹{item.amount}</span>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(item)}
                className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
