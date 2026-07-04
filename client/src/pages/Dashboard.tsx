
import { useEffect, useState } from "react";

import api from "../api/axios";

import { useAppSelector } from "../store/hooks";

function Dashboard() {

  const { user } = useAppSelector((state) => state.auth);

  const [stats, setStats] = useState<any>(null);

  useEffect(() => {

    api.get("/dashboard").then((res) => setStats(res.data));
  }, []);

  if (!stats) return <div className="page"><p>Loading...</p></div>;

  const cards =

  user?.role === "admin"
      ? [
          { label: "Total Employees", value: stats.totalEmployees },
          { label: "Total Tasks", value: stats.totalTasks },
          { label: "Completed Tasks", value: stats.completedTasks },
          { label: "Pending Tasks", value: stats.pendingTasks }
        ]
      : [
          { label: "My Tasks", value: stats.myTasks },

          { label: "Completed", value: stats.completed },

          { label: "Pending", value: stats.pending },

          { label: "Overdue", value: stats.overdue }
        ];

  return (

<div className="page">

      <h1>Dashboard</h1>

      <div className="stat-cards">

        {cards.map((card) => (
          <div className="stat-card" key={card.label}>

            <p className="stat-value">{card.value}</p>

            <p className="stat-label">{card.label}</p>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Dashboard;
