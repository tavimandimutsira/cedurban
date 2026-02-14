import React, { useState } from 'react';
import axios from '../api/axios';
import { useAuth } from '../utils/auth';
import { Box, Button, Typography, Alert, CircularProgress } from '@mui/material';

export default function ProfileConnect() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function createAccount() {
    setLoading(true);
    setError('');
    try {
      const res = await axios.post('/api/stripe/create-account');
      const url = res.data.url;
      if (url) {
        window.location.href = url;
      } else {
        setError('Could not create onboarding link');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Could not create Stripe onboarding link.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box sx={{ py: 2 }}>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Typography variant="body2" color="textSecondary" paragraph>
        Create a Stripe Express account to receive payouts directly.
      </Typography>
      <Button
        variant="contained"
        onClick={createAccount}
        disabled={loading}
        fullWidth
      >
        {loading ? <CircularProgress size={24} /> : 'Onboard to Stripe'}
      </Button>
    </Box>
  );
}