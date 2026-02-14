import React, { useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Download, FileText, Flame, Heart, Plus, RefreshCw, Settings, ShieldCheck, Star, Sword, Target, Timer, Trophy, Users, Zap } from 'lucide-react';
import { Avatar, Box, Button, Chip, Grid, LinearProgress, Switch, Tab, Tabs, Typography } from '@mui/material';
import ImageWithFallback from '../components/ImageWithFallback';
import axios from '../api/axios';
import { useAuth } from '../utils/auth';

const BADGES = [
  { id: 1, title: 'Day One Donor', icon: Zap, color: '#3b82f6', bg: '#eff6ff', desc: 'Joined during launch week' },
  { id: 2, title: 'Spread the Love', icon: Heart, color: '#ec4899', bg: '#fce7f3', desc: 'Shared 10+ campaigns' },
  { id: 3, title: 'Guardian Angel', icon: ShieldCheck, color: '#22c55e', bg: '#dcfce7', desc: 'Supported 5+ health causes' },
  { id: 4, title: 'Global Citizen', icon: Trophy, color: '#f59e0b', bg: '#fef3c7', desc: 'Donated across 3 continents' }
];

const RECURRING_DONATIONS = [
  { id: 1, campaign: 'Clean Water for Northern Communities', amount: '$50', frequency: 'Monthly', next: 'Mar 15, 2026', active: true },
  { id: 2, campaign: 'Eco-Education: Planting Future Forests', amount: '$25', frequency: 'Weekly', next: 'Feb 11, 2026', active: true }
];

const MY_TEAMS = [
  { id: 1, name: 'Tech For Good', members: 12, rank: 3, totalRaised: '$4,500', image: 'https://images.unsplash.com/photo-1522071823991-b1ae5e6a3048?q=80&w=100' },
  { id: 2, name: 'Reus Family', members: 4, rank: 45, totalRaised: '$1,200', image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=100' }
];

const TEAM_CHALLENGES = [
  {
    id: 1,
    title: 'The Clean Water Sprint',
    status: 'Active',
    endsIn: '2 days',
    prize: 'Gold Achievement Badge',
    leaderboard: [
      { name: 'Tech For Good', score: '$12,400', trend: 'up' },
      { name: 'Eco Warriors', score: '$11,200', trend: 'down' },
      { name: 'Innovate Labs', score: '$9,800', trend: 'up' }
    ]
  },
  {
    id: 2,
    title: 'Education For All Drive',
    status: 'Upcoming',
    startsIn: '5 days',
    prize: 'Featured on Homepage',
    leaderboard: []
  }
];

const CERTIFICATES = [
  { id: 1, year: '2025', total: '$1,240', type: 'Annual Tax Report', date: 'Jan 05, 2026' },
  { id: 2, year: '2024', total: '$850', type: 'Annual Tax Report', date: 'Jan 12, 2025' },
  { id: 3, type: 'Project Impact: Clean Water', title: 'Honorary Sponsor', date: 'Dec 20, 2025' }
];

const MotionBox = motion(Box);

export default function GamificationProfile() {
  const [subs, setSubs] = useState(RECURRING_DONATIONS);
  const [activeTab, setActiveTab] = useState(0);
  const [profileData, setProfileData] = useState(null);
  const [rewards, setRewards] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(false);
  const auth = useAuth();

  useEffect(() => {
    let mounted = true;
    async function fetchData() {
      setLoading(true);
      try {
        const [pRes, rRes, cRes] = await Promise.all([
          axios.get('/api/profile/me').catch(() => ({ data: null })),
          axios.get('/api/rewards').catch(() => ({ data: [] })),
          axios.get('/api/rewards/challenges').catch(() => ({ data: [] }))
        ]);
        if (!mounted) return;
        setProfileData(pRes.data ? pRes.data.data : null);
        setRewards(rRes.data ? rRes.data.data : []);
        setChallenges(cRes.data ? cRes.data.data : []);
      } catch (err) {
        console.error('Failed to fetch gamification data', err);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    fetchData();
    return () => { mounted = false; };
  }, [auth]);

  const leaders = useMemo(
    () => [
      { name: 'Sarah J.', score: '2,450', trend: '+12%' },
      { name: 'Marco R.', score: '1,240', trend: '+5%', active: true },
      { name: 'David K.', score: '980', trend: '-2%' },
      { name: 'Elena P.', score: '850', trend: '+20%' }
    ],
    []
  );

  const toggleSub = (id) => {
    setSubs((prev) => prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s)));
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'rgba(253, 242, 248, 0.4)' }}>
      <Box sx={{ maxWidth: 1280, mx: 'auto', px: { xs: 3, md: 5 }, pb: 12 }}>
        {/* Header */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'stretch', lg: 'flex-start' },
            gap: 4,
            mb: 6
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', gap: 4, flex: 1 }}>
            <Box sx={{ position: 'relative' }}>
              <Avatar
                src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200"
                sx={{ width: 160, height: 160, border: '8px solid #ffffff', boxShadow: '0 30px 60px rgba(15, 23, 42, 0.2)' }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 8,
                  right: 8,
                  bgcolor: '#ec4899',
                  color: '#ffffff',
                  p: 1.5,
                  borderRadius: 16,
                  boxShadow: '0 12px 30px rgba(236, 72, 153, 0.35)'
                }}
              >
                <Star size={20} fill="currentColor" />
              </Box>
            </Box>

            <Box sx={{ textAlign: { xs: 'center', md: 'left' }, flex: 1 }}>
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: { xs: 'center', md: 'flex-start' },
                  gap: 2,
                  mb: 3
                }}
              >
                <Typography sx={{ fontWeight: 900, fontSize: '2.1rem', letterSpacing: '-0.03em', fontStyle: 'italic', color: '#0f172a' }}>
                  Marco Reus
                </Typography>
                <Chip label="Level 24 Supporter" sx={{ bgcolor: '#0f172a', color: '#ffffff', fontWeight: 900, px: 2, height: 40 }} />
              </Box>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: { xs: 'center', md: 'flex-start' }, gap: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Flame size={24} color="#f97316" />
                  <Box>
                    <Typography sx={{ fontWeight: 900, fontSize: '1.25rem' }}>12 Weeks</Typography>
                    <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 900, color: '#9ca3af' }}>
                      Giving Streak
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Users size={24} color="#ec4899" />
                  <Box>
                    <Typography sx={{ fontWeight: 900, fontSize: '1.25rem' }}>1,240</Typography>
                    <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 900, color: '#9ca3af' }}>
                      Impact Score
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Award size={24} color="#3b82f6" />
                  <Box>
                    <Typography sx={{ fontWeight: 900, fontSize: '1.25rem' }}>18</Typography>
                    <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 900, color: '#9ca3af' }}>
                      Badges Earned
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: { xs: 'stretch', sm: 'flex-end' } }}>
            <Button
              variant="outlined"
              startIcon={<Settings size={18} />}
              sx={{
                borderRadius: 16,
                borderColor: '#e5e7eb',
                color: '#64748b',
                fontWeight: 900,
                textTransform: 'none',
                px: 3,
                py: 1.6,
                '&:hover': { borderColor: '#cbd5e1', bgcolor: '#ffffff' }
              }}
            >
              Edit Profile
            </Button>
            <Button
              variant="contained"
              startIcon={<Download size={18} />}
              sx={{
                borderRadius: 16,
                bgcolor: '#0f172a',
                color: '#ffffff',
                fontWeight: 900,
                textTransform: 'none',
                px: 3,
                py: 1.6,
                boxShadow: '0 18px 36px rgba(15, 23, 42, 0.2)',
                '&:hover': { bgcolor: '#111827' }
              }}
            >
              Export All Data
            </Button>
          </Box>
        </Box>

        <Box sx={{ mb: 5 }}>
          <Tabs
            value={activeTab}
            onChange={(e, v) => setActiveTab(v)}
            sx={{
              '& .MuiTabs-indicator': { bgcolor: '#ec4899', height: 4, borderRadius: 2 },
              '& .MuiTab-root': { fontWeight: 900, fontSize: '0.9rem', textTransform: 'none', minWidth: 160, color: '#9ca3af' },
              '& .MuiTab-root.Mui-selected': { color: '#0f172a' }
            }}
          >
            <Tab label="Impact Overview" />
            <Tab label="Team Challenges" />
            <Tab label="Tax & CSR Reports" />
            <Tab label="Giving Tools" />
          </Tabs>
        </Box>

        {activeTab === 0 && (
          <Grid container spacing={6}>
            <Grid item xs={12} md={8}>
              {/* Achievements */}
              <Box sx={{ mb: 8 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 4 }}>
                  <Typography sx={{ fontWeight: 900, fontSize: '1.8rem', letterSpacing: '-0.02em' }}>Your Achievements</Typography>
                  <Button sx={{ color: '#ec4899', fontWeight: 900, textTransform: 'none', '&:hover': { bgcolor: '#fce7f3' }, borderRadius: 12, px: 2, py: 1 }}>
                    View All
                  </Button>
                </Box>
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, gap: 3 }}>
                  {(profileData?.badges || BADGES.map(b => b.title)).slice(0, 4).map((b, i) => {
                    const isObj = typeof b === 'object';
                    const title = isObj ? b.title : b;
                    const Icon = BADGES[i]?.icon || Heart;
                    const bg = BADGES[i]?.bg || '#f3f4f6';
                    const color = BADGES[i]?.color || '#0f172a';
                    return (
                      <MotionBox
                        key={`badge-${i}`}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        sx={{
                          bgcolor: '#ffffff',
                          p: 4,
                          borderRadius: 16,
                          border: '1px solid #f1f5f9',
                          boxShadow: '0 6px 18px rgba(15, 23, 42, 0.04)',
                        }}
                      >
                        <Box sx={{ width: 56, height: 56, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 3, bgcolor: bg, color: color }}>
                          <Icon size={28} />
                        </Box>
                        <Typography sx={{ fontWeight: 900, fontSize: '1.05rem', mb: 1, color: '#0f172a' }}>{title}</Typography>
                      </MotionBox>
                    );
                  })}
                </Box>
              </Box>

              {/* Recurring */}
              <Box sx={{ mb: 8 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'flex-end' }, gap: 2, mb: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <RefreshCw size={28} color="#ec4899" />
                    <Typography sx={{ fontWeight: 900, fontSize: '1.8rem', letterSpacing: '-0.02em' }}>Recurring Impact</Typography>
                  </Box>
                  <Button
                    variant="contained"
                    sx={{
                      borderRadius: 16,
                      bgcolor: '#ec4899',
                      color: '#ffffff',
                      fontWeight: 900,
                      textTransform: 'none',
                      px: 3,
                      py: 1.4,
                      boxShadow: '0 18px 36px rgba(236, 72, 153, 0.25)',
                      '&:hover': { bgcolor: '#db2777' }
                    }}
                  >
                    Manage Payment
                  </Button>
                </Box>

                <Box sx={{ bgcolor: '#ffffff', borderRadius: 32, border: '1px solid #f1f5f9', boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)', overflow: 'hidden' }}>
                  {subs.map((sub, idx) => (
                    <Box
                      key={sub.id}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 3,
                        p: 4,
                        borderTop: idx === 0 ? 'none' : '1px solid #f8fafc',
                        transition: 'background-color 150ms ease',
                        '&:hover': { bgcolor: '#f9fafb' }
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, minWidth: 0 }}>
                        <Box sx={{ bgcolor: '#fce7f3', p: 2, borderRadius: 16, color: '#ec4899', flexShrink: 0 }}>
                          <Heart size={22} fill={sub.active ? 'currentColor' : 'none'} />
                        </Box>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography sx={{ fontWeight: 900, color: '#0f172a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {sub.campaign}
                          </Typography>
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, mt: 0.5 }}>
                            <Typography sx={{ fontSize: '0.85rem', fontWeight: 900, color: '#ec4899' }}>
                              {sub.amount} / {sub.frequency}
                            </Typography>
                            <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, color: '#9ca3af' }}>Next: {sub.next}</Typography>
                          </Box>
                        </Box>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexShrink: 0 }}>
                        <Typography
                          sx={{
                            display: { xs: 'none', sm: 'block' },
                            fontSize: '0.6rem',
                            letterSpacing: '0.2em',
                            textTransform: 'uppercase',
                            fontWeight: 900,
                            color: sub.active ? '#22c55e' : '#cbd5e1'
                          }}
                        >
                          {sub.active ? 'Active' : 'Paused'}
                        </Typography>
                        <Switch
                          checked={sub.active}
                          onChange={() => toggleSub(sub.id)}
                          sx={{
                            '& .MuiSwitch-switchBase.Mui-checked': { color: '#ec4899' },
                            '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { bgcolor: '#ec4899' }
                          }}
                        />
                      </Box>
                    </Box>
                  ))}
                  <Box sx={{ p: 3, bgcolor: 'rgba(248, 250, 252, 0.7)', display: 'flex', justifyContent: 'center' }}>
                    <Button
                      variant="text"
                      startIcon={<Plus size={16} />}
                      sx={{ color: '#94a3b8', fontWeight: 900, textTransform: 'none', '&:hover': { bgcolor: 'transparent', color: '#ec4899' } }}
                    >
                      Add new recurring donation
                    </Button>
                  </Box>
                </Box>
              </Box>

              {/* Teams */}
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Users size={28} color="#ec4899" />
                    <Typography sx={{ fontWeight: 900, fontSize: '1.8rem', letterSpacing: '-0.02em' }}>My Giving Teams</Typography>
                  </Box>
                  <Button sx={{ color: '#ec4899', fontWeight: 900, textTransform: 'none', '&:hover': { bgcolor: '#fce7f3' }, borderRadius: 12, px: 2, py: 1 }}>
                    Create Team
                  </Button>
                </Box>
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, gap: 3 }}>
                  {MY_TEAMS.map((team) => (
                    <Box
                      key={team.id}
                      sx={{
                        bgcolor: '#ffffff',
                        p: 4,
                        borderRadius: 32,
                        border: '1px solid #f1f5f9',
                        boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)',
                        position: 'relative',
                        overflow: 'hidden'
                      }}
                    >
                      <Box sx={{ position: 'absolute', top: 0, right: 0, p: 4, opacity: 0.06 }}>
                        <Users size={80} />
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                        <Avatar src={team.image} sx={{ width: 64, height: 64, borderRadius: 4 }} />
                        <Box sx={{ minWidth: 0 }}>
                          <Typography sx={{ fontWeight: 900, fontSize: '1.2rem', color: '#0f172a' }}>{team.name}</Typography>
                          <Typography sx={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 900, color: '#9ca3af' }}>
                            {team.members} Members
                          </Typography>
                        </Box>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                        <Box>
                          <Typography sx={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 900, color: '#9ca3af', mb: 0.5 }}>
                            Rank
                          </Typography>
                          <Typography sx={{ fontWeight: 900, fontSize: '1.6rem', color: '#0f172a' }}>#{team.rank}</Typography>
                        </Box>
                        <Box sx={{ textAlign: 'right' }}>
                          <Typography sx={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 900, color: '#9ca3af', mb: 0.5 }}>
                            Impact
                          </Typography>
                          <Typography sx={{ fontWeight: 900, fontSize: '1.6rem', color: '#ec4899' }}>{team.totalRaised}</Typography>
                        </Box>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Grid>

            {/* Sidebar */}
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'grid', gap: 4, position: { md: 'sticky' }, top: { md: 96 } }}>
                <Box sx={{ bgcolor: '#0f172a', color: '#ffffff', p: 4, borderRadius: 36, boxShadow: '0 30px 70px rgba(15, 23, 42, 0.4)', position: 'relative', overflow: 'hidden' }}>
                  <Box sx={{ position: 'absolute', top: 0, right: 0, p: 4, opacity: 0.2 }}>
                    <Trophy size={80} />
                  </Box>
                  <Typography sx={{ fontWeight: 900, fontSize: '1.6rem', mb: 4, position: 'relative', zIndex: 1 }}>Global Leaders</Typography>
                  <Box sx={{ display: 'grid', gap: 3, position: 'relative', zIndex: 1 }}>
                    {leaders.map((u, idx) => (
                      <Box
                        key={u.name}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 2,
                          p: u.active ? 2 : 0,
                          borderRadius: 16,
                          bgcolor: u.active ? 'rgba(255,255,255,0.1)' : 'transparent',
                          border: u.active ? '1px solid rgba(255,255,255,0.2)' : '1px solid transparent'
                        }}
                      >
                        <Typography sx={{ fontWeight: 900, color: '#6b7280', width: 20 }}>{idx + 1}</Typography>
                        <Avatar sx={{ bgcolor: '#1f2937', fontWeight: 900 }}>{u.name[0]}</Avatar>
                        <Box sx={{ flex: 1 }}>
                          <Typography sx={{ fontWeight: 900, color: u.active ? '#f9a8d4' : '#ffffff' }}>{u.name}</Typography>
                          <Typography sx={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#6b7280', fontWeight: 900 }}>
                            {u.score} pts
                          </Typography>
                        </Box>
                        <Typography sx={{ fontSize: '0.75rem', fontWeight: 900, color: u.trend.startsWith('-') ? '#fb7185' : '#22c55e' }}>{u.trend}</Typography>
                      </Box>
                    ))}
                  </Box>
                  <Button
                    fullWidth
                    sx={{
                      mt: 4,
                      py: 2,
                      bgcolor: '#ec4899',
                      color: '#ffffff',
                      borderRadius: 16,
                      fontWeight: 900,
                      textTransform: 'none',
                      '&:hover': { bgcolor: '#db2777' },
                      boxShadow: '0 18px 36px rgba(236, 72, 153, 0.3)'
                    }}
                  >
                    Join Challenges
                  </Button>
                </Box>

                <Box sx={{ p: 4, borderRadius: 36, color: '#ffffff', background: 'linear-gradient(135deg, #ec4899, #fb7185)', boxShadow: '0 18px 36px rgba(236, 72, 153, 0.25)' }}>
                  <Typography sx={{ fontWeight: 900, fontSize: '1.25rem', mb: 2 }}>Milestone Tracker</Typography>
                  <Box sx={{ bgcolor: 'rgba(255,255,255,0.2)', p: 3, borderRadius: 20, backdropFilter: 'blur(10px)' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                      <Typography sx={{ fontSize: '0.9rem', fontWeight: 800 }}>Guardian Angel</Typography>
                      <Typography sx={{ fontSize: '0.75rem', fontWeight: 900 }}>85%</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={85} sx={{ height: 6, borderRadius: 999, bgcolor: 'rgba(255,255,255,0.25)', '& .MuiLinearProgress-bar': { bgcolor: '#ffffff' } }} />
                    <Typography sx={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 900, mt: 2, opacity: 0.85 }}>
                      Support 2 more health causes
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
          </Grid>
        )}
        {activeTab === 1 && (
          <Grid container spacing={6}>
            <Grid item xs={12} lg={8}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Sword size={28} color="#ec4899" />
                <Typography sx={{ fontWeight: 900, fontSize: { xs: '2rem', md: '2.5rem' }, letterSpacing: '-0.03em', color: '#0f172a' }}>Active Challenges</Typography>
              </Box>

              <Box sx={{ display: 'grid', gap: 4 }}>
                {TEAM_CHALLENGES.map((challenge) => (
                  <MotionBox
                    key={challenge.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    sx={{ bgcolor: '#ffffff', borderRadius: 36, border: '1px solid #f1f5f9', boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)', overflow: 'hidden' }}
                  >
                    <Box sx={{ p: { xs: 4, md: 5 } }}>
                      <Box
                        sx={{
                          display: 'flex',
                          flexDirection: { xs: 'column', md: 'row' },
                          justifyContent: 'space-between',
                          alignItems: { xs: 'flex-start', md: 'center' },
                          gap: 3,
                          mb: 4
                        }}
                      >
                        <Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                            <Chip
                              label={challenge.status}
                              size="small"
                              sx={{
                                fontWeight: 900,
                                fontSize: '0.6rem',
                                letterSpacing: '0.2em',
                                textTransform: 'uppercase',
                                ...(challenge.status === 'Active'
                                  ? { bgcolor: '#dcfce7', color: '#16a34a' }
                                  : { bgcolor: '#f3f4f6', color: '#9ca3af' })
                              }}
                            />
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#9ca3af', fontWeight: 700, fontSize: '0.85rem' }}>
                              <Timer size={14} />
                              {challenge.status === 'Active' ? `Ends in ${challenge.endsIn}` : `Starts in ${challenge.startsIn}`}
                            </Box>
                          </Box>
                          <Typography sx={{ fontWeight: 900, fontSize: { xs: '1.6rem', md: '2rem' }, mb: 1, color: '#0f172a' }}>{challenge.title}</Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#6b7280', fontWeight: 600 }}>
                            <Trophy size={16} color="#f59e0b" />
                            <Typography sx={{ fontWeight: 600 }}>Reward: {challenge.prize}</Typography>
                          </Box>
                        </Box>

                        <Button
                          variant="contained"
                          sx={{
                            borderRadius: 16,
                            bgcolor: '#ec4899',
                            color: '#ffffff',
                            fontWeight: 900,
                            textTransform: 'none',
                            px: 4,
                            py: 1.6,
                            boxShadow: '0 18px 36px rgba(236, 72, 153, 0.25)',
                            '&:hover': { bgcolor: '#db2777' }
                          }}
                        >
                          Join Challenge
                        </Button>
                      </Box>

                      {challenge.leaderboard.length > 0 && (
                        <Box sx={{ bgcolor: 'rgba(248, 250, 252, 0.7)', borderRadius: 24, p: 4, border: '1px solid #f1f5f9' }}>
                          <Typography
                            sx={{
                              fontWeight: 900,
                              fontSize: '0.75rem',
                              letterSpacing: '0.2em',
                              textTransform: 'uppercase',
                              color: '#9ca3af',
                              mb: 3,
                              display: 'flex',
                              alignItems: 'center',
                              gap: 1
                            }}
                          >
                            <Target size={16} /> Live Leaderboard
                          </Typography>
                          <Box sx={{ display: 'grid', gap: 2.5 }}>
                            {challenge.leaderboard.map((team, idx) => (
                              <Box key={`${challenge.id}-${team.name}`} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                  <Box
                                    sx={{
                                      width: 32,
                                      height: 32,
                                      borderRadius: '50%',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      fontWeight: 900,
                                      fontSize: '0.75rem',
                                      ...(idx === 0 ? { bgcolor: '#fef3c7', color: '#d97706' } : { bgcolor: '#f3f4f6', color: '#9ca3af' })
                                    }}
                                  >
                                    {idx + 1}
                                  </Box>
                                  <Typography sx={{ fontWeight: 900, color: '#0f172a' }}>{team.name}</Typography>
                                </Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                                  <Typography sx={{ fontWeight: 900, color: '#0f172a' }}>{team.score}</Typography>
                                  <Typography sx={{ fontSize: '0.75rem', fontWeight: 900, color: team.trend === 'up' ? '#22c55e' : '#fb7185' }}>
                                    {team.trend === 'up' ? '+14%' : '-2%'}
                                  </Typography>
                                </Box>
                              </Box>
                            ))}
                          </Box>
                        </Box>
                      )}
                    </Box>
                  </MotionBox>
                ))}
              </Box>
            </Grid>

            <Grid item xs={12} lg={4}>
              <Box sx={{ bgcolor: '#0f172a', color: '#ffffff', p: 4, borderRadius: 36, boxShadow: '0 30px 70px rgba(15, 23, 42, 0.4)', position: 'relative', overflow: 'hidden' }}>
                <Box sx={{ position: 'absolute', top: 0, right: 0, p: 4, opacity: 0.2 }}>
                  <Target size={80} />
                </Box>
                <Typography sx={{ fontWeight: 900, fontSize: '1.6rem', mb: 3, position: 'relative', zIndex: 1 }}>Why Join?</Typography>
                <Box sx={{ display: 'grid', gap: 3, position: 'relative', zIndex: 1 }}>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Box sx={{ bgcolor: 'rgba(255,255,255,0.1)', p: 1.5, borderRadius: 2, height: 'fit-content' }}>
                      <Users size={20} color="#ec4899" />
                    </Box>
                    <Box>
                      <Typography sx={{ fontWeight: 900, fontSize: '0.95rem', mb: 0.5 }}>Team Synergy</Typography>
                      <Typography sx={{ fontSize: '0.8rem', color: '#9ca3af', fontWeight: 600, lineHeight: 1.6 }}>
                        Boost morale by giving together as a corporate group.
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Box sx={{ bgcolor: 'rgba(255,255,255,0.1)', p: 1.5, borderRadius: 2, height: 'fit-content' }}>
                      <Award size={20} color="#3b82f6" />
                    </Box>
                    <Box>
                      <Typography sx={{ fontWeight: 900, fontSize: '0.95rem', mb: 0.5 }}>CSR Points</Typography>
                      <Typography sx={{ fontSize: '0.8rem', color: '#9ca3af', fontWeight: 600, lineHeight: 1.6 }}>
                        Earn verified points for your company&apos;s social impact report.
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                <Button
                  fullWidth
                  sx={{
                    mt: 4,
                    py: 2,
                    bgcolor: '#ffffff',
                    color: '#0f172a',
                    borderRadius: 16,
                    fontWeight: 900,
                    textTransform: 'none',
                    boxShadow: '0 18px 36px rgba(255, 255, 255, 0.12)',
                    '&:hover': { bgcolor: '#f8fafc' }
                  }}
                >
                  Invite Your Team
                </Button>
              </Box>
            </Grid>
          </Grid>
        )}
        {activeTab === 2 && (
          <Box sx={{ display: 'grid', gap: 6 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <FileText size={28} color="#ec4899" />
              <Typography sx={{ fontWeight: 900, fontSize: { xs: '2rem', md: '2.5rem' }, letterSpacing: '-0.03em', color: '#0f172a' }}>Tax & Impact Reports</Typography>
            </Box>

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 4 }}>
              {CERTIFICATES.map((cert) => (
                <MotionBox
                  key={cert.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  sx={{
                    bgcolor: '#ffffff',
                    p: 5,
                    borderRadius: 36,
                    border: '1px solid #f1f5f9',
                    boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%'
                  }}
                >
                  <Box sx={{ bgcolor: '#fce7f3', color: '#ec4899', p: 3, borderRadius: 24, width: 'fit-content', mb: 4 }}>
                    <Download size={30} />
                  </Box>

                  <Box sx={{ flex: 1 }}>
                    <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#9ca3af', fontWeight: 900, mb: 1 }}>
                      {cert.type}
                    </Typography>
                    <Typography sx={{ fontWeight: 900, fontSize: '1.4rem', mb: 0.5, color: '#0f172a' }}>{cert.year || cert.title}</Typography>
                    <Typography sx={{ color: '#6b7280', fontWeight: 700, fontStyle: 'italic', mb: 3 }}>Issued on {cert.date}</Typography>

                    {cert.total && (
                      <Box sx={{ bgcolor: '#f9fafb', borderRadius: 16, p: 2, mb: 4 }}>
                        <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#9ca3af', fontWeight: 900, mb: 0.5 }}>
                          Total Impact
                        </Typography>
                        <Typography sx={{ fontWeight: 900, fontSize: '1.6rem', color: '#0f172a' }}>{cert.total}</Typography>
                      </Box>
                    )}
                  </Box>

                  <Button
                    fullWidth
                    variant="outlined"
                    sx={{
                      borderRadius: 16,
                      borderColor: '#e5e7eb',
                      color: '#64748b',
                      fontWeight: 900,
                      textTransform: 'none',
                      py: 1.6,
                      '&:hover': { bgcolor: '#0f172a', borderColor: '#0f172a', color: '#ffffff' }
                    }}
                  >
                    Download PDF
                  </Button>
                </MotionBox>
              ))}

              <Box sx={{ bgcolor: '#f9fafb', border: '2px dashed #e5e7eb', borderRadius: 36, p: 5, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', opacity: 0.7 }}>
                <FileText size={40} color="#cbd5e1" />
                <Typography sx={{ fontWeight: 800, color: '#94a3b8', mt: 2 }}>Custom Impact Report</Typography>
                <Typography sx={{ fontSize: '0.75rem', color: '#94a3b8', mt: 0.5, maxWidth: 240 }}>
                  Generate a custom report for a specific date range or project.
                </Typography>
                <Button sx={{ mt: 3, color: '#ec4899', fontWeight: 900, textTransform: 'none', '&:hover': { bgcolor: 'transparent', color: '#db2777' } }}>
                  Generate Now
                </Button>
              </Box>
            </Box>

            <Box
              sx={{
                bgcolor: '#ffffff',
                p: { xs: 5, md: 6 },
                borderRadius: 48,
                border: '1px solid #f1f5f9',
                boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)',
                display: 'flex',
                flexDirection: { xs: 'column', lg: 'row' },
                alignItems: 'center',
                gap: 6
              }}
            >
              <Box sx={{ flex: 1 }}>
                <Typography sx={{ fontWeight: 900, fontSize: { xs: '1.8rem', md: '2.2rem' }, letterSpacing: '-0.03em', fontStyle: 'italic', mb: 2, color: '#0f172a' }}>
                  Automated <Box component="span" sx={{ color: '#ec4899' }}>CSR Reporting</Box>
                </Typography>
                <Typography sx={{ color: '#6b7280', fontWeight: 600, fontSize: '1.05rem', lineHeight: 1.8, mb: 4 }}>
                  Are you managing a corporate team? Link your HR software to automatically track and report employee donations for your annual Social Responsibility reports.
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                  <Button
                    variant="contained"
                    sx={{
                      borderRadius: 16,
                      bgcolor: '#0f172a',
                      color: '#ffffff',
                      fontWeight: 900,
                      textTransform: 'none',
                      px: 4,
                      py: 1.6,
                      '&:hover': { bgcolor: '#111827' },
                      boxShadow: '0 18px 36px rgba(15, 23, 42, 0.2)'
                    }}
                  >
                    Learn More
                  </Button>
                  <Button
                    variant="outlined"
                    sx={{
                      borderRadius: 16,
                      borderColor: '#e5e7eb',
                      color: '#64748b',
                      fontWeight: 900,
                      textTransform: 'none',
                      px: 4,
                      py: 1.6,
                      '&:hover': { borderColor: '#cbd5e1', bgcolor: '#ffffff' }
                    }}
                  >
                    View Sample Report
                  </Button>
                </Box>
              </Box>

              <Box sx={{ width: { xs: '100%', lg: 360 }, aspectRatio: '1 / 1', bgcolor: '#fce7f3', borderRadius: 36, overflow: 'hidden' }}>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400"
                  alt="CSR reporting"
                  sx={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55, mixBlendMode: 'multiply' }}
                />
              </Box>
            </Box>
          </Box>
        )}
        {activeTab === 3 && (
          <Box sx={{ py: 10, textAlign: 'center' }}>
            <Settings size={64} color="#e2e8f0" style={{ display: 'block', margin: '0 auto 16px' }} />
            <Typography sx={{ fontWeight: 900, fontSize: '1.9rem', mb: 1, color: '#0f172a' }}>Coming Soon</Typography>
            <Typography sx={{ color: '#94a3b8', fontWeight: 600, maxWidth: 420, mx: 'auto' }}>
              We're building advanced giving tools like donation matching and legacy planning.
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}
