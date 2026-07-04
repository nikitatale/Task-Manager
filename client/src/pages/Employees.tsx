

import { useEffect, useState } from "react";

import { useAppDispatch, useAppSelector } from "../store/hooks";

import { fetchEmployees, createEmployee, updateEmployee, deleteEmployee } from "../store/employeeSlice";

import EmployeeFormModal from "../components/EmployeeFormModal";

function Employees() {

  const dispatch = useAppDispatch();

  const { employees, pages, page, loading } = useAppSelector((state) => state.employees);

  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] = useState("fullName");

  const [order, setOrder] = useState("asc");

  const [currentPage, setCurrentPage] = useState(1);

  const [showForm, setShowForm] = useState(false);

  const [editing, setEditing] = useState<any>(null);

  useEffect(() => {

    dispatch(fetchEmployees({ search, sortBy, order, page: currentPage, limit: 10 }));
  }, [search, sortBy, order, currentPage]);

  function handleAdd() {

    setEditing(null);

    setShowForm(true);
  }

  function handleEdit(emp: any) {

    setEditing(emp);

    setShowForm(true);
  }

  async function handleDelete(id: string) {

    if (window.confirm("Delete this employee?")) {

      await dispatch(deleteEmployee(id));
    }
  }

  async function handleFormSubmit(data: any) {

    if (editing) {

      await dispatch(updateEmployee({ id: editing.id, data }));

    } else {

      await dispatch(createEmployee(data));
    }

    setShowForm(false);

    dispatch(fetchEmployees({ search, sortBy, order, page: currentPage, limit: 10 }));
  }

  return (
    <div className="page">

      <div className="page-header">

        <h1>Employees</h1>

        <button onClick={handleAdd}>Add Employee</button>

      </div>

      <div className="toolbar">

        <input
          placeholder="Search by name, email or department"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />


        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>

          <option value="fullName">Sort by Name</option>

          <option value="email">Sort by Email</option>

          <option value="department">Sort by Department</option>

        </select>

        <select value={order} onChange={(e) => setOrder(e.target.value)}>

          <option value="asc">Ascending</option>

          <option value="desc">Descending</option>

        </select>

      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (

<table className="data-table">

          <thead>

            <tr>

              <th>Name</th>

              <th>Email</th>

              <th>Department</th>

              <th>Designation</th>

              <th>Actions</th>

            </tr>

          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.fullName}</td>

                <td>{emp.email}</td>

                <td>{emp.department}</td>

                <td>{emp.designation}</td>

                <td>

                  <button className="link-btn" onClick={() => handleEdit(emp)}>Edit</button>

                  <button className="link-btn danger" onClick={() => handleDelete(emp.id)}>Delete</button>

                </td>

              </tr>

))}

          </tbody>

        </table>
      )}

      <div className="pagination">

        {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (

<button
            key={p}
            className={p === page ? "active" : ""}
            onClick={() => setCurrentPage(p)}
          >
            {p}
          </button>
        ))}
      </div>

      {showForm && (

<EmployeeFormModal initial={editing} onClose={() => setShowForm(false)} onSubmit={handleFormSubmit} />
      )}
    </div>
  );
}

export default Employees;
