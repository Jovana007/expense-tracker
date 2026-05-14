export default function ExpenseList({
  expenses,
  deleteExpense,
}) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow mt-10">

      <div className="flex items-center justify-between mb-6">

        <h2 className="text-2xl font-bold">
          Recent Expenses
        </h2>

        <p className="text-sm text-gray-400">
          {expenses.length} items
        </p>

      </div>

      <div className="space-y-4">

        {expenses.map((expense) => (
          <div
            key={expense.id}
            className="flex items-center justify-between border-b pb-4"
          >

            {/* LEFT */}
            <div>

              <h3 className="font-semibold text-lg">
                {expense.title}
              </h3>

              <p className="text-sm text-gray-500">
                {expense.category}
              </p>

            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-4">

              <p className="text-red-500 font-semibold text-lg">
                -{expense.amount} KM
              </p>

              <button
                onClick={() =>
                  deleteExpense(expense.id)
                }
                className="text-sm text-gray-400 hover:text-red-500 transition"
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