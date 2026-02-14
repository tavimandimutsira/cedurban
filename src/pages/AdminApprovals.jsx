import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import { useAuth } from '../utils/auth';
import { useNavigate } from 'react-router-dom';
import { Container, Box, Typography, CircularProgress, List, ListItem, ListItemText, Button, Card, CardContent, Alert } from '@mui/material';

export default function AdminApprovals() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [pending, setPending] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchPending();
    // eslint-disable-next-line
  }, [user]);

  async function fetchPending() {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('/api/admin/pending-approvals');
      setPending(res.data.data || []);
    } catch (err) {
      console.error(err);
      setError('Could not fetch pending approvals');
    } finally {
      setLoading(false);
    }
  }

  async function approve(id) {
    try {
      await axios.post(`/api/admin/approve-user/${id}`);
      fetchPending();
    } catch (err) {
      console.error(err);
      setError('Could not approve user');
    }
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h2" gutterBottom>
        Pending Account Approvals
      </Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {loading && <CircularProgress sx={{ mt: 2 }} />}
      {pending.length === 0 && !loading && (
        <Alert severity="info">No pending approvals.</Alert>
      )}
      {pending.length > 0 && (
        <List>
          {pending.map(u => (
            <Card key={u.id} sx={{ mb: 2 }}>
              <CardContent>
                <ListItem disablePadding>
                  <ListItemText
                    primary={`${u.name} (${u.email})`}
                    secondary={`Type: ${u.account_type} | Requested: ${new Date(u.created_at).toLocaleString()}`}
                  />
                </ListItem>
                <Box sx={{ mt: 2 }}>
                  <Button
                    variant="contained"
                    color="success"
                    onClick={() => approve(u.id)}
                    size="small"
                  >
                    Approve
                  </Button>
                </Box>
              </CardContent>
            </Card>
          ))}
        </List>
      )}
    </Container>
  );
}