

import { useEffect, useState } from "react";

import api from "../api/axios";

interface Props {
  initial?: any;
  onClose: () => void;
  onSubmit: (formData: FormData) => void;
}

function TaskFormModal({ initial, onClose, onSubmit }: Props) {

  const [title, setTitle] = useState(initial?.title || "");

  const [description, setDescription] = useState(initial?.description || "");

  const [priority, setPriority] = useState(initial?.priority || "Medium");

  const [status, setStatus] = useState(initial?.status || "Pending");

  const [startDate, setStartDate] = useState(initial?.startDate?.slice(0, 10) || "");

  const [dueDate, setDueDate] = useState(initial?.dueDate?.slice(0, 10) || "");

  const [assignedTo, setAssignedTo] = useState(

    typeof initial?.assignedTo === "object" ? initial?.assignedTo?.id : initial?.assignedTo || ""

  );

  const [file, setFile] = useState<File | null>(null);

  const [employees, setEmployees] = useState<any[]>([]);

  const [error, setError] = useState("");


  useEffect(() => {

    api.get("/employees", { params: { limit: 100 } }).then((res) => setEmployees(res.data.employees));
  }, []);

  function handleSubmit(e: React.FormEvent) {

    e.preventDefault();

    if (new Date(dueDate) < new Date(startDate)) {


      setError("Due date cannot be earlier than start date");

      return;
    }

    const formData = new FormData();

    formData.append("title", title);

    formData.append("description", description);

    formData.append("priority", priority);

    formData.append("status", status);

    formData.append("startDate", startDate);

    formData.append("dueDate", dueDate);

    formData.append("assignedTo", assignedTo);

    if (file) formData.append("attachment", file);

    onSubmit(formData);
  }

  return (

<div className="modal-overlay">

      <div className="modal-box">

        <h2>{initial ? "Edit Task" : "Create Task"}</h2>

        {error && <p className="error-text">{error}</p>}


        <form onSubmit={handleSubmit}>

          <label>Title</label>


          <input value={title} onChange={(e) => setTitle(e.target.value)} required />


          <label>Description</label>

          <textarea value={description} onChange={(e) => setDescription(e.target.value)} />


          <label>Priority</label>

          <select value={priority} onChange={(e) => setPriority(e.target.value)}>

            <option value="Low">Low</option>

            <option value="Medium">Medium</option>

            <option value="High">High</option>

          </select>


          <label>Status</label>

          <select value={status} onChange={(e) => setStatus(e.target.value)}>

            <option value="Pending">Pending</option>

            <option value="In Progress">In Progress</option>

            <option value="Completed">Completed</option>

          </select>

          <label>Start Date</label>

          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />

          <label>Due Date</label>

          <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} required />


          <label>Assigned Employee</label>

          <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} required>

            <option value="">Select employee</option>

            {employees.map((emp) => (

<option key={emp.id} value={emp.id}>{emp.fullName}</option>
            ))}
          </select>


          <label>Attachment (PDF, JPG, PNG - max 5MB)</label>

          <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => setFile(e.target.files?.[0] || null)} />


          <div className="modal-actions">

            <button type="button" className="secondary-btn" onClick={onClose}>Cancel</button>

            <button type="submit">Save</button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default TaskFormModal;
