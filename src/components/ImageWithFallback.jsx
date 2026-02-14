import React, { useEffect, useState } from 'react';
import { Box } from '@mui/material';

const DEFAULT_FALLBACK = 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1080';

export default function ImageWithFallback({ src, alt = '', fallback = DEFAULT_FALLBACK, sx, ...rest }) {
  const [currentSrc, setCurrentSrc] = useState(src || fallback);

  useEffect(() => {
    setCurrentSrc(src || fallback);
  }, [src, fallback]);

  return (
    <Box
      component="img"
      src={currentSrc || fallback}
      alt={alt}
      onError={() => setCurrentSrc(fallback)}
      sx={sx}
      {...rest}
    />
  );
}
