import { Search, Bell } from "lucide-react";

function Navbar() {
  return (
    <div className="flex justify-between items-center bg-white p-5 rounded-xl shadow-sm mb-8">

      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Dashboard
        </h2>

        <p className="text-sm text-slate-500">
          Welcome back!
        </p>
      </div>

      <div className="flex items-center gap-5">

        <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none w-24"
          />
        </div>

        <Bell size={22} className="text-slate-600" />

        <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
          LM
        </div>

      </div>

    </div>
  );
}

export default Navbar;