import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import { useAuth } from '../utils/auth';
import { useNavigate } from 'react-router-dom';
import { Container, Box, TextField, Button, Typography, Card, CardContent, FormControlLabel, Checkbox, Select, MenuItem, FormControl, InputLabel, Alert } from '@mui/material';
import ImageUpload from '../components/ImageUpload';

export default function CreateCampaign() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title:'', short_description:'', long_description:'', goal_amount:'1000' });
  const [created, setCreated] = useState(null);
  const [orgs, setOrgs] = useState([]);
  const [isOrganization, setIsOrganization] = useState(false);
  const [selectedOrg, setSelectedOrg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('/api/organizations/list').then(res => setOrgs(res.data.data || [])).catch(() => {});
  }, []);

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (!user) return setError('Login first');
    const payload = {
      title: form.title,
      short_description: form.short_description,
      long_description: form.long_description,
      goal_amount_cents: Math.round(parseFloat(form.goal_amount) * 100),
      currency: 'NGN',
      is_organization: isOrganization,
      organization_id: isOrganization ? selectedOrg : null
    };
    try {
      const res = await axios.post('/api/campaigns', payload);
      setCreated(res.data.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create campaign');
    }
  }

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      {!created ? (
        <Card>
          <CardContent>
            <Typography variant="h5" component="h2" gutterBottom>
              Create Campaign
            </Typography>
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            <form onSubmit={submit}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  label="Title"
                  fullWidth
                  value={form.title}
                  onChange={e => setForm({...form, title: e.target.value})}
                  required
                />
                <TextField
                  label="Short Description"
                  fullWidth
                  multiline
                  rows={2}
                  value={form.short_description}
                  onChange={e => setForm({...form, short_description: e.target.value})}
                />
                <TextField
                  label="Long Description"
                  fullWidth
                  multiline
                  rows={4}
                  value={form.long_description}
                  onChange={e => setForm({...form, long_description: e.target.value})}
                />
                <TextField
                  label="Goal Amount (NGN)"
                  type="number"
                  fullWidth
                  value={form.goal_amount}
                  onChange={e => setForm({...form, goal_amount: e.target.value})}
                  required
                  inputProps={{ step: '100' }}
                />

                <FormControlLabel
                  control={
                    <Checkbox
                      checked={isOrganization}
                      onChange={e => setIsOrganization(e.target.checked)}
                    />
                  }
                  label="Campaign for organization"
                />

                {isOrganization && (
                  <FormControl fullWidth>
                    <InputLabel>Select Organization</InputLabel>
                    <Select
                      value={selectedOrg}
                      onChange={e => setSelectedOrg(e.target.value)}
                      label="Select Organization"
                    >
                      <MenuItem value="">-- Select --</MenuItem>
                      {orgs.map(o => (
                        <MenuItem key={o.id} value={o.id}>{o.name} ({o.type})</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}

                <Button type="submit" variant="contained" fullWidth size="large">
                  Create Campaign
                </Button>
              </Box>
            </form>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent>
            <Typography variant="h5" component="h2" gutterBottom>
              Campaign Created Successfully
            </Typography>
            <Typography variant="body1" gutterBottom>
              {created.title}
            </Typography>
            <Box sx={{ my: 3 }}>
              <ImageUpload campaignId={created.id} onUploaded={() => {}} />
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                variant="contained"
                fullWidth
                onClick={() => navigate(`/campaign/${created.id}`)}
              >
                View Campaign
              </Button>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => navigate('/')}
              >
                Back to Home
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}
    </Container>
  );
}