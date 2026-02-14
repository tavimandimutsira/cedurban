import React, { useEffect, useState, useCallback } from 'react';
import axios from '../api/axios';
import { useParams } from 'react-router-dom';
import { Container, Box, Typography, CircularProgress, Grid, Paper, LinearProgress, Divider } from '@mui/material';
import DonateFormStripe from '../components/DonateFormStripe';
import DonateFormPaystack from '../components/DonateFormPaystack';

export default function Campaign() {
  const { id } = useParams();
  const [campaign, setCampaign] = useState(null);

  const fetch = useCallback(async () => {
    const res = await axios.get(`/api/campaigns/${id}`);
    setCampaign(res.data.data);
  }, [id]);

  useEffect(() => { fetch(); }, [fetch]);

  if (!campaign) return <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}><CircularProgress /></Box>;

  const raised = campaign.raised_amount_cents / 100;
  const goal = campaign.goal_amount_cents / 100;
  const progress = (raised / goal) * 100;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Typography variant="h4" component="h2" gutterBottom>
            {campaign.title}
          </Typography>
          <Typography variant="body1" color="textSecondary" paragraph>
            {campaign.short_description}
          </Typography>
          <Typography variant="subtitle1" gutterBottom>
            By: <strong>{campaign.creator?.name}</strong>
          </Typography>

          <Paper sx={{ p: 3, mb: 3 }}>
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">Fundraising Progress</Typography>
                <Typography variant="body2" fontWeight="bold">
                  {raised.toFixed(2)} / {goal.toFixed(2)} {campaign.currency}
                </Typography>
              </Box>
              <LinearProgress variant="determinate" value={Math.min(progress, 100)} sx={{ height: 10 }} />
              <Typography variant="caption" sx={{ mt: 1, display: 'block' }}>
                {progress.toFixed(1)}% funded
              </Typography>
            </Box>
          </Paper>

          {campaign.images?.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Gallery
              </Typography>
              <Grid container spacing={2}>
                {campaign.images.map(img => (
                  <Grid item xs={12} sm={6} key={img.id}>
                    <Box
                      component="img"
                      src={img.url}
                      alt=""
                      sx={{ width: '100%', height: 250, objectFit: 'cover', borderRadius: 1 }}
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Donate with Stripe
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <DonateFormStripe campaignId={campaign.id} currency={campaign.currency} onSuccess={fetch} />
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Donate with Paystack
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <DonateFormPaystack campaignId={campaign.id} currency={campaign.currency} onSuccess={fetch} />
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}