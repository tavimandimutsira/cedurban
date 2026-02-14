import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../utils/auth';

export default function Navbar() {
  const { user } = useAuth();

  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
      <h1 style={{ margin: 0 }}><Link to="/">CrowdFund</Link></h1>
      <nav>
        <Link to="/create" style={{ marginRight: 12 }}>Create</Link>
        <Link to="/profile" style={{ marginRight: 12 }}>Profile</Link>
        {user && user.role === 'admin' && (
          <>
            <Link to="/admin/orgs" style={{ marginRight: 12 }}>Approve Orgs</Link>
            <Link to="/admin/transfers" style={{ marginRight: 12 }}>Transfers</Link>
            <Link to="/admin/users" style={{ marginRight: 12 }}>Users</Link>
          </>
        )}
        <Link to="/login">Login</Link>
      </nav>
    </header>
  );
}