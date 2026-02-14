import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import { useAuth } from '../utils/auth';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Card, CardContent, TextField, Button, Box, CircularProgress, Alert } from '@mui/material';

export default function AdminOrgsApprove() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orgs, setOrgs] = useState([]);
  const [bank, setBank] = useState({ name:'', account_number:'', bank_code:'', currency:'NGN' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'admin') navigate('/');
    fetchPending();
    // eslint-disable-next-line
  }, [user]);

  async function fetchPending() {
    setLoading(true);
    try {
      const res = await axios.get('/api/admin/organizations/pending');
      setOrgs(res.data.data || []);
    } catch (err) {
      setError('Could not fetch pending organizations');
    } finally {
      setLoading(false);
    }
  }

  async function approve(id) {
    setError('');
    if (!bank.name || !bank.account_number || !bank.bank_code) {
      setError('Enter all bank details');
      return;
    }
    try {
      await axios.post(`/api/admin/organizations/approve/${id}`, bank);
      fetchPending();
    } catch (err) {
      setError('Error approving organization');
    }
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h2" gutterBottom>
        Pending Organizations
      </Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {loading && <CircularProgress sx={{ mt: 2 }} />}
      
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Bank Details to Use When Approving
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="Recipient Name"
              fullWidth
              value={bank.name}
              onChange={e => setBank({...bank, name:e.target.value})}
            />
            <TextField
              label="Account Number"
              fullWidth
              value={bank.account_number}
              onChange={e => setBank({...bank, account_number:e.target.value})}
            />
            <TextField
              label="Bank Code"
              fullWidth
              value={bank.bank_code}
              onChange={e => setBank({...bank, bank_code:e.target.value})}
            />
          </Box>
        </CardContent>
      </Card>

      {orgs.map(o => (
        <Card key={o.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              {o.name}
            </Typography>
            <Typography variant="body2" color="textSecondary" gutterBottom>
              Type: {o.type}
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Button
                variant="contained"
                color="success"
                onClick={() => approve(o.id)}
              >
                Approve & Create Recipient
              </Button>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}