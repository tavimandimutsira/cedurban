import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Heart,
  Users,
  Calendar,
  Zap,
  Play,
  ExternalLink,
  Share2,
  MessageCircle,
  X,
  CreditCard,
  ShieldCheck
} from 'lucide-react';
import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Typography,
  InputBase,
  CircularProgress
} from '@mui/material';
import axios from '../api/axios';
import GlassCard from '../components/GlassCard';
import ImageWithFallback from '../components/ImageWithFallback';
import { useNavigate, Link as RouterLink } from 'react-router-dom';

const CATEGORIES = ['All', 'Health', 'Education', 'Disaster', 'Community', 'Animals', 'Environment'];

const MOCK_CAMPAIGNS = [
  {
    id: 1,
    title: 'Clean Water for Northern Communities',
    category: 'Community',
    short_description: 'Help us build sustainable water wells for over 500 families who currently walk 10km daily for water.',
    long_description: 'Access to clean water is a fundamental human right, yet thousands in our northern regions struggle daily. This project aims to install 12 solar-powered water filtration systems across three key districts. Your donation covers equipment, local training, and maintenance for the first 5 years.',
    raised_amount_cents: 850000,
    goal_amount_cents: 1000000,
    currency: 'USD',
    image_url: 'https://images.unsplash.com/photo-1647314188292-3a502d73d783?q=80&w=1080',
    days_left: 12,
    donors: 245,
    updates: 3
  },
  {
    id: 2,
    title: "Medical Relief for Children's Hospital",
    category: 'Health',
    short_description: 'Providing essential medical equipment and life-saving treatments for pediatric cancer patients.',
    long_description: 'Our pediatric oncology ward is reaching capacity. We need to fund new diagnostic machines and subsidized chemotherapy for families who cannot afford the rising costs of specialized care. Every contribution directly impacts a child\'s recovery journey.',
    raised_amount_cents: 1240000,
    goal_amount_cents: 2500000,
    currency: 'USD',
    image_url: 'https://images.unsplash.com/photo-1665213276190-692430492772?q=80&w=1080',
    days_left: 5,
    donors: 1120,
    updates: 8
  },
  {
    id: 3,
    title: 'Eco-Education: Planting Future Forests',
    category: 'Environment',
    short_description: 'Reforestation program combined with environmental education workshops for local schools.',
    long_description: "We're not just planting trees; we're planting knowledge. This campaign supports the planting of 50,000 native saplings and funds 20 environmental workshops for primary schools, teaching the next generation about biodiversity.",
    raised_amount_cents: 420000,
    goal_amount_cents: 500000,
    currency: 'USD',
    image_url: 'https://images.unsplash.com/photo-1671479727825-98c7824503ee?q=80&w=1080',
    days_left: 20,
    donors: 89,
    updates: 1
  },
  {
    id: 4,
    title: 'Global Classroom Initiative',
    category: 'Education',
    short_description: 'Connecting remote schools with digital learning resources and high-speed internet access.',
    long_description: 'Bridging the digital divide starts with education. We are providing 500 laptops and satellite internet connections to schools in high-altitude regions that have previously had no digital access.',
    raised_amount_cents: 1500000,
    goal_amount_cents: 3000000,
    currency: 'USD',
    image_url: 'https://images.unsplash.com/photo-1597719395439-5a38fcbb137e?q=80&w=1080',
    days_left: 15,
    donors: 856,
    updates: 5
  }
];

const RECENT_DONATIONS = [
  { id: 1, name: 'Sarah M.', amount: 50, time: '2 mins ago', msg: 'Keep up the great work!' },
  { id: 2, name: 'Anonymous', amount: 120, time: '15 mins ago', msg: 'So happy to help.' },
  { id: 3, name: 'David K.', amount: 25, time: '45 mins ago', msg: 'For the future.' },
  { id: 4, name: 'The Miller Family', amount: 500, time: '1 hour ago', msg: 'In memory of John.' }
];

const SUCCESS_STORIES = [
  {
    id: 1,
    title: 'The Village That Found Its Voice',
    campaign: 'Community Outreach 2024',
    video_url: 'https://images.unsplash.com/photo-1647314188292-3a502d73d783?q=80',
    impact: '$45k Raised • 2k Lives Changed'
  },
  {
    id: 2,
    title: "Rex's Second Chance",
    campaign: 'Animal Rescue Fund',
    video_url: 'https://images.unsplash.com/photo-1597719395439-5a38fcbb137e?q=80',
    impact: '$12k Raised • New Sanctuary Built'
  }
];

const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1647314188292-3a502d73d783?q=80&w=1080',
  'https://images.unsplash.com/photo-1665213276190-692430492772?q=80&w=1080',
  'https://images.unsplash.com/photo-1671479727825-98c7824503ee?q=80&w=1080',
  'https://images.unsplash.com/photo-1597719395439-5a38fcbb137e?q=80&w=1080'
];

const MotionBox = motion(Box);

const normalizeCampaign = (campaign, idx) => {
  const deadline = campaign.deadline_at ? new Date(campaign.deadline_at) : null;
  const daysLeft = deadline
    ? Math.max(0, Math.ceil((deadline.getTime() - Date.now()) / 86400000))
    : campaign.days_left ?? 30;

  return {
    ...campaign,
    id: campaign.id ?? idx,
    category: campaign.category || campaign.category_name || campaign.category?.name || 'Community',
    short_description:
      campaign.short_description || campaign.shortDescription || 'Support this campaign and help drive real impact.',
    long_description:
      campaign.long_description || campaign.longDescription || campaign.short_description || 'Every contribution helps move this mission forward.',
    image_url:
      campaign.image_url ||
      campaign.imageUrl ||
      campaign.cover_image ||
      campaign.images?.[0]?.url ||
      FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length],
    raised_amount_cents: Number(campaign.raised_amount_cents ?? campaign.raisedAmountCents ?? 0),
    goal_amount_cents: Number(campaign.goal_amount_cents ?? campaign.goalAmountCents ?? 1),
    currency: campaign.currency || 'USD',
    days_left: daysLeft,
    donors: campaign.donors || campaign.donors_count || campaign.backers || 0,
    updates: campaign.updates || campaign.updates_count || 0
  };
};

const ActivityFeed = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % RECENT_DONATIONS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const current = RECENT_DONATIONS[index];

  return (
    <Box sx={{ position: 'fixed', bottom: 32, left: 32, zIndex: 40, display: { xs: 'none', lg: 'block' } }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, x: -20, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 20, scale: 0.9 }}
          style={{
            backdropFilter: 'blur(24px)',
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            border: '1px solid #fce7f3',
            padding: 16,
            borderRadius: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            maxWidth: 320,
            boxShadow: '0 20px 60px rgba(15, 23, 42, 0.2)'
          }}
        >
          <Box sx={{ background: 'linear-gradient(135deg, #ec4899, #fb7185)', p: 1, borderRadius: 12, color: '#fff' }}>
            <Heart size={20} fill="currentColor" />
          </Box>
          <Box>
            <Typography sx={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>
              {current.name} <Box component="span" sx={{ color: '#ec4899', fontWeight: 900 }}>${current.amount}</Box>
            </Typography>
            <Typography sx={{ fontSize: '0.65rem', color: '#6b7280', fontStyle: 'italic', mt: 0.5 }}>
              "{current.msg}"
            </Typography>
            <Typography sx={{ fontSize: '0.55rem', color: '#9ca3af', mt: 1, letterSpacing: '0.2em' }}>
              {current.time.toUpperCase()}
            </Typography>
          </Box>
        </motion.div>
      </AnimatePresence>
    </Box>
  );
};

const CampaignModal = ({ campaign, isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState(50);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setAmount(50);
    }
  }, [isOpen, campaign?.id]);

  if (!campaign) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <Box sx={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.45)', backdropFilter: 'blur(6px)' }}
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: 1100,
              maxHeight: '90vh',
              overflow: 'hidden',
              borderRadius: 40,
              backgroundColor: '#ffffff',
              display: 'flex',
              flexDirection: 'row',
              boxShadow: '0 40px 90px rgba(15, 23, 42, 0.25)'
            }}
          >
            <Box
              component="button"
              onClick={onClose}
              sx={{
                position: 'absolute',
                top: 24,
                right: 24,
                zIndex: 10,
                border: 'none',
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(6px)',
                borderRadius: '999px',
                p: 1,
                cursor: 'pointer'
              }}
            >
              <X size={22} color="#0f172a" />
            </Box>

            <Box sx={{ flex: 1, overflowY: 'auto', p: { xs: 4, md: 6 } }}>
              <Chip label={campaign.category} sx={{ mb: 3, bgcolor: '#fce7f3', color: '#ec4899', fontWeight: 800 }} />
              <Typography sx={{ fontSize: '2rem', fontWeight: 900, mb: 3, color: '#0f172a' }}>{campaign.title}</Typography>

              <Box sx={{ borderRadius: 24, overflow: 'hidden', mb: 4, aspectRatio: '16 / 9' }}>
                <ImageWithFallback src={campaign.image_url} alt={campaign.title} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>

              <Typography sx={{ color: '#6b7280', lineHeight: 1.8, mb: 4 }}>{campaign.long_description}</Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, p: 3, bgcolor: '#f9fafb', borderRadius: 24, mb: 4 }}>
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography sx={{ fontSize: '0.85rem', fontWeight: 800 }}>Campaign Impact</Typography>
                    <Typography sx={{ fontSize: '0.85rem', color: '#ec4899', fontWeight: 800 }}>Verified</Typography>
                  </Box>
                  <Box sx={{ height: 10, width: '100%', bgcolor: '#e5e7eb', borderRadius: 999 }}>
                    <Box sx={{ height: '100%', width: '85%', bgcolor: '#ec4899', borderRadius: 999 }} />
                  </Box>
                </Box>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography sx={{ fontSize: '1.5rem', fontWeight: 900 }}>{campaign.donors}</Typography>
                  <Typography sx={{ fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#9ca3af', fontWeight: 800 }}>Backers</Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button variant="outlined" startIcon={<Share2 size={18} />} sx={{ borderRadius: 16, py: 1.5, px: 3, borderColor: '#e5e7eb', color: '#6b7280', fontWeight: 800 }}>
                  Share Cause
                </Button>
                <Button variant="outlined" startIcon={<MessageCircle size={18} />} sx={{ borderRadius: 16, py: 1.5, px: 3, borderColor: '#e5e7eb', color: '#6b7280', fontWeight: 800 }}>
                  Contact Organizer
                </Button>
              </Box>
            </Box>

            <Box sx={{ width: { xs: '100%', md: 360 }, bgcolor: 'rgba(251, 207, 232, 0.4)', borderLeft: '1px solid #fbcfe8', p: { xs: 4, md: 5 }, display: 'flex', flexDirection: 'column' }}>
              <Typography sx={{ fontWeight: 900, mb: 4, display: 'flex', alignItems: 'center', gap: 1 }}>
                <Heart size={18} color="#ec4899" fill="currentColor" /> Support this cause
              </Typography>

              {step === 1 ? (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <Typography sx={{ fontSize: '0.85rem', fontWeight: 800, color: '#6b7280', mb: 2 }}>Choose an amount</Typography>
                  <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 1.5, mb: 3 }}>
                    {[25, 50, 100, 250].map((amt) => (
                      <Box
                        key={amt}
                        component="button"
                        type="button"
                        onClick={() => setAmount(amt)}
                        sx={{
                          py: 2,
                          borderRadius: 16,
                          fontWeight: 900,
                          fontSize: '1.1rem',
                          border: '2px solid',
                          borderColor: amount === amt ? '#ec4899' : '#ffffff',
                          bgcolor: amount === amt ? '#ec4899' : '#ffffff',
                          color: amount === amt ? '#ffffff' : '#9ca3af',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          boxShadow: amount === amt ? '0 12px 30px rgba(236, 72, 153, 0.25)' : 'none'
                        }}
                      >
                        ${amt}
                      </Box>
                    ))}
                  </Box>

                  <Box sx={{ mb: 4 }}>
                    <Box
                      component="input"
                      type="number"
                      placeholder="Other amount"
                      value={amount}
                      onChange={(event) => setAmount(Number(event.target.value))}
                      sx={{
                        width: '100%',
                        py: 2,
                        px: 3,
                        borderRadius: 16,
                        border: '2px solid #ffffff',
                        bgcolor: '#ffffff',
                        fontWeight: 800,
                        outline: 'none',
                        transition: 'border-color 0.2s ease',
                        '&:focus': { borderColor: '#ec4899' }
                      }}
                    />
                  </Box>

                  <Button
                    fullWidth
                    variant="contained"
                    onClick={() => setStep(2)}
                    sx={{ borderRadius: 16, py: 2, bgcolor: '#0f172a', '&:hover': { bgcolor: '#111827' }, fontWeight: 900, fontSize: '1rem' }}
                  >
                    Continue to Payment
                  </Button>
                </motion.div>
              ) : (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <Box sx={{ bgcolor: '#ffffff', p: 3, borderRadius: 24, border: '2px solid #fbcfe8', mb: 4 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Typography sx={{ fontWeight: 800 }}>Total Donation</Typography>
                      <Typography sx={{ fontWeight: 900, fontSize: '1.5rem', color: '#ec4899' }}>${amount}</Typography>
                    </Box>
                    <Box sx={{ display: 'grid', gap: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, bgcolor: '#f9fafb', borderRadius: 12 }}>
                        <CreditCard size={18} color="#9ca3af" />
                        <Typography sx={{ fontSize: '0.85rem', fontWeight: 700 }}>Card ending in •••• 4242</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, color: '#9ca3af' }}>
                        <ShieldCheck size={16} color="#22c55e" />
                        <Typography sx={{ fontSize: '0.6rem', letterSpacing: '0.25em', fontWeight: 900, textTransform: 'uppercase' }}>
                          Secure 256-bit encryption
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  <Button
                    fullWidth
                    variant="contained"
                    onClick={() => navigate(`/campaign/${campaign.id}`)}
                    sx={{ borderRadius: 16, py: 2, bgcolor: '#ec4899', '&:hover': { bgcolor: '#db2777' }, fontWeight: 900, fontSize: '1rem', boxShadow: '0 18px 36px rgba(236, 72, 153, 0.25)' }}
                  >
                    Complete Donation
                  </Button>
                  <Box
                    component="button"
                    type="button"
                    onClick={() => setStep(1)}
                    sx={{ mt: 3, width: '100%', border: 'none', background: 'transparent', color: '#9ca3af', fontWeight: 800, cursor: 'pointer' }}
                  >
                    Back to amount
                  </Box>
                </motion.div>
              )}

              <Box sx={{ mt: 'auto', pt: 6, textAlign: 'center' }}>
                <Typography sx={{ fontSize: '0.6rem', color: '#9ca3af', letterSpacing: '0.3em', textTransform: 'uppercase', fontWeight: 800 }}>
                  100% of your donation goes directly to the project minus standard bank fees.
                </Typography>
              </Box>
            </Box>
          </motion.div>
        </Box>
      )}
    </AnimatePresence>
  );
};

export default function Home() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [campaigns, setCampaigns] = useState(MOCK_CAMPAIGNS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);

    axios
      .get('/api/campaigns')
      .then((res) => {
        const data = res.data?.data || res.data || [];
        if (!active) return;
        if (Array.isArray(data) && data.length > 0) {
          setCampaigns(data);
        } else {
          setCampaigns(MOCK_CAMPAIGNS);
        }
      })
      .catch(() => {
        if (active) setCampaigns(MOCK_CAMPAIGNS);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const normalized = useMemo(() => campaigns.map(normalizeCampaign), [campaigns]);

  const categories = useMemo(() => {
    const set = new Set(CATEGORIES.slice(1));
    normalized.forEach((campaign) => {
      if (campaign.category) set.add(campaign.category);
    });
    return ['All', ...Array.from(set)];
  }, [normalized]);

  const filtered = useMemo(() => {
    return normalized.filter((campaign) => {
      const matchesQuery = !query || campaign.title.toLowerCase().includes(query.toLowerCase());
      const matchesCat = selectedCategory === 'All' || campaign.category === selectedCategory;
      return matchesQuery && matchesCat;
    });
  }, [normalized, query, selectedCategory]);

  return (
    <Box>
      <ActivityFeed />
      <CampaignModal isOpen={Boolean(selectedCampaign)} campaign={selectedCampaign} onClose={() => setSelectedCampaign(null)} />

      <Box component="section" sx={{ position: 'relative', pt: { xs: 8, md: 10 }, pb: { xs: 12, md: 16 }, overflow: 'hidden' }}>
        <Box sx={{ position: 'absolute', top: -160, right: -160, width: 600, height: 600, bgcolor: 'rgba(251, 207, 232, 0.4)', borderRadius: '50%', filter: 'blur(120px)' }} />
        <Box sx={{ position: 'absolute', bottom: -120, left: -120, width: 400, height: 400, bgcolor: 'rgba(254, 205, 211, 0.3)', borderRadius: '50%', filter: 'blur(100px)' }} />

        <Container maxWidth={false} sx={{ px: { xs: 2, md: 6 } }}>
          <Box sx={{ width: '100%', textAlign: 'center' }}>
            <MotionBox initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 3, py: 1, borderRadius: '999px', bgcolor: '#fce7f3', color: '#ec4899', fontSize: '0.7rem', fontWeight: 900, letterSpacing: '0.2em', textTransform: 'uppercase', mb: 4 }}>
                <Zap size={14} fill="currentColor" /> Direct Impact Marketplace
              </Box>
              <Typography sx={{ fontSize: { xs: '3rem', md: '5.5rem' }, fontWeight: 900, lineHeight: 0.9, letterSpacing: '-0.04em', mb: 4, color: '#0f172a' }}>
                Lend a hand
                <br />
                <Box component="span" sx={{ color: 'transparent', backgroundImage: 'linear-gradient(90deg, #ec4899, #f43f5e, #fb923c)', WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>
                  change a life
                </Box>
              </Typography>
              <Typography sx={{ color: '#6b7280', maxWidth: 640, mx: 'auto', fontWeight: 600, lineHeight: 1.7, mb: 6 }}>
                Connect directly with those in need. 100% transparency. Pure community-driven impact for global causes.
              </Typography>
            </MotionBox>

            <MotionBox initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} sx={{ maxWidth: 700, mx: 'auto' }}>
              <GlassCard sx={{ p: 1, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1 }}>
                <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', gap: 1.5, px: 3 }}>
                  <Search size={22} color="#9ca3af" />
                  <InputBase
                    placeholder="Search by cause, name, location..."
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    sx={{ width: '100%', py: 1.5, fontWeight: 700, color: '#0f172a' }}
                  />
                </Box>
                <Button variant="contained" sx={{ borderRadius: 16, px: 4, py: 1.5, bgcolor: '#ec4899', '&:hover': { bgcolor: '#db2777' }, fontWeight: 900, fontSize: '1rem' }}>
                  Explore
                </Button>
              </GlassCard>
            </MotionBox>
            
          </Box>
        </Container>
      </Box>

      <Box component="section" sx={{ py: { xs: 10, md: 14 } }}>
        <Container maxWidth="xl">
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'flex-end' }, gap: 4, mb: 8 }}>
            <Box sx={{ maxWidth: 540 }}>
              <Typography sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, fontWeight: 900, letterSpacing: '-0.03em', mb: 2 }}>Urgent Causes</Typography>
            </Box>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <Button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    sx={{
                      px: 3,
                      py: 1.2,
                      borderRadius: 20,
                      fontWeight: 900,
                      fontSize: '0.8rem',
                      textTransform: 'none',
                      bgcolor: active ? '#0f172a' : 'rgba(255, 255, 255, 0.6)',
                      color: active ? '#ffffff' : '#6b7280',
                      border: active ? 'none' : '1px solid #f1f5f9',
                      boxShadow: active ? '0 18px 36px rgba(15, 23, 42, 0.2)' : 'none',
                      transform: active ? 'scale(1.04)' : 'scale(1)',
                      transition: 'all 0.2s ease',
                      '&:hover': { bgcolor: active ? '#0f172a' : '#ffffff', color: '#ec4899' }
                    }}
                  >
                    {cat}
                  </Button>
                );
              })}
            </Box>
          </Box>

          {loading && filtered.length === 0 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
              <CircularProgress />
            </Box>
          )}

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 4 }}>
            <AnimatePresence>
              {filtered.map((campaign, idx) => {
                const raised = campaign.raised_amount_cents / 100;
                const goal = campaign.goal_amount_cents / 100;
                const progress = (raised / goal) * 100;

                return (
                  <Box key={campaign.id}>
                    <MotionBox layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.05 }}>
                      <GlassCard
                        onClick={() => setSelectedCampaign(campaign)}
                        sx={{
                          cursor: 'pointer',
                          height: '100%',
                          display: 'flex',
                          flexDirection: 'column',
                          backgroundColor: 'rgba(255, 255, 255, 0.4)',
                          transition: 'all 0.5s ease',
                          '&:hover': { boxShadow: '0 30px 80px rgba(15, 23, 42, 0.15)' },
                          '&:hover .card-image': { transform: 'scale(1.08)' },
                          '&:hover .card-overlay': { opacity: 1 },
                          '&:hover .card-title': { color: '#ec4899' }
                        }}
                      >
                        <Box sx={{ position: 'relative', aspectRatio: '4 / 5', overflow: 'hidden' }}>
                          <ImageWithFallback
                            src={campaign.image_url}
                            alt={campaign.title}
                            className="card-image"
                            sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease' }}
                          />
                          <Box
                            className="card-overlay"
                            sx={{
                              position: 'absolute',
                              inset: 0,
                              background: 'linear-gradient(180deg, rgba(15,23,42,0) 40%, rgba(15,23,42,0.85) 100%)',
                              opacity: 0,
                              transition: 'opacity 0.5s ease',
                              display: 'flex',
                              alignItems: 'flex-end',
                              p: 3
                            }}
                          >
                            <Button fullWidth sx={{ bgcolor: '#ffffff', color: '#0f172a', fontWeight: 900, borderRadius: 16, py: 1.2 }}>
                              Donate Now
                            </Button>
                          </Box>
                          <Box sx={{ position: 'absolute', top: 24, left: 24 }}>
                            <Box sx={{ bgcolor: 'rgba(255,255,255,0.9)', px: 2, py: 0.6, borderRadius: 999, fontSize: '0.6rem', fontWeight: 900, letterSpacing: '0.2em' }}>
                              {campaign.category}
                            </Box>
                          </Box>
                        </Box>

                        <Box sx={{ p: 4, display: 'flex', flexDirection: 'column', flex: 1 }}>
                          <Typography className="card-title" sx={{ fontSize: '1.1rem', fontWeight: 900, mb: 1.5, lineHeight: 1.2, transition: 'color 0.3s ease', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                            {campaign.title}
                          </Typography>
                          <Typography sx={{ fontSize: '0.85rem', color: '#6b7280', fontWeight: 600, mb: 3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                            {campaign.short_description}
                          </Typography>

                          <Box sx={{ mt: 'auto', display: 'grid', gap: 2 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                              <Box>
                                <Typography sx={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a' }}>${raised.toLocaleString()}</Typography>
                                <Typography sx={{ fontSize: '0.6rem', color: '#9ca3af', fontWeight: 800, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                                  Raised of ${goal.toLocaleString()}
                                </Typography>
                              </Box>
                              <Typography sx={{ fontSize: '1rem', fontWeight: 900, color: '#ec4899' }}>{Math.round(progress)}%</Typography>
                            </Box>
                            <Box sx={{ height: 8, width: '100%', bgcolor: 'rgba(229, 231, 235, 0.6)', borderRadius: 999, overflow: 'hidden' }}>
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${Math.min(progress, 100)}%` }}
                                transition={{ duration: 1, ease: 'circOut' }}
                                style={{ height: '100%', background: 'linear-gradient(90deg, #ec4899, #fb7185)' }}
                              />
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', pt: 2, borderTop: '1px solid #f1f5f9' }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: '0.6rem', fontWeight: 900, letterSpacing: '0.2em', color: '#9ca3af', textTransform: 'uppercase' }}>
                                <Users size={14} color="#ec4899" /> {campaign.donors} Donors
                              </Box>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: '0.6rem', fontWeight: 900, letterSpacing: '0.2em', color: '#9ca3af', textTransform: 'uppercase' }}>
                                <Calendar size={14} color="#ec4899" /> {campaign.days_left}d Left
                              </Box>
                            </Box>
                          </Box>
                        </Box>
                      </GlassCard>
                    </MotionBox>
                  </Box>
                );
              })}
            </AnimatePresence>
          </Box>
        </Container>
      </Box>

      <Box component="section" sx={{ py: { xs: 12, md: 16 }, bgcolor: '#0f172a', color: '#ffffff', position: 'relative', overflow: 'hidden' }}>
        <Box sx={{ position: 'absolute', top: 0, left: '25%', width: 600, height: 600, bgcolor: 'rgba(236, 72, 153, 0.1)', borderRadius: '50%', filter: 'blur(150px)' }} />
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography sx={{ fontSize: { xs: '2.4rem', md: '3.5rem' }, fontWeight: 900, letterSpacing: '-0.03em', mb: 2, fontStyle: 'italic' }}>
              Stories of <Box component="span" sx={{ color: '#ec4899' }}>Change</Box>
            </Typography>
            <Typography sx={{ color: '#9ca3af', fontWeight: 600, maxWidth: 560, mx: 'auto' }}>
              See the direct impact of your contributions through the eyes of the people you have helped.
            </Typography>
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 4 }}>
            {SUCCESS_STORIES.map((story) => (
              <MotionBox
                key={story.id}
                whileHover={{ scale: 1.02 }}
                sx={{ position: 'relative', cursor: 'pointer', aspectRatio: '16 / 9', borderRadius: 32, overflow: 'hidden' }}
              >
                <ImageWithFallback
                  src={story.video_url}
                  alt={story.title}
                  sx={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6, transition: 'opacity 0.6s ease' }}
                />
                <Box sx={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', p: { xs: 4, md: 6 } }}>
                  <Typography sx={{ color: '#ec4899', fontWeight: 900, fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase', mb: 1 }}>
                    {story.impact}
                  </Typography>
                  <Typography sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, fontWeight: 900, mb: 0.5 }}>{story.title}</Typography>
                  <Typography sx={{ color: '#9ca3af', fontWeight: 800 }}>{story.campaign}</Typography>
                </Box>
                <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 80, height: 80, bgcolor: '#ffffff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0f172a', boxShadow: '0 30px 60px rgba(15, 23, 42, 0.25)' }}>
                  <Play size={32} fill="currentColor" />
                </Box>
              </MotionBox>
            ))}
          </Box>

          <Box sx={{ mt: 8, display: 'flex', justifyContent: 'center' }}>
            <Button
              endIcon={<ExternalLink size={20} />}
              sx={{ borderRadius: 999, px: 5, py: 2, bgcolor: '#ec4899', color: '#ffffff', fontWeight: 900, fontSize: '1rem', '&:hover': { bgcolor: '#db2777' } }}
            >
              Watch All Stories
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
