import { FiSettings, FiUser } from "react-icons/fi";

export default function Navbar({ setItsModalOpen }) {
  return (
    <nav className="w-full bg-white border-b px-6 py-4 flex items-center justify-between">

      {/* LEFT - LOGO */}
      <div className="text-2xl font-bold">
        Finora
      </div>

      {/* CENTER - MENU */}
      <div className="hidden md:flex gap-8 text-gray-600">
        <a href="#" className="hover:text-black">Home</a>
        <a href="#" className="hover:text-black">Expenses</a>
        <a href="#" className="hover:text-black">Analytics</a>
      </div>

      {/* RIGHT - ACTIONS */}
      <div className="flex items-center gap-4">

        <button className="p-2 rounded-full hover:bg-gray-100">
          <FiSettings size={18} />
        </button>
 <button
        onClick={() => setIsModalOpen(true)}
        className="bg-black text-white px-4 py-2 rounded-xl"
      >
        + Add Expense
      </button>
        <button className="bg-black text-white px-4 py-2 rounded-xl flex items-center gap-2">
          <FiUser size={16} />
          Profile
        </button>

      </div>

    </nav>
  );
}