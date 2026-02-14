import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import { Heart, Twitter, Facebook, Instagram, ArrowRight } from 'lucide-react';

const footerColumns = [
  {
    title: 'Platform',
    links: ['How it works', 'Trust & Safety', 'Pricing', 'Support']
  },
  {
    title: 'Resources',
    links: ['Blog', 'Brand Kits', 'Press', 'FAQ']
  }
];

export default function GiveHandFooter() {
  return (
    <Box component="footer" sx={{ py: { xs: 10, md: 14 }, px: { xs: 3, md: 5 }, bgcolor: '#ffffff' }}>
      <Container maxWidth="xl">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'repeat(12, 1fr)' }, gap: { xs: 6, lg: 10 } }}>
          <Box sx={{ gridColumn: { lg: 'span 5' } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
              <Box sx={{ backgroundColor: '#ec4899', p: 1.5, borderRadius: '16px', color: '#fff' }}>
                <Heart size={28} fill="currentColor" />
              </Box>
              <Typography sx={{ fontWeight: 900, fontSize: '2rem', letterSpacing: '-0.03em' }}>GiveAHand</Typography>
            </Box>
            <Typography sx={{ fontWeight: 700, fontSize: '1.125rem', color: '#64748b', lineHeight: 1.7, mb: 5 }}>
              Empowering individuals to support global causes with 100% transparency and zero friction. The future of giving is here.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              {[Twitter, Facebook, Instagram].map((Icon, idx) => (
                <Box
                  key={idx}
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    border: '2px solid #f1f5f9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#94a3b8',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    '&:hover': { borderColor: '#ec4899', color: '#ec4899' }
                  }}
                >
                  <Icon size={24} />
                </Box>
              ))}
            </Box>
          </Box>

          <Box sx={{ gridColumn: { lg: 'span 7' }, display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 5 }}>
            {footerColumns.map((col) => (
              <Box key={col.title}>
                <Typography sx={{ fontWeight: 900, fontSize: '0.7rem', letterSpacing: '0.25em', color: '#94a3b8', mb: 4 }}>
                  {col.title.toUpperCase()}
                </Typography>
                <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 2 }}>
                  {col.links.map((link) => (
                    <Box
                      key={link}
                      component="li"
                      sx={{ fontWeight: 700, color: '#64748b', cursor: 'pointer', transition: 'color 0.3s ease', '&:hover': { color: '#ec4899' } }}
                    >
                      {link}
                    </Box>
                  ))}
                </Box>
              </Box>
            ))}

            <Box sx={{ gridColumn: { xs: 'span 2', md: 'span 1' } }}>
              <Typography sx={{ fontWeight: 900, fontSize: '0.7rem', letterSpacing: '0.25em', color: '#94a3b8', mb: 4 }}>
                STAY IMPACTFUL
              </Typography>
              <Box sx={{ position: 'relative' }}>
                <Box
                  component="input"
                  type="email"
                  placeholder="Your email"
                  sx={{
                    width: '100%',
                    border: 'none',
                    borderBottom: '2px solid #f1f5f9',
                    backgroundColor: 'transparent',
                    pb: 1.5,
                    pr: 4,
                    fontWeight: 700,
                    outline: 'none',
                    '&:focus': { borderBottomColor: '#ec4899' }
                  }}
                />
                <Box sx={{ position: 'absolute', right: 0, top: 0, color: '#ec4899' }}>
                  <ArrowRight size={20} />
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>

        <Box sx={{ pt: 8, mt: 8, borderTop: '1px solid #f1f5f9', display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3, justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'center' } }}>
          <Typography sx={{ fontWeight: 900, fontSize: '0.7rem', letterSpacing: '0.25em', color: '#94a3b8' }}>
            � 2026 GiveAHand Inc. All Rights Reserved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 6, fontSize: '0.65rem', fontWeight: 900, letterSpacing: '0.25em', color: '#94a3b8', textTransform: 'uppercase' }}>
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <Box key={item} sx={{ cursor: 'pointer', transition: 'color 0.3s ease', '&:hover': { color: '#0f172a' } }}>
                {item}
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
