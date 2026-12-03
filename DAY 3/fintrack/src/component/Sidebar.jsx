import {
  LayoutDashboard,
  Wallet,
  ChartNoAxesColumn,
  Settings,
} from "lucide-react";

function Sidebar() {
  return (
   <aside className="w-64 min-h-screen bg-gray-950 text-white p-6">

      <h1 className="text-2xl font-bold mb-10">
        FinTrack
      </h1>

      <nav className="space-y-4">

        <div className="flex items-center gap-3 bg-blue-600 p-3 rounded-lg">
          <LayoutDashboard size={20} />
          Dashboard
        </div>

        <div className="flex items-center gap-3 p-3 text-slate-300">
          <Wallet size={20} />
          Transactions
        </div>

        <div className="flex items-center gap-3 p-3 text-slate-300">
          <ChartNoAxesColumn size={20} />
          Analytics
        </div>

        <div className="flex items-center gap-3 p-3 text-slate-300">
          <Settings size={20} />
          Settings
        </div>

      </nav>

    </aside>
  );
}

export default Sidebar;