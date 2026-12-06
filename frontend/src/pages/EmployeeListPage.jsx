import React from 'react';
import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axiosClient';

const EmployeeListPage = () => {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [designation, setDesignation] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (department.trim()) params.department = department.trim();
      if (designation.trim()) params.designation = designation.trim();

      const { data } = await api.get('/api/employees', { params });
      setEmployees(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load employees.');
    } finally {
      setLoading(false);
    }
  }, [search, department, designation]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/employees/${id}`);
      setEmployees((prev) => prev.filter((emp) => emp._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete employee.');
    }
  };

  const handleReset = () => {
    setSearch('');
    setDepartment('');
    setDesignation('');
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Employees</h2>
        <Link className="btn btn-primary" to="/employees/add">
          Add Employee
        </Link>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <div className="row g-2">
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Search name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <input
                type="text"
                className="form-control"
                placeholder="Filter by department"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <input
                type="text"
                className="form-control"
                placeholder="Filter by designation"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
              />
            </div>
            <div className="col-md-2 d-grid">
              <button type="button" className="btn btn-outline-secondary" onClick={handleReset}>
                Clear
              </button>
            </div>
          </div>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <div className="text-center py-4">
          <div className="spinner-border" role="status" />
        </div>
      ) : employees.length === 0 ? (
        <div className="alert alert-info">No employee records found.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead>
              <tr>
                <th>Photo</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp._id}>
                  <td>
                    {emp.profile_picture ? (
                      <img
                        src={
                          emp.profile_picture.startsWith('http')
                            ? emp.profile_picture
                            : `${apiBase}${emp.profile_picture}`
                        }
                        alt={`${emp.first_name} ${emp.last_name}`}
                        width="40"
                        height="40"
                        className="rounded-circle object-fit-cover"
                      />
                    ) : (
                      <span className="badge bg-secondary">None</span>
                    )}
                  </td>
                  <td>
                    {emp.first_name} {emp.last_name}
                  </td>
                  <td>{emp.email}</td>
                  <td>{emp.department}</td>
                  <td>{emp.designation}</td>
                  <td>${Number(emp.salary).toLocaleString()}</td>
                  <td>
                    <div className="d-flex gap-1">
                      <Link className="btn btn-sm btn-outline-info" to={`/employees/${emp._id}`}>
                        View
                      </Link>
                      <Link className="btn btn-sm btn-outline-primary" to={`/employees/edit/${emp._id}`}>
                        Edit
                      </Link>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(emp._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default EmployeeListPage;