"use client";

import { useState } from "react";

export default function AddExpenseModal({
  isOpen,
  setIsOpen,
  expenses,
  setExpenses,
}) {

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  if (!isOpen) return null;

  const handleAdd = () => {

    if (!title || !amount) return;

    const newExpense = {
      id: Date.now(),
      title,
      category: "Other",
      amount: Number(amount),
    };

    setExpenses([newExpense, ...expenses]);

    setTitle("");
    setAmount("");
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

      <div className="bg-white p-6 rounded-2xl w-[90%] max-w-md">

        <h2 className="text-xl font-bold mb-4">
          Add Expense
        </h2>

        <input
          className="w-full border p-3 rounded-xl mb-3"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          className="w-full border p-3 rounded-xl mb-4"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <div className="flex justify-end gap-3">

          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-2 text-gray-500"
          >
            Cancel
          </button>

          <button
            onClick={handleAdd}
            className="bg-black text-white px-4 py-2 rounded-xl"
          >
            Add
          </button>

        </div>

      </div>

    </div>
  );
}