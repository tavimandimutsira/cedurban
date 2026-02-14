import React, { useState } from 'react';
import axios from '../api/axios';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { Box, TextField, Button, Typography, Alert, CircularProgress, Card, CardContent, Divider } from '@mui/material';

const PUBLISHABLE_KEY = process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || '';
const stripePromise = PUBLISHABLE_KEY ? loadStripe(PUBLISHABLE_KEY) : null;

function Inner({ campaignId, currency, onSuccess }) {
  const stripe = useStripe();
  const elements = useElements();
  const [amount, setAmount] = useState('100.00');
  const [loading, setLoading] = useState(false);
  const [lastInfo, setLastInfo] = useState(null);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (!stripe || !elements) return;
    setLoading(true);
    try {
      const amount_cents = Math.round(parseFloat(amount) * 100);
      const res = await axios.post('/api/payments/stripe/create-payment-intent', { campaignId, amount_cents, currency });
      const { clientSecret, application_fee_amount = 0, net_amount = null } = res.data;
      const displayAmount = (amount_cents / 100).toFixed(2);
      const displayFee = (application_fee_amount / 100).toFixed(2);
      const displayNet = net_amount !== null ? (net_amount / 100).toFixed(2) : ((amount_cents - application_fee_amount) / 100).toFixed(2);
      if (!window.confirm(`Donate ${displayAmount} ${currency}\nPlatform fee: ${displayFee}\nNet to creator: ${displayNet}\nProceed?`)) {
        setLoading(false);
        return;
      }
      const result = await stripe.confirmCardPayment(clientSecret, { payment_method: { card: elements.getElement(CardElement) } });
      if (result.error) setError(result.error.message);
      else if (result.paymentIntent && result.paymentIntent.status === 'succeeded') {
        setLastInfo({ amount_cents, application_fee_amount, net_amount: net_amount !== null ? net_amount : (amount_cents - application_fee_amount) });
        setError('');
        if (onSuccess) onSuccess();
      }
    } catch (err) {
      console.error(err);
      setError('Payment error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <form onSubmit={submit}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label={`Amount (${currency})`}
            type="number"
            inputProps={{ step: '0.01', min: '0' }}
            value={amount}
            onChange={e => setAmount(e.target.value)}
            fullWidth
          />
          <Card variant="outlined">
            <CardContent>
              <CardElement
                options={{
                  style: {
                    base: {
                      fontSize: '16px',
                      color: '#424242',
                    },
                  },
                }}
              />
            </CardContent>
          </Card>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={!stripe || loading}
            fullWidth
          >
            {loading ? <CircularProgress size={24} /> : 'Donate with Stripe'}
          </Button>
        </Box>
      </form>

      {lastInfo && (
        <Card sx={{ mt: 2 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>Payment Details</Typography>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2">Amount:</Typography>
              <Typography variant="body2" fontWeight="bold">{(lastInfo.amount_cents / 100).toFixed(2)} {currency}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2">Platform fee:</Typography>
              <Typography variant="body2" fontWeight="bold">{(lastInfo.application_fee_amount / 100).toFixed(2)} {currency}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2">Net to creator:</Typography>
              <Typography variant="body2" fontWeight="bold" color="success.main">{(lastInfo.net_amount / 100).toFixed(2)} {currency}</Typography>
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}

export default function DonateFormStripe(props) {
  if (!PUBLISHABLE_KEY) {
    return (
      <Box>
        <Alert severity="warning">Stripe is not configured. Set <strong>REACT_APP_STRIPE_PUBLISHABLE_KEY</strong> in your environment to enable Stripe payments.</Alert>
      </Box>
    );
  }

  return (
    <Elements stripe={stripePromise}>
      <Inner {...props} />
    </Elements>
  );
}