export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">

      <div className="bg-white rounded-xl p-5 shadow">
        <p className="text-gray-500 text-sm">Income</p>
        <h2 className="text-2xl font-bold text-green-600">+3,200 KM</h2>
      </div>

      <div className="bg-white rounded-xl p-5 shadow">
        <p className="text-gray-500 text-sm">Expenses</p>
        <h2 className="text-2xl font-bold text-red-500">-1,120 KM</h2>
      </div>

      <div className="bg-white rounded-xl p-5 shadow">
        <p className="text-gray-500 text-sm">Savings</p>
        <h2 className="text-2xl font-bold">2,080 KM</h2>
      </div>

    </div>
  );
}