import React, { useState } from 'react';
import axios from '../api/axios';
import { useAuth } from '../utils/auth';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Button, Alert, CircularProgress } from '@mui/material';

export default function ProfileConnect() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const apiBase = process.env.REACT_APP_API_URL || '';

  async function createAccount() {
    setLoading(true);
    setError('');
    try {
      const res = await axios.post(`${apiBase}/api/stripe/create-account`);
      const url = res.data.url;
      if (url) {
        window.location.href = url;
      } else {
        setError('Could not create onboarding link');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Error creating Stripe account');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box sx={{ py: 2 }}>
      <Typography variant="h6" gutterBottom>
        Stripe Connect (Creators)
      </Typography>
      <Typography variant="body2" color="textSecondary" paragraph>
        Create a Stripe Express account so you can receive payouts directly.
      </Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Button
        variant="contained"
        onClick={createAccount}
        disabled={loading}
        fullWidth
      >
        {loading ? <CircularProgress size={24} /> : 'Create / Onboard Connect Account'}
      </Button>
    </Box>
  );
}