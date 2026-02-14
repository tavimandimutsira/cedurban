import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Heart, Users, ArrowRight, Trophy, Zap, Star, ChevronRight } from 'lucide-react';
import { Box, Button, Chip, Typography } from '@mui/material';

const IMPACT_POINTS = [
  { id: 1, title: 'Nairobi Health Clinic', raised: '$45k', icon: Heart, top: '45%', left: '60%' },
  { id: 2, title: 'Amazon Reforestation', raised: '$120k', icon: Globe, top: '70%', left: '30%' },
  { id: 3, title: 'Chicago Tech Hub', raised: '$28k', icon: Users, top: '35%', left: '20%' },
  { id: 4, title: 'Berlin Refugee Support', raised: '$12k', icon: Heart, top: '30%', left: '50%' },
  { id: 5, title: 'Hanoi Solar Grid', raised: '$67k', icon: Globe, top: '50%', left: '80%' }
];

const WALL_OF_FAME = [
  { id: 1, name: 'Tech For Good', impact: '$420,000', members: 1240, gradient: 'linear-gradient(135deg, #3b82f6, #22d3ee)', avatar: 'TF' },
  { id: 2, name: 'Eco Warriors', impact: '$385,000', members: 890, gradient: 'linear-gradient(135deg, #22c55e, #34d399)', avatar: 'EW' },
  { id: 3, name: 'Global Giving Corp', impact: '$310,000', members: 2100, gradient: 'linear-gradient(135deg, #a855f7, #ec4899)', avatar: 'GG' },
  { id: 4, name: 'Kindness Lab', impact: '$275,000', members: 450, gradient: 'linear-gradient(135deg, #f97316, #fbbf24)', avatar: 'KL' }
];

const MotionBox = motion(Box);

export default function ImpactMap() {
  const [activePoint, setActivePoint] = useState(null);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#0f172a', color: '#ffffff', position: 'relative', overflow: 'hidden' }}>
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          opacity: 0.1,
          pointerEvents: 'none',
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 3, md: 5 }, position: 'relative', zIndex: 1 }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'flex-end' }, gap: 4, mb: 6 }}>
          <Box sx={{ maxWidth: 520 }}>
            <Typography sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, fontWeight: 900, fontStyle: 'italic', letterSpacing: '-0.03em', mb: 2 }}>
              Global <Box component="span" sx={{ color: '#ec4899', textDecoration: 'underline', textDecorationThickness: '4px', textUnderlineOffset: '8px' }}>Impact</Box> Map
            </Typography>
            <Typography sx={{ color: '#9ca3af', fontWeight: 600, fontSize: '1rem' }}>
              Visualizing the flow of kindness across 120+ countries. Every dot is a life changed.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: 'rgba(255,255,255,0.1)', px: 3, py: 1.5, borderRadius: 16, border: '1px solid rgba(255,255,255,0.1)' }}>
              <Box sx={{ width: 10, height: 10, bgcolor: '#ec4899', borderRadius: '50%', animation: 'pulse 1.6s ease-in-out infinite' }} />
              <Typography sx={{ fontWeight: 800, fontSize: '0.85rem' }}>4,502 Active Causes</Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'repeat(12, 1fr)' }, gap: 4, mb: 8 }}>
          {/* Main Map Area */}
          <Box
            sx={{
              gridColumn: { lg: 'span 9' },
              position: 'relative',
              aspectRatio: '16 / 9',
              bgcolor: 'rgba(30, 41, 59, 0.5)',
              borderRadius: 32,
              border: '1px solid rgba(255,255,255,0.05)',
              overflow: 'hidden',
              boxShadow: '0 30px 80px rgba(15, 23, 42, 0.35)'
            }}
          >
            <svg viewBox="0 0 1000 450" style={{ width: '100%', height: '100%', opacity: 0.2 }}>
              <path
                d="M150,150 Q200,50 300,100 T500,150 T700,100 T850,200"
                fill="none"
                stroke="white"
                strokeWidth="0.5"
                strokeDasharray="5,5"
              />
              <rect x="150" y="80" width="120" height="150" rx="40" fill="currentColor" style={{ color: 'rgba(255,255,255,0.2)' }} />
              <rect x="400" y="50" width="180" height="180" rx="60" fill="currentColor" style={{ color: 'rgba(255,255,255,0.2)' }} />
              <rect x="350" y="280" width="140" height="140" rx="70" fill="currentColor" style={{ color: 'rgba(255,255,255,0.2)' }} />
              <rect x="700" y="100" width="200" height="250" rx="80" fill="currentColor" style={{ color: 'rgba(255,255,255,0.2)' }} />
            </svg>

            {IMPACT_POINTS.map((point) => (
              <Box
                key={point.id}
                sx={{ position: 'absolute', top: point.top, left: point.left, transform: 'translate(-50%, -50%)', cursor: 'pointer' }}
                onMouseEnter={() => setActivePoint(point)}
                onMouseLeave={() => setActivePoint(null)}
              >
                <MotionBox
                  animate={{ scale: activePoint?.id === point.id ? 1.4 : 1 }}
                  sx={{ width: 14, height: 14, borderRadius: '50%', bgcolor: activePoint?.id === point.id ? '#ffffff' : '#ec4899', boxShadow: '0 0 20px rgba(236, 72, 153, 0.8)' }}
                />
                <Box sx={{ position: 'absolute', top: '50%', left: '50%', width: 48, height: 48, transform: 'translate(-50%, -50%)', bgcolor: 'rgba(236, 72, 153, 0.2)', borderRadius: '50%', animation: 'ping 1.8s ease-in-out infinite' }} />
              </Box>
            ))}

            <AnimatePresence>
              {activePoint && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.9 }}
                  style={{
                    position: 'absolute',
                    top: `calc(${activePoint.top} - 180px)`,
                    left: activePoint.left,
                    transform: 'translateX(-50%)',
                    pointerEvents: 'none',
                    backgroundColor: 'rgba(255,255,255,0.95)',
                    color: '#0f172a',
                    padding: 24,
                    borderRadius: 24,
                    boxShadow: '0 30px 80px rgba(15, 23, 42, 0.25)',
                    minWidth: 260
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box sx={{ bgcolor: '#ec4899', p: 1, borderRadius: 12, color: '#ffffff' }}>
                      <activePoint.icon size={18} />
                    </Box>
                    <Chip label="Verified" size="small" sx={{ bgcolor: '#dcfce7', color: '#16a34a', fontWeight: 800 }} />
                  </Box>
                  <Typography sx={{ fontWeight: 900, fontSize: '1.1rem', mb: 0.5 }}>{activePoint.title}</Typography>
                  <Typography sx={{ color: '#6b7280', fontWeight: 700, fontSize: '0.8rem', mb: 2 }}>Community Project</Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid #f1f5f9', pt: 2 }}>
                    <Box>
                      <Typography sx={{ fontSize: '0.6rem', color: '#9ca3af', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 800 }}>Raised</Typography>
                      <Typography sx={{ fontWeight: 900, color: '#ec4899', fontSize: '1.1rem' }}>{activePoint.raised}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#9ca3af', fontWeight: 800, fontSize: '0.7rem' }}>
                      View <ArrowRight size={14} />
                    </Box>
                  </Box>
                </motion.div>
              )}
            </AnimatePresence>
          </Box>

          {/* Wall of Fame Sidebar */}
          <Box sx={{ gridColumn: { lg: 'span 3' } }}>
            <Box sx={{ bgcolor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 32, p: 4, backdropFilter: 'blur(10px)', height: '100%' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
                <Trophy size={26} color="#f59e0b" />
                <Typography sx={{ fontWeight: 900, fontSize: '1.4rem' }}>Wall of Fame</Typography>
              </Box>

              <Box sx={{ display: 'grid', gap: 3 }}>
                {WALL_OF_FAME.map((team, idx) => (
                  <MotionBox
                    key={team.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    sx={{
                      cursor: 'pointer',
                      '&:hover .team-name': { color: '#ec4899' },
                      '&:hover .chev': { color: '#ec4899' }
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
                      <Box sx={{ width: 48, height: 48, borderRadius: 16, background: team.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, color: '#ffffff', boxShadow: '0 14px 40px rgba(0,0,0,0.25)' }}>
                        {team.avatar}
                      </Box>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography className="team-name" sx={{ fontWeight: 900, fontSize: '0.9rem', color: '#ffffff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {team.name}
                          </Typography>
                          {idx === 0 && <Star size={14} color="#f59e0b" fill="#f59e0b" />}
                        </Box>
                        <Typography sx={{ fontSize: '0.6rem', color: '#64748b', fontWeight: 900, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                          {team.members} Members
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ pl: 8 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                        <Typography sx={{ fontWeight: 900, fontSize: '1.05rem', color: '#ffffff' }}>{team.impact}</Typography>
                        <ChevronRight className="chev" size={16} color="#334155" />
                      </Box>
                      <Box sx={{ height: 4, width: '100%', bgcolor: 'rgba(255,255,255,0.08)', borderRadius: 999, mt: 1, overflow: 'hidden' }}>
                        <Box sx={{ height: '100%', background: team.gradient, width: idx === 0 ? '100%' : idx === 1 ? '85%' : idx === 2 ? '60%' : '50%' }} />
                      </Box>
                    </Box>
                  </MotionBox>
                ))}
              </Box>

              <Button
                fullWidth
                variant="outlined"
                sx={{
                  mt: 3,
                  borderRadius: 16,
                  borderColor: 'rgba(255,255,255,0.1)',
                  color: '#ffffff',
                  fontWeight: 900,
                  textTransform: 'none',
                  py: 1.6,
                  '&:hover': { borderColor: 'rgba(255,255,255,0.2)', bgcolor: 'rgba(255,255,255,0.06)' }
                }}
              >
                View Full Rankings
              </Button>

              <Box sx={{ mt: 3, p: 3, bgcolor: 'rgba(236, 72, 153, 0.12)', borderRadius: 24, border: '1px solid rgba(236, 72, 153, 0.25)' }}>
                <Typography sx={{ fontSize: '0.7rem', color: '#ec4899', letterSpacing: '0.25em', textTransform: 'uppercase', fontWeight: 900, mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Zap size={14} fill="currentColor" /> Spotlight
                </Typography>
                <Typography sx={{ fontSize: '0.75rem', color: '#cbd5e1', fontWeight: 600, lineHeight: 1.7 }}>
                  "Tech For Good" just matched $50k in donations for the Nairobi clinic!
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(4, 1fr)' }, gap: 4, mt: 8, pb: 8 }}>
          {[
            { label: 'Countries Reached', value: '128', sub: 'Global Coverage' },
            { label: 'Lives Impacted', value: '2.4M', sub: 'Direct Assistance' },
            { label: 'Total Transferred', value: '$84M', sub: 'Net of Fees' },
            { label: 'Verified NGOs', value: '4,200', sub: 'Trusted Partners' }
          ].map((stat) => (
            <Box key={stat.label} sx={{ borderLeft: { md: '1px solid rgba(255,255,255,0.1)' }, pl: { md: 3 } }}>
              <Typography sx={{ fontSize: '2rem', fontWeight: 900 }}>{stat.value}</Typography>
              <Typography sx={{ fontSize: '0.75rem', fontWeight: 900, color: '#ec4899', letterSpacing: '0.2em', textTransform: 'uppercase', mb: 0.5 }}>{stat.label}</Typography>
              <Typography sx={{ fontSize: '0.75rem', color: '#94a3b8' }}>{stat.sub}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
