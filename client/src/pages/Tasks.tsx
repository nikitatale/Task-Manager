
import { useEffect, useState } from "react";

import { useAppDispatch, useAppSelector } from "../store/hooks";

import { fetchTasks, createTask, updateTask, deleteTask } from "../store/taskSlice";

import TaskFormModal from "../components/TaskFormModal";

function Tasks() {

  const dispatch = useAppDispatch();

  const { tasks, loading } = useAppSelector((state) => state.tasks);

  const { user } = useAppSelector((state) => state.auth);

  const [statusFilter, setStatusFilter] = useState("");

  const [priorityFilter, setPriorityFilter] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [editing, setEditing] = useState<any>(null);


  useEffect(() => {
  
    dispatch(fetchTasks({ status: statusFilter, priority: priorityFilter }));
  }, [statusFilter, priorityFilter]);

  function handleAdd() {
  
    setEditing(null);
  
    setShowForm(true);
  }

  function handleEdit(task: any) {
  
    if (task.status === "Completed") {
      alert("Completed tasks cannot be edited");
      return;
    }
  
    setEditing(task);
  
    setShowForm(true);
  }

  async function handleDelete(id: string) {
  
    if (window.confirm("Delete this task?")) {
      await dispatch(deleteTask(id));
    }
  }

  async function handleFormSubmit(formData: FormData) {
  
    if (editing) {
      await dispatch(updateTask({ id: editing.id, formData }));
  
    } else {
      await dispatch(createTask(formData));
    }
    setShowForm(false);
  }

  return (
    <div className="page">
  
      <div className="page-header">
  
        <h1>Tasks</h1>
  
        {user?.role === "admin" && <button onClick={handleAdd}>Create Task</button>}
  
      </div>

      <div className="toolbar">
  
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
  
          <option value="">All Status</option>
  
          <option value="Pending">Pending</option>
  
          <option value="In Progress">In Progress</option>
  
          <option value="Completed">Completed</option>
  
        </select>

        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
  
          <option value="">All Priority</option>
  
          <option value="Low">Low</option>
  
          <option value="Medium">Medium</option>
  
          <option value="High">High</option>
  
        </select>
  
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
  
  <table className="data-table">
  
          <thead>
  
            <tr>
  
              <th>Title</th>
  
              <th>Priority</th>
  
              <th>Status</th>
  
              <th>Start Date</th>
  
              <th>Due Date</th>
  
              <th>Assigned To</th>
  
              <th>Attachment</th>
  
              <th>Actions</th>
  
            </tr>
  
          </thead>
  
          <tbody>
  
            {tasks.map((task) => (
  
  <tr key={task.id}>
  
                <td>{task.title}</td>
  
                <td>{task.priority}</td>
  
                <td>{task.status}</td>
  
  
                <td>{task.startDate.slice(0, 10)}</td>
  
                <td>{task.dueDate.slice(0, 10)}</td>
  
                <td>{typeof task.assignedTo === "object" ? task.assignedTo.fullName : ""}</td>
  
                <td>
                  {task.attachment ? (
                    <a href={`http://localhost:5000/uploads/${task.attachment}`} target="_blank" rel="noreferrer">View</a>
                  ) : (
                    "-"
  
  )}
                </td>
  
                <td>
  
                  <button className="link-btn" onClick={() => handleEdit(task)}>Edit</button>
                  {user?.role === "admin" && (
  
  <button className="link-btn danger" onClick={() => handleDelete(task.id)}>Delete</button>
                  )}
  
                </td>
              </tr>
            ))}
  
          </tbody>
  
        </table>
      )}

      {showForm && (
        <TaskFormModal initial={editing} onClose={() => setShowForm(false)} onSubmit={handleFormSubmit} />
      )}
    </div>
  );
}

export default Tasks;
