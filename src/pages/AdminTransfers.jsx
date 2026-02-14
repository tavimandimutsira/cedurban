import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import { useAuth } from '../utils/auth';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Card, CardContent, Button, Box, CircularProgress, Alert } from '@mui/material';

export default function AdminTransfers() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchFailed();
    // eslint-disable-next-line
  }, [user]);

  async function fetchFailed() {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('/api/admin/transfers/failed');
      setTransfers(res.data.data || []);
    } catch (err) {
      console.error(err);
      setError('Could not fetch transfers');
    } finally {
      setLoading(false);
    }
  }

  async function retry(id) {
    try {
      await axios.post(`/api/admin/transfers/retry/${id}`);
      setMessage('Retry requested');
      fetchFailed();
    } catch (err) {
      console.error(err);
      setError('Retry failed: ' + (err.response?.data?.error || err.message));
    }
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h2" gutterBottom>
        Failed Transfers
      </Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
      {loading && <CircularProgress sx={{ mt: 2 }} />}
      {transfers.length === 0 && !loading && (
        <Alert severity="info">No failed transfers.</Alert>
      )}
      {transfers.map(t => (
        <Card key={t.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="body1">
              <strong>Transfer ID:</strong> {t.id}
            </Typography>
            <Typography variant="body2">Donation: {t.donation_id}</Typography>
            <Typography variant="body2">Organization: {t.organization_id}</Typography>
            <Typography variant="body2">Amount: {(t.amount_cents/100).toFixed(2)}</Typography>
            <Typography variant="body2">Status: {t.status}</Typography>
            <Box sx={{ mt: 2, p: 1, backgroundColor: '#f5f5f5', borderRadius: 1 }}>
              <Typography variant="caption" component="pre" sx={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                {JSON.stringify(t.response, null, 2)}
              </Typography>
            </Box>
            <Box sx={{ mt: 2 }}>
              <Button
                variant="contained"
                color="warning"
                onClick={() => retry(t.id)}
                size="small"
              >
                Retry Transfer
              </Button>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}