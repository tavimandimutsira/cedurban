import React, { useState } from 'react';
import axios from '../api/axios';
import { useAuth } from '../utils/auth';
import { useNavigate } from 'react-router-dom';
import { Container, Box, TextField, Button, Typography, Card, CardContent, Alert } from '@mui/material';

export default function Login() {
  const { save } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email:'', password:'', name:'' });
  const [register, setRegister] = useState(false);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    setError('');
    try {
      if (register) {
        const res = await axios.post('/api/auth/register', { name: form.name, email: form.email, password: form.password });
        save(res.data.token, res.data.user);
      } else {
        const res = await axios.post('/api/auth/login', { email: form.email, password: form.password });
        save(res.data.token, res.data.user);
      }
      navigate('/');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Auth failed');
    }
  }

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, mb: 4 }}>
        <Card>
          <CardContent>
            <Typography variant="h5" component="h2" gutterBottom sx={{ mb: 3 }}>
              {register ? 'Register' : 'Login'}
            </Typography>
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            <form onSubmit={submit}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {register && (
                  <TextField
                    label="Name"
                    fullWidth
                    value={form.name}
                    onChange={e => setForm({...form, name: e.target.value})}
                    required
                  />
                )}
                <TextField
                  label="Email"
                  type="email"
                  fullWidth
                  value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})}
                  required
                />
                <TextField
                  label="Password"
                  type="password"
                  fullWidth
                  value={form.password}
                  onChange={e => setForm({...form, password: e.target.value})}
                  required
                />
                <Button type="submit" variant="contained" fullWidth size="large">
                  {register ? 'Register' : 'Login'}
                </Button>
              </Box>
            </form>
            <Box sx={{ mt: 2, textAlign: 'center' }}>
              <Button onClick={() => { setRegister(!register); setError(''); }} variant="text">
                {register ? 'Have account? Login' : 'New? Register'}
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}