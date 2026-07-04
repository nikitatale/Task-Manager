
import { Link, useNavigate } from "react-router-dom";

import { useEffect, useState } from "react";

import { useAppDispatch, useAppSelector } from "../store/hooks";

import { logout } from "../store/authSlice";

import api from "../api/axios";

import { Notification } from "../types";

function Navbar() {

  const { user } = useAppSelector((state) => state.auth);

  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const [notifications, setNotifications] = useState<Notification[]>([]);

  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {

    if (user) {
      api.get("/notifications").then((res) => setNotifications(res.data));
    }
  }, [user]);

  function handleLogout() {

    dispatch(logout());

    navigate("/login");
  }

  async function markRead(id: string) {

    await api.put(`/notifications/${id}/read`);

    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  }

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  if (!user) return null;

  return (
    <nav className="navbar">

      <div className="navbar-left">

        <Link to="/dashboard" className="brand">Task Manager</Link>

        <Link to="/dashboard">Dashboard</Link>

        <Link to="/tasks">Tasks</Link>

        {user.role === "admin" && <Link to="/employees">Employees</Link>}

        {user.role === "admin" && <Link to="/reports">Reports</Link>}
      </div>

      <div className="navbar-right">

        <div className="notification-wrap">

          <button className="bell-btn" onClick={() => setShowNotifications((prev) => !prev)}>

            Notifications {unreadCount > 0 && <span className="badge">{unreadCount}</span>}

          </button>

          {showNotifications && (
            <div className="notification-dropdown">

              {notifications.length === 0 && <p className="empty-msg">No notifications</p>}

              {notifications.map((n) => (

<div key={n.id} className={`notification-item ${n.isRead ? "" : "unread"}`} onClick={() => markRead(n.id)}>
                  <p>{n.message}</p>

                  <span>{new Date(n.createdAt).toLocaleString()}</span>
                </div>
              ))}
            </div>
          )}
        </div>


        <span className="user-name">{user.fullName} ({user.role})</span>

        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
