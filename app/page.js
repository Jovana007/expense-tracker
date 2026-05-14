"use client";

import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import BalanceHero from "./components/BalanceHero";
import StatsCards from "./components/StatsCards";
import ExpenseList from "./components/ExpenseList";
import AddExpense from "./components/AddExpense";
import AddExpenseModal from "./components/AddExpenseModal"; 
import Chart from "./components/Chart";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const savedExpenses = localStorage.getItem("expenses");

    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "expenses",
      JSON.stringify(expenses)
    );
  }, [expenses]);

  const deleteExpense = (id) => {
    setExpenses(
      expenses.filter((expense) => expense.id !== id)
    );
  };
  const totalExpenses = expenses.reduce(
  (sum, expense) => sum + expense.amount,
  0
);
const categoryTotals = expenses.reduce((acc, expense) => {
  const cat = expense.category || "Other";

  acc[cat] = (acc[cat] || 0) + expense.amount;

  return acc;
}, {});

const balance = 5000 - totalExpenses;

  return (
    <main className="min-h-screen bg-[#f8f5f1]">

<Navbar setIsModalOpen={setIsModalOpen} />

      <div className="max-w-6xl mx-auto px-6">

        <BalanceHero balance={balance} />

        <StatsCards />
<Chart categoryTotals={categoryTotals} />
        <AddExpense
          expenses={expenses}
          setExpenses={setExpenses}
        />

        <ExpenseList
          expenses={expenses}
          deleteExpense={deleteExpense}
        />
<AddExpenseModal  isOpen={isModalOpen}
  setIsOpen={setIsModalOpen}
  expenses={expenses}
  setExpenses={setExpenses}

/>

      </div>

    </main>
  );
}