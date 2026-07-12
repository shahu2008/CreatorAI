import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  Mail,
  Camera,
  PlaySquare,
  Search,
  Lightbulb,
  History,
  LogOut,
} from "lucide-react";

const menuItems = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    path: "/dashboard",
  },
  {
    icon: MessageSquare,
    label: "AI Chat",
    path: "/dashboard/chat",
  },
  {
    icon: FileText,
    label: "Blog Writer",
    path: "/dashboard/blog",
  },
  {
    icon: Mail,
    label: "Email Writer",
    path: "/dashboard/email",
  },
  {
    icon: Camera,
    label: "Instagram",
    path: "/dashboard/instagram",
  },
  {
    icon: PlaySquare,
    label: "YouTube",
    path: "/dashboard/youtube",
  },
  {
    icon: Search,
    label: "SEO Optimizer",
    path: "/dashboard/seo",
  },
  {
    icon: Lightbulb,
    label: "Content Ideas",
    path: "/dashboard/ideas",
  },
  {
    icon: History,
    label: "History",
    path: "/dashboard/history",
  },
];

function Sidebar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <aside className="flex h-screen w-72 flex-col border-r border-white/10 bg-[#111116]">
      <div className="border-b border-white/10 p-6">
        <h1 className="text-3xl font-bold text-white">
          Creator<span className="text-cyan-400">AI</span>
        </h1>
      </div>

      <nav className="flex-1 space-y-2 p-5">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-xl px-4 py-3 transition ${
                  isActive
                    ? "bg-violet-600 text-white"
                    : "text-zinc-300 hover:bg-violet-600 hover:text-white"
                }`
              }
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-5">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-red-400 transition hover:bg-red-500 hover:text-white"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;