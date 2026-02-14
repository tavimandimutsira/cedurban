import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import { useAuth } from '../utils/auth';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Paper, Box, CircularProgress, Pagination } from '@mui/material';

export default function AdminAudits() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [audits, setAudits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchAudits(page);
    // eslint-disable-next-line
  }, [user, page]);

  async function fetchAudits(p = 1) {
    setLoading(true);
    try {
      const res = await axios.get('/api/admin/audits', { params: { page: p, limit: 50 } });
      setAudits(res.data.data || []);
    } catch (err) {
      console.error('Could not fetch audits', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h2" gutterBottom>
        Audit Logs
      </Typography>
      {loading && <CircularProgress sx={{ mt: 2 }} />}
      {!loading && (
        <>
          <TableContainer component={Paper} sx={{ mb: 3 }}>
            <Table size="small">
              <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                <TableRow>
                  <TableCell><strong>Timestamp</strong></TableCell>
                  <TableCell><strong>Actor</strong></TableCell>
                  <TableCell><strong>Action</strong></TableCell>
                  <TableCell><strong>Target</strong></TableCell>
                  <TableCell><strong>Metadata</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {audits.map(a => (
                  <TableRow key={a.id} hover>
                    <TableCell>{new Date(a.created_at).toLocaleString()}</TableCell>
                    <TableCell>{a.actor_id}</TableCell>
                    <TableCell>{a.action}</TableCell>
                    <TableCell>{a.target_type}:{a.target_id}</TableCell>
                    <TableCell sx={{ maxWidth: 300, overflow: 'auto' }}>
                      <Box component="pre" sx={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', fontSize: '0.75rem' }}>
                        {JSON.stringify(a.meta, null, 1)}
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
            <Pagination
              count={10}
              page={page}
              onChange={(e, value) => setPage(value)}
              color="primary"
            />
          </Box>
        </>
      )}
    </Container>
  );
}