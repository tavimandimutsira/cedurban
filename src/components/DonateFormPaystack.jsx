import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import { useAuth } from '../utils/auth';
import { Box, TextField, Button, Typography, Alert, CircularProgress } from '@mui/material';

function loadPaystackScript() {
  return new Promise((resolve, reject) => {
    if (window.PaystackPop) return resolve(window.PaystackPop);
    const s = document.createElement('script');
    s.src = 'https://js.paystack.co/v1/inline.js';
    s.onload = () => resolve(window.PaystackPop);
    s.onerror = () => reject(new Error('Paystack script failed'));
    document.body.appendChild(s);
  });
}

export default function DonateFormPaystack({ campaignId, currency, onSuccess }) {
  const { user } = useAuth();
  const [amount, setAmount] = useState('100.00');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const apiBase = process.env.REACT_APP_API_URL || '';
  const publicKey = process.env.REACT_APP_PAYSTACK_PUBLIC_KEY;

  useEffect(() => {
    loadPaystackScript().catch(() => {});
  }, []);

  async function start(e) {
    e.preventDefault();
    setError('');
    if (!user) return setError('Login first');
    if (!publicKey) return setError('Paystack public key missing');

    setLoading(true);
    const amount_cents = Math.round(parseFloat(amount) * 100);
    try {
      const res = await axios.post(`${apiBase}/api/payments/paystack/initialize`, { campaignId, amount_cents, email: user.email });
      const { data, platform_fee = 0, net_amount = 0 } = res.data;
      if (!window.confirm(`Donate ${(amount_cents/100).toFixed(2)} ${currency}\nPlatform fee: ${(platform_fee/100).toFixed(2)}\nNet: ${(net_amount/100).toFixed(2)}\nProceed?`)) {
        setLoading(false);
        return;
      }
      await loadPaystackScript();
      const handler = window.PaystackPop.setup({
        key: publicKey,
        email: user.email,
        amount: amount_cents,
        ref: data.reference,
        metadata: { campaignId },
        onClose: () => {},
        callback: async (response) => {
          try {
            const verify = await axios.get(`${apiBase}/api/payments/paystack/verify?reference=${response.reference}`);
            if (verify.data && verify.data.data && verify.data.data.status === 'success') {
              setError('');
              if (onSuccess) onSuccess();
            } else {
              setError('Payment not successful');
            }
          } catch (err) {
            console.error(err);
            setError('Verification failed');
          }
        }
      });
      handler.openIframe();
    } catch (err) {
      console.error(err);
      setError('Initialize failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <form onSubmit={start}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label={`Amount (${currency})`}
            type="number"
            inputProps={{ step: '0.01', min: '0' }}
            value={amount}
            onChange={e => setAmount(e.target.value)}
            fullWidth
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={loading}
            fullWidth
          >
            {loading ? <CircularProgress size={24} /> : 'Donate with Paystack'}
          </Button>
        </Box>
      </form>
    </Box>
  );
}