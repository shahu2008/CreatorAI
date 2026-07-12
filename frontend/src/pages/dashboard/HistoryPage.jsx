import { useEffect, useState } from "react";
import api from "../../services/api";
import DashboardLayout from "../../components/dashboard/DashboardLayout";

function HistoryPage() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    async function loadHistory() {
      try {
        const response = await api.get("/history");
        setHistory(response.data);
      } catch (err) {
        console.error(err);
      }
    }

    loadHistory();
  }, []);

  return (
    <DashboardLayout>
      <h1 className="mb-8 text-4xl font-bold text-white">
        AI History
      </h1>

      <div className="space-y-4">
        {history.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-white/10 bg-[#18181F] p-5"
          >
            <h2 className="text-lg font-semibold text-white">
              {item.tool}
            </h2>

            <p className="mt-2 text-zinc-400">
              {item.prompt}
            </p>
          </div>
        ))}

        {history.length === 0 && (
          <p className="text-zinc-500">
            No history yet.
          </p>
        )}
      </div>
    </DashboardLayout>
  );
}

export default HistoryPage;