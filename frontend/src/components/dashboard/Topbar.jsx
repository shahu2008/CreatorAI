import { Bell, Search } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function Topbar() {
  const { user } = useAuth();

  return (
    <header className="flex h-20 items-center justify-between border-b border-white/10 bg-[#111116] px-8">

      <div>
        <h2 className="text-2xl font-bold text-white">
          Welcome back{user ? `, ${user.username}` : ""} 👋
        </h2>

        <p className="mt-1 text-sm text-zinc-400">
          Manage all your AI tools from one workspace.
        </p>
      </div>

      <div className="flex items-center gap-5">

        <div className="flex items-center rounded-xl border border-white/10 bg-[#1A1A22] px-4 py-2">

          <Search
            size={18}
            className="text-zinc-400"
          />

          <input
            type="text"
            placeholder="Search..."
            className="ml-3 bg-transparent text-white outline-none placeholder:text-zinc-500"
          />

        </div>

        <button className="rounded-xl bg-[#1A1A22] p-3 text-zinc-300 transition hover:bg-violet-600 hover:text-white">
          <Bell size={20} />
        </button>

        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-600 font-bold text-white">
          {user?.username?.charAt(0).toUpperCase() || "U"}
        </div>

      </div>

    </header>
  );
}

export default Topbar;