import React from 'react';
import { Box } from '@mui/material';

export default function GlassCard({ children, sx = {}, ...rest }) {
  return (
    <Box
      {...rest}
      sx={{
        backdropFilter: 'blur(24px)',
        backgroundColor: 'rgba(255, 255, 255, 0.6)',
        border: '1px solid rgba(255, 255, 255, 0.4)',
        boxShadow: '0 20px 60px rgba(236, 72, 153, 0.08)',
        borderRadius: '32px',
        overflow: 'hidden',
        ...sx
      }}
    >
      {children}
    </Box>
  );
}
