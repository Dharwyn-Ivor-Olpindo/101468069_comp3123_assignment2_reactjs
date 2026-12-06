import React from 'react';
import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import api from '../api/axiosClient';

const EmployeeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  useEffect(() => {
    let active = true;
    const fetchDetail = async () => {
      try {
        const { data } = await api.get(`/api/employees/${id}`);
        if (active) setEmployee(data);
      } catch (err) {
        if (active) setError(err.response?.data?.message || 'Employee not found.');
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchDetail();
    return () => {
      active = false;
    };
  }, [id]);

  const handleDelete = async () => {
    try {
      await api.delete(`/api/employees/${id}`);
      navigate('/employees', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete employee.');
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border" role="status" />
      </div>
    );
  }

  if (error || !employee) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">{error || 'Employee not found.'}</div>
        <Link className="btn btn-secondary" to="/employees">
          Back to List
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-4" style={{ maxWidth: '640px' }}>
      <div className="card shadow-sm">
        <div className="card-body p-4">
          <div className="d-flex align-items-center gap-3 mb-4">
            {employee.profile_picture && (
              <img
                src={
                  employee.profile_picture.startsWith('http')
                    ? employee.profile_picture
                    : `${apiBase}${employee.profile_picture}`
                }
                alt={`${employee.first_name} ${employee.last_name}`}
                width="72"
                height="72"
                className="rounded-circle object-fit-cover"
              />
            )}
            <div>
              <h3 className="mb-0">
                {employee.first_name} {employee.last_name}
              </h3>
              <span className="text-muted">
                {employee.designation} — {employee.department}
              </span>
            </div>
          </div>

          <dl className="row mb-4">
            <dt className="col-sm-4">Email</dt>
            <dd className="col-sm-8">{employee.email}</dd>
            <dt className="col-sm-4">Gender</dt>
            <dd className="col-sm-8">{employee.gender}</dd>
            <dt className="col-sm-4">Salary</dt>
            <dd className="col-sm-8">${Number(employee.salary).toLocaleString()}</dd>
            <dt className="col-sm-4">Date of Joining</dt>
            <dd className="col-sm-8">
              {employee.date_of_joining
                ? new Date(employee.date_of_joining).toLocaleDateString()
                : 'N/A'}
            </dd>
          </dl>

          <div className="d-flex gap-2">
            <Link className="btn btn-primary" to={`/employees/edit/${employee._id}`}>
              Edit
            </Link>
            <button type="button" className="btn btn-danger" onClick={handleDelete}>
              Delete
            </button>
            <Link className="btn btn-outline-secondary" to="/employees">
              Back
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetailPage;