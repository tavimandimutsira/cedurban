import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import { useAuth } from '../utils/auth';
import { Container, Box, TextField, Button, Card, CardContent, Typography, FormControl, InputLabel, Select, MenuItem, Alert, Divider, Grid } from '@mui/material';
import ProfileConnect from '../components/ProfileConnect';

export default function Profile() {
  const { user, save } = useAuth();
  const [form, setForm] = useState({ name: '', account_type: 'individual' });
  const [stripeStatus, setStripeStatus] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;
    setForm({ name: user.name, account_type: user.account_type || 'individual' });
    axios.get('/api/stripe/status').then(res => setStripeStatus(res.data)).catch(() => {});
  }, [user]);

  async function saveProfile(e) {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const res = await axios.put('/api/auth/profile', { name: form.name, account_type: form.account_type });
      save(localStorage.getItem('token'), res.data.user);
      setMessage('Profile saved successfully');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Save failed');
    }
  }

  if (!user) return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Alert severity="info">Please login to view your profile</Alert>
    </Container>
  );

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h5" component="h2" gutterBottom>
                Profile Settings
              </Typography>
              {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
              {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
              <form onSubmit={saveProfile}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <TextField
                    label="Name"
                    fullWidth
                    value={form.name}
                    onChange={e => setForm({...form, name: e.target.value})}
                    required
                  />
                  <FormControl fullWidth>
                    <InputLabel>Account Type</InputLabel>
                    <Select
                      value={form.account_type}
                      onChange={e => setForm({...form, account_type: e.target.value})}
                      label="Account Type"
                    >
                      <MenuItem value="individual">Individual</MenuItem>
                      <MenuItem value="ngo">NGO</MenuItem>
                      <MenuItem value="church">Church</MenuItem>
                      <MenuItem value="other">Other</MenuItem>
                    </Select>
                  </FormControl>
                  <Button type="submit" variant="contained" fullWidth>
                    Save Profile
                  </Button>
                </Box>
              </form>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h5" component="h2" gutterBottom>
                Stripe Connect
              </Typography>
              <Divider sx={{ my: 2 }} />
              {stripeStatus && stripeStatus.connected ? (
                <Box>
                  <Typography variant="body2" gutterBottom>
                    <strong>Account ID:</strong> {stripeStatus.account.id}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Charges Enabled:</strong> {stripeStatus.account.charges_enabled ? 'Yes' : 'No'}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Payouts Enabled:</strong> {stripeStatus.account.payouts_enabled ? 'Yes' : 'No'}
                  </Typography>
                  <Button
                    variant="contained"
                    fullWidth
                    sx={{ mt: 2 }}
                    onClick={() => axios.post('/api/stripe/login-link').then(r => r.data.url && window.open(r.data.url, '_blank')).catch(()=>setError('Failed to open dashboard'))}
                  >
                    Open Dashboard
                  </Button>
                </Box>
              ) : (
                <ProfileConnect />
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}