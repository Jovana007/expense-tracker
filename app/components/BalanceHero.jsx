export default function BalanceHero({ balance }) {
  return (
    <div className="mt-10 text-center">

      <p className="text-gray-500 text-sm uppercase tracking-widest">
        Total Balance
      </p>

      <h1 className="text-6xl md:text-7xl font-bold tracking-tight mt-2">
        {balance} KM
      </h1>

      <p className={`mt-2 text-sm ${balance >= 0 ? "text-green-600" : "text-red-500"}`}>
        {balance >= 0 ? "All good 👍" : "You're in minus ⚠️"}
      </p>

    </div>
  );
}