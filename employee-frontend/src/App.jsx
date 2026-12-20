
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editingEmployee, setEditingEmployee] = useState(null);

  const [formData, setFormData] = useState({
    employeeId: "",
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    designation: "",
    salary: "",
    phone: ""
  });

  const [editForm, setEditForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    designation: "",
    salary: "",
    phone: ""
  });

  // GET - Fetch employees
  const fetchEmployees = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/employees");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch employees");
      }

      setEmployees(data.data || data);
    } catch (error) {
      console.error(error);
      alert("Unable to fetch employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Handle Add Form
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // POST - Add Employee
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/employees", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          salary: Number(formData.salary)
        })
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Failed to add employee");
        return;
      }

      alert("Employee Added Successfully!");

      setFormData({
        employeeId: "",
        firstName: "",
        lastName: "",
        email: "",
        department: "",
        designation: "",
        salary: "",
        phone: ""
      });

      fetchEmployees();
    } catch (error) {
      console.error(error);
      alert("Unable to connect to server");
    }
  };

  // Open Edit Popup
  const handleEditClick = (employee) => {
    setEditingEmployee(employee);

    setEditForm({
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email,
      department: employee.department,
      designation: employee.designation,
      salary: employee.salary,
      phone: employee.phone
    });
  };

  // Handle Edit Form Changes
  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  // PUT - Update Employee
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:5000/api/employees/${editingEmployee.employeeId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            ...editForm,
            salary: Number(editForm.salary)
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Failed to update employee");
        return;
      }

      alert("Employee Updated Successfully!");

      setEditingEmployee(null);
      fetchEmployees();
    } catch (error) {
      console.error(error);
      alert("Unable to connect to server");
    }
  };

  // DELETE - Remove Employee
  const handleDelete = async (employeeId) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete employee ${employeeId}?`
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/employees/${employeeId}`,
        {
          method: "DELETE"
        }
      );

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Failed to delete employee");
        return;
      }

      alert("Employee Deleted Successfully!");
      fetchEmployees();
    } catch (error) {
      console.error(error);
      alert("Unable to connect to server");
    }
  };

  // Search by Employee ID or Name
  const filteredEmployees = employees.filter((employee) => {
    const searchText = search.toLowerCase();

    const fullName =
      `${employee.firstName} ${employee.lastName}`.toLowerCase();

    return (
      employee.employeeId.toLowerCase().includes(searchText) ||
      fullName.includes(searchText)
    );
  });

  return (
    <div className="app">
      <header className="header">
        <h1>Employee Management System</h1>
        <p>Manage your company employees</p>
      </header>

      <main className="container">

        {/* Dashboard */}
        <div className="dashboard-card">
          <h2>Employee Dashboard</h2>

          <div className="stats">
            <div className="stat-box">
              <h3>Total Employees</h3>
              <p>{employees.length}</p>
            </div>
          </div>
        </div>

        {/* Add Employee */}
        <div className="employee-card">
          <h2>Add New Employee</h2>

          <form onSubmit={handleSubmit} className="employee-form">
            <input name="employeeId" placeholder="Employee ID"
              value={formData.employeeId} onChange={handleChange} required />

            <input name="firstName" placeholder="First Name"
              value={formData.firstName} onChange={handleChange} required />

            <input name="lastName" placeholder="Last Name"
              value={formData.lastName} onChange={handleChange} required />

            <input name="email" type="email" placeholder="Email"
              value={formData.email} onChange={handleChange} required />

            <input name="department" placeholder="Department"
              value={formData.department} onChange={handleChange} required />

            <input name="designation" placeholder="Designation"
              value={formData.designation} onChange={handleChange} required />

            <input name="salary" type="number" placeholder="Salary"
              value={formData.salary} onChange={handleChange}
              min="0" required />

            <input name="phone" type="tel" placeholder="10-digit Phone Number"
              value={formData.phone} onChange={handleChange}
              pattern="[0-9]{10}" required />

            <button type="submit">Add Employee</button>
          </form>
        </div>

        {/* Employee List */}
        <div className="employee-card">
          <h2>Employee List</h2>

          <input
            type="text"
            className="search-input"
            placeholder="Search by Employee ID or Name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {loading ? (
            <p>Loading employees...</p>
          ) : filteredEmployees.length === 0 ? (
            <p>No employees found.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Employee ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Designation</th>
                  <th>Salary</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredEmployees.map((employee) => (
                  <tr key={employee._id}>
                    <td>{employee.employeeId}</td>
                    <td>{employee.firstName} {employee.lastName}</td>
                    <td>{employee.email}</td>
                    <td>{employee.department}</td>
                    <td>{employee.designation}</td>
                    <td>₹{employee.salary}</td>

                    <td className="action-buttons">
                      <button
                        className="edit-btn"
                        onClick={() => handleEditClick(employee)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(employee.employeeId)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Edit Employee Popup */}
        {editingEmployee && (
          <div className="modal-overlay">
            <div className="modal">
              <h2>Edit Employee</h2>

              <p className="employee-id-label">
                Employee ID: {editingEmployee.employeeId}
              </p>

              <form onSubmit={handleUpdate} className="employee-form">
                <input name="firstName" placeholder="First Name"
                  value={editForm.firstName} onChange={handleEditChange} required />

                <input name="lastName" placeholder="Last Name"
                  value={editForm.lastName} onChange={handleEditChange} required />

                <input name="email" type="email" placeholder="Email"
                  value={editForm.email} onChange={handleEditChange} required />

                <input name="department" placeholder="Department"
                  value={editForm.department} onChange={handleEditChange} required />

                <input name="designation" placeholder="Designation"
                  value={editForm.designation} onChange={handleEditChange} required />

                <input name="salary" type="number" placeholder="Salary"
                  value={editForm.salary} onChange={handleEditChange}
                  min="0" required />

                <input name="phone" type="tel" placeholder="10-digit Phone Number"
                  value={editForm.phone} onChange={handleEditChange}
                  pattern="[0-9]{10}" required />

                <button type="submit">Save Changes</button>

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setEditingEmployee(null)}
                >
                  Cancel
                </button>
              </form>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default App;
