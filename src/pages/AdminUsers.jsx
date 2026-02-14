import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import { useAuth } from '../utils/auth';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Paper, Box } from '@mui/material';

export default function AdminUsers() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!user || user.role !== 'admin') navigate('/');
    fetchUsers();
    // eslint-disable-next-line
  }, [user]);

  async function fetchUsers() {
    try {
      const res = await axios.get('/api/admin/users');
      setUsers(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  }

  async function promote(u) {
    try {
      await axios.post(`/api/admin/promote/${u.id}`);
      fetchUsers();
    } catch (err) {
      console.error('Promote failed', err);
    }
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h2" gutterBottom>
        Manage Users
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
            <TableRow>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Email</strong></TableCell>
              <TableCell><strong>Role</strong></TableCell>
              <TableCell align="right"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map(u => (
              <TableRow key={u.id} hover>
                <TableCell>{u.name}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>{u.role}</TableCell>
                <TableCell align="right">
                  {u.role !== 'admin' && (
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => promote(u)}
                    >
                      Promote to Admin
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}