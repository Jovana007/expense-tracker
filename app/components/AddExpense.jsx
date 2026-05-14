"use client";

import { useState } from "react";

export default function AddExpense({
  expenses,
  setExpenses,
}) {

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const handleAddExpense = () => {
  if (!title || !amount) return;

  const newExpense = {
    id: Date.now(),
    title: title.trim(),
    category,
    amount: Number(amount),
  };

  setExpenses([newExpense, ...expenses]);

  setTitle("");
  setAmount("");
  setCategory("Food");
};
const [category, setCategory] = useState("Food");
  return (
    <div className="bg-white rounded-xl p-6 shadow mt-10">

      <h2 className="text-2xl font-bold mb-5">
        Add Expense
      </h2>

      <div className="flex flex-col md:flex-row gap-4">

        <input
          type="text"
          placeholder="Expense name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border rounded-xl px-4 py-3 w-full outline-none"
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border rounded-xl px-4 py-3 w-full outline-none"
        />
<select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
  className="border rounded-xl px-4 py-3 w-full outline-none"
>
  <option value="Food">Food</option>
  <option value="Travel">Travel</option>
  <option value="Shopping">Shopping</option>
  <option value="Other">Other</option>
</select>
        <button
          onClick={handleAddExpense}
          className="bg-black text-white px-6 py-3 rounded-xl"
        >
          Add
        </button>

      </div>

    </div>
  );
}