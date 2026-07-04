

import { useState } from "react";


interface Props {
  initial?: any;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

function EmployeeFormModal({ initial, onClose, onSubmit }: Props) {

  const [fullName, setFullName] = useState(initial?.fullName || "");

  const [email, setEmail] = useState(initial?.email || "");

  const [password, setPassword] = useState("");

  const [department, setDepartment] = useState(initial?.department || "");

  const [designation, setDesignation] = useState(initial?.designation || "");

 
  function handleSubmit(e: React.FormEvent) {
 
    e.preventDefault();
 
    const data: any = { fullName, email, department, designation };
 
    if (!initial) data.password = password;
 
    onSubmit(data);
  }

  return (
 
 <div className="modal-overlay">
 
      <div className="modal-box">
 
        <h2>{initial ? "Edit Employee" : "Add Employee"}</h2>
 
        <form onSubmit={handleSubmit}>
 
          <label>Name</label>
 
          <input value={fullName} onChange={(e) => setFullName(e.target.value)} required />

 
          <label>Email</label>
 
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

          {!initial && (
            <>
 
              <label>Password</label>
 
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </>
          )}

          <label>Department</label>
 
          <input value={department} onChange={(e) => setDepartment(e.target.value)} />

          <label>Designation</label>
 
          <input value={designation} onChange={(e) => setDesignation(e.target.value)} />

          <div className="modal-actions">
 
            <button type="button" className="secondary-btn" onClick={onClose}>Cancel</button>
 
            <button type="submit">Save</button>
 
          </div>
 
        </form>
 
      </div>
 
    </div>
  );
}

export default EmployeeFormModal;
