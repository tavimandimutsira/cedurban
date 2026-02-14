import React from 'react';
import { Box, Container, Button, Typography } from '@mui/material';
import { Heart } from 'lucide-react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import GlassCard from './GlassCard';

const navItems = [
  { label: 'Discover', path: '/' },
  { label: 'Impact Map', path: '/map' },
  { label: 'Rewards', path: '/rewards' },
  { label: 'Organizer Hub', path: '/dashboard' },
  { label: 'Login', path: '/login' }
];

export default function GiveHandNav() {
  const location = useLocation();
  const isActive = (path) => (path === '/' ? location.pathname === '/' : location.pathname.startsWith(path));

  return (
    <Box component="nav" sx={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 60, px: { xs: 2, md: 4 }, py: 3, pointerEvents: 'none' }}>
      <Container maxWidth="xl" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pointerEvents: 'auto' }}>
        <GlassCard
          component={RouterLink}
          to="/"
          sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 3, py: 1.5, textDecoration: 'none', cursor: 'pointer' }}
        >
          <Box sx={{ background: 'linear-gradient(135deg, #ec4899, #fb7185)', p: 1, borderRadius: '12px', color: '#fff', boxShadow: '0 12px 30px rgba(236, 72, 153, 0.35)' }}>
            <Heart size={20} fill="currentColor" />
          </Box>
          <Typography sx={{ fontWeight: 900, fontSize: 20, letterSpacing: '-0.02em', color: '#0f172a' }}>GiveAHand</Typography>
        </GlassCard>

        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1.5 }}>
          <GlassCard sx={{ display: 'flex', alignItems: 'center', gap: 2, px: 3, py: 1 }}>
            {navItems.map((item) => (
              <Button
                key={item.path}
                component={RouterLink}
                to={item.path}
                sx={{
                  color: isActive(item.path) ? '#ec4899' : '#6b7280',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  textTransform: 'none',
                  '&:hover': { color: '#ec4899', backgroundColor: 'transparent' }
                }}
              >
                {item.label}
              </Button>
            ))}
          </GlassCard>
          <Button
            component={RouterLink}
            to="/create"
            variant="contained"
            sx={{
              borderRadius: '24px',
              px: 4,
              py: 1.5,
              fontWeight: 800,
              backgroundColor: '#0f172a',
              '&:hover': { backgroundColor: '#111827' },
              boxShadow: '0 18px 36px rgba(15, 23, 42, 0.2)',
              height: 52
            }}
          >
            Start Campaign
          </Button>
        
        </Box>
      </Container>
    </Box>
  );
}
