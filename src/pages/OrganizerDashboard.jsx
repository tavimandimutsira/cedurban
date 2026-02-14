import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as ChartTooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { TrendingUp, Users, MessageSquare, Calendar, MoreHorizontal, ArrowUpRight, Heart, Send, Image as ImageIcon, Bell, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { Typography, Button, Avatar, LinearProgress, Chip, Box, IconButton, Grid, Badge } from '@mui/material';

const DATA = [
  { name: 'Mon', donations: 400 },
  { name: 'Tue', donations: 300 },
  { name: 'Wed', donations: 600 },
  { name: 'Thu', donations: 800 },
  { name: 'Fri', donations: 500 },
  { name: 'Sat', donations: 900 },
  { name: 'Sun', donations: 1100 }
];

const RECENT_ACTIVITY = [
  { id: 1, user: 'Alex Chen', action: 'donated', target: '$250', time: '10 mins ago', avatar: 'AC' },
  { id: 2, user: 'Maria G.', action: 'commented', target: 'Great progress!', time: '45 mins ago', avatar: 'MG' },
  { id: 3, user: 'Sam Wilson', action: 'shared', target: 'on Twitter', time: '2 hours ago', avatar: 'SW' }
];

const NOTIFICATIONS = [
  { id: 1, title: 'Goal Milestone Reached!', message: 'Your campaign reached 75% of its goal.', time: 'Just now', icon: CheckCircle2, color: '#22c55e' },
  { id: 2, title: 'New Team Joined', message: '"Tech for Good" started co-funding.', time: '2h ago', icon: Users, color: '#3b82f6' },
  { id: 3, title: 'New Comment', message: 'Urgent question about logistics.', time: '5h ago', icon: AlertCircle, color: '#f59e0b' }
];

const COFUNDING_TEAMS = [
  { name: 'Tech For Good', amount: '$4,500', members: 12 },
  { name: 'Eco Warriors', amount: '$3,200', members: 8 },
  { name: 'The Millers', amount: '$1,800', members: 4 }
];

const MotionBox = motion(Box);

export default function OrganizerDashboard() {
  const [updateText, setUpdateText] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const clearNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <Box sx={{ px: { xs: 2, md: 4 }, pb: 8, bgcolor: 'rgba(253, 242, 248, 0.3)', minHeight: '100vh' }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'center' }, gap: 3, mb: 6 }}>
          <Box>
            <Typography sx={{ fontWeight: 900, fontSize: '2rem', letterSpacing: '-0.03em', color: '#0f172a', mb: 1, fontStyle: 'italic' }}>Organizer Hub</Typography>
            <Typography sx={{ color: '#6b7280', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
              <Calendar size={16} /> Welcome back, Sarah. Here is your impact today.
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Box sx={{ position: 'relative' }}>
              <IconButton
                onClick={() => setShowNotifications((s) => !s)}
                sx={{
                  bgcolor: '#ffffff',
                  border: '1px solid #f1f5f9',
                  borderRadius: 16,
                  p: 1.6,
                  boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)',
                  ...(showNotifications ? { outline: '2px solid rgba(236, 72, 153, 0.8)', outlineOffset: 2 } : {})
                }}
              >
                <Badge badgeContent={notifications.length} color="error" overlap="circular">
                  <Bell size={22} />
                </Badge>
              </IconButton>

              <AnimatePresence>
                {showNotifications && (
                  <MotionBox
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    sx={{
                      position: 'absolute',
                      right: 0,
                      mt: 2,
                      width: 320,
                      bgcolor: '#ffffff',
                      borderRadius: 24,
                      border: '1px solid #f1f5f9',
                      boxShadow: '0 30px 80px rgba(15, 23, 42, 0.25)',
                      zIndex: 70,
                      overflow: 'hidden'
                    }}
                  >
                    <Box sx={{ p: 3, borderBottom: '1px solid #f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: '#0f172a', color: '#ffffff' }}>
                      <Typography sx={{ fontWeight: 900, fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Real-time Alerts</Typography>
                      <Chip label={`${notifications.length} New`} size="small" sx={{ bgcolor: '#ec4899', color: '#ffffff', fontWeight: 900 }} />
                    </Box>

                    <Box sx={{ maxHeight: 384, overflowY: 'auto' }}>
                      {notifications.length > 0 ? (
                        notifications.map((n) => {
                          const NIcon = n.icon;
                          return (
                            <Box
                              key={n.id}
                              sx={{
                                position: 'relative',
                                p: 2,
                                borderBottom: '1px solid #f8fafc',
                                transition: 'background-color 150ms ease',
                                '&:hover': { bgcolor: '#f9fafb' },
                                '&:hover .notif-close': { opacity: 1 }
                              }}
                            >
                              <Box sx={{ display: 'flex', gap: 2 }}>
                                <Box sx={{ mt: 0.5, color: n.color }}>
                                  <NIcon size={18} />
                                </Box>
                                <Box>
                                  <Typography sx={{ fontWeight: 900, fontSize: '0.85rem', color: '#0f172a' }}>{n.title}</Typography>
                                  <Typography sx={{ fontSize: '0.75rem', color: '#6b7280', mt: 0.5 }}>{n.message}</Typography>
                                  <Typography sx={{ fontSize: '0.6rem', color: '#9ca3af', fontWeight: 900, mt: 1, letterSpacing: '0.12em', textTransform: 'uppercase' }}>{n.time}</Typography>
                                </Box>
                              </Box>

                              <IconButton
                                className="notif-close"
                                onClick={() => clearNotification(n.id)}
                                size="small"
                                sx={{
                                  position: 'absolute',
                                  top: 8,
                                  right: 8,
                                  opacity: 0,
                                  transition: 'opacity 150ms ease',
                                  color: '#cbd5e1',
                                  '&:hover': { color: '#0f172a', bgcolor: 'transparent' }
                                }}
                              >
                                <X size={14} />
                              </IconButton>
                            </Box>
                          );
                        })
                      ) : (
                        <Box sx={{ p: 6, textAlign: 'center' }}>
                          <CheckCircle2 size={40} color="#e2e8f0" style={{ margin: '0 auto 12px', display: 'block' }} />
                          <Typography sx={{ color: '#94a3b8', fontWeight: 800 }}>All caught up!</Typography>
                        </Box>
                      )}
                    </Box>
                  </MotionBox>
                )}
              </AnimatePresence>
            </Box>

            <Button variant="outlined" sx={{ borderRadius: 16, borderColor: '#e5e7eb', color: '#6b7280', fontWeight: 800, textTransform: 'none', px: 3, py: 1.4 }}>
              View Public Page
            </Button>
            <Button variant="contained" sx={{ borderRadius: 16, bgcolor: '#0f172a', color: '#ffffff', fontWeight: 800, textTransform: 'none', px: 4, py: 1.4, boxShadow: '0 18px 36px rgba(15, 23, 42, 0.2)' }}>
              Post Update
            </Button>
          </Box>
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={12} lg={8}>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3, mb: 4 }}>
              {[
                { label: 'Total Raised', value: '$12,450', change: '+12%', icon: Heart, color: '#ec4899' },
                { label: 'Donors', value: '245', change: '+5%', icon: Users, color: '#3b82f6' },
                { label: 'Engagement Rate', value: '8.4%', change: '+2.1%', icon: TrendingUp, color: '#22c55e' }
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <MotionBox
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    sx={{ bgcolor: '#ffffff', p: 3.5, borderRadius: 24, border: '1px solid #f1f5f9', boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)' }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                      <Box sx={{ bgcolor: stat.color, color: '#ffffff', p: 1.4, borderRadius: 16 }}>
                        <Icon size={22} />
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#16a34a', fontWeight: 900, fontSize: '0.7rem', bgcolor: '#dcfce7', px: 1, py: 0.5, borderRadius: 8 }}>
                        {stat.change} <ArrowUpRight size={12} />
                      </Box>
                    </Box>
                    <Typography sx={{ color: '#9ca3af', fontSize: '0.65rem', fontWeight: 900, letterSpacing: '0.2em', textTransform: 'uppercase', mb: 1 }}>
                      {stat.label}
                    </Typography>
                    <Typography sx={{ fontWeight: 900, fontSize: '1.6rem', color: '#0f172a' }}>{stat.value}</Typography>
                  </MotionBox>
                );
              })}
            </Box>

            <Box sx={{ bgcolor: '#ffffff', p: 4, borderRadius: 32, border: '1px solid #f1f5f9', boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)', mb: 4 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography sx={{ fontWeight: 900, fontSize: '1.2rem' }}>Donation Velocity</Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Chip label="7 Days" size="small" sx={{ fontWeight: 800, bgcolor: '#fce7f3', color: '#ec4899' }} />
                  <Chip label="30 Days" size="small" variant="outlined" sx={{ fontWeight: 800, borderColor: '#f1f5f9', color: '#9ca3af' }} />
                </Box>
              </Box>
              <Box sx={{ height: 280 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={DATA}>
                    <defs>
                      <linearGradient id="colorDon" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 700, fill: '#9ca3af' }} dy={10} />
                    <YAxis hide />
                    <ChartTooltip
                      contentStyle={{ borderRadius: 16, border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', padding: '12px' }}
                      itemStyle={{ fontWeight: 800, color: '#0f172a' }}
                    />
                    <Area type="monotone" dataKey="donations" stroke="#ec4899" strokeWidth={4} fillOpacity={1} fill="url(#colorDon)" />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
            </Box>

            <Box sx={{ bgcolor: 'rgba(255, 255, 255, 0.8)', p: 4, borderRadius: 32, border: '2px solid #fbcfe8', boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)' }}>
              <Typography sx={{ fontWeight: 900, fontSize: '1.2rem', mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                <MessageSquare size={18} color="#ec4899" /> Post a Community Update
              </Typography>
              <Box
                component="textarea"
                value={updateText}
                onChange={(event) => setUpdateText(event.target.value)}
                placeholder="Share a milestone, photo, or thank you message with your backers..."
                sx={{
                  width: '100%',
                  height: 140,
                  p: 3,
                  borderRadius: 24,
                  bgcolor: 'rgba(255,255,255,0.6)',
                  border: '2px solid #f1f5f9',
                  outline: 'none',
                  fontWeight: 600,
                  resize: 'none',
                  '&:focus': { borderColor: '#ec4899' }
                }}
              />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 3 }}>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <IconButton sx={{ bgcolor: '#f9fafb' }}><ImageIcon size={18} /></IconButton>
                  <IconButton sx={{ bgcolor: '#f9fafb' }}><Users size={18} /></IconButton>
                </Box>
                <Button
                  endIcon={<Send size={16} />}
                  disabled={!updateText}
                  sx={{
                    borderRadius: 16,
                    px: 4,
                    py: 1.2,
                    fontWeight: 900,
                    textTransform: 'none',
                    bgcolor: updateText ? '#ec4899' : '#f3f4f6',
                    color: updateText ? '#ffffff' : '#9ca3af',
                    boxShadow: updateText ? '0 12px 30px rgba(236, 72, 153, 0.25)' : 'none',
                    '&:hover': { bgcolor: updateText ? '#db2777' : '#f3f4f6' }
                  }}
                >
                  Send Update
                </Button>
              </Box>
            </Box>
          </Grid>

          <Grid item xs={12} lg={4}>
            <Box sx={{ display: 'grid', gap: 4 }}>
              <Box sx={{ bgcolor: '#0f172a', color: '#ffffff', p: 4, borderRadius: 32, boxShadow: '0 30px 70px rgba(15, 23, 42, 0.4)', position: 'relative', overflow: 'hidden' }}>
                <Box sx={{ position: 'absolute', top: 0, right: 0, p: 4, opacity: 0.2 }}>
                  <TrendingUp size={80} />
                </Box>
                <Typography sx={{ fontWeight: 900, fontSize: '1.2rem', mb: 3, position: 'relative', zIndex: 1 }}>Campaign Health</Typography>
                <Box sx={{ display: 'grid', gap: 3, position: 'relative', zIndex: 1 }}>
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', fontWeight: 900, letterSpacing: '0.2em', textTransform: 'uppercase', mb: 1, color: '#9ca3af' }}>
                      <span>Goal Progress</span>
                      <span>84%</span>
                    </Box>
                    <LinearProgress variant="determinate" value={84} sx={{ height: 8, borderRadius: 999, bgcolor: 'rgba(255,255,255,0.1)', '& .MuiLinearProgress-bar': { bgcolor: '#ec4899' } }} />
                  </Box>
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', fontWeight: 900, letterSpacing: '0.2em', textTransform: 'uppercase', mb: 1, color: '#9ca3af' }}>
                      <span>Social Shares</span>
                      <span>1.2k</span>
                    </Box>
                    <LinearProgress variant="determinate" value={60} sx={{ height: 8, borderRadius: 999, bgcolor: 'rgba(255,255,255,0.1)', '& .MuiLinearProgress-bar': { bgcolor: '#3b82f6' } }} />
                  </Box>
                </Box>
                <Button fullWidth sx={{ mt: 3, py: 1.5, bgcolor: 'rgba(255,255,255,0.1)', color: '#ffffff', borderRadius: 16, fontWeight: 900, textTransform: 'none', border: '1px solid rgba(255,255,255,0.1)' }}>
                  Optimization Tips
                </Button>
              </Box>

              <Box sx={{ bgcolor: '#ffffff', p: 4, borderRadius: 32, border: '1px solid #f1f5f9', boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)' }}>
                <Typography sx={{ fontWeight: 900, fontSize: '1.2rem', mb: 3 }}>Top Co-Funding Teams</Typography>
                <Box sx={{ display: 'grid', gap: 2 }}>
                  {COFUNDING_TEAMS.map((team) => (
                    <Box key={team.name} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, bgcolor: '#f9fafb', borderRadius: 20 }}>
                      <Box>
                        <Typography sx={{ fontWeight: 900, fontSize: '0.9rem', color: '#0f172a' }}>{team.name}</Typography>
                        <Typography sx={{ fontSize: '0.6rem', color: '#9ca3af', fontWeight: 900, letterSpacing: '0.2em', textTransform: 'uppercase' }}>{team.members} Members</Typography>
                      </Box>
                      <Typography sx={{ fontWeight: 900, color: '#ec4899' }}>{team.amount}</Typography>
                    </Box>
                  ))}
                </Box>
                <Button fullWidth sx={{ mt: 3, color: '#ec4899', fontWeight: 900, textTransform: 'none', '&:hover': { bgcolor: '#fce7f3' }, borderRadius: 12 }}>
                  Manage Teams
                </Button>
              </Box>

              <Box sx={{ bgcolor: '#ffffff', p: 4, borderRadius: 32, border: '1px solid #f1f5f9', boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography sx={{ fontWeight: 900, fontSize: '1.2rem' }}>Recent Activity</Typography>
                  <MoreHorizontal size={20} color="#9ca3af" />
                </Box>
                <Box sx={{ display: 'grid', gap: 3 }}>
                  {RECENT_ACTIVITY.map((activity) => (
                    <Box key={activity.id} sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                      <Avatar sx={{ bgcolor: '#fce7f3', color: '#ec4899', fontWeight: 900 }}>{activity.avatar}</Avatar>
                      <Box>
                        <Typography sx={{ fontSize: '0.9rem' }}>
                          <Box component="span" sx={{ fontWeight: 900, color: '#0f172a' }}>{activity.user}</Box> {activity.action} <Box component="span" sx={{ fontWeight: 900, color: '#ec4899' }}>{activity.target}</Box>
                        </Typography>
                        <Typography sx={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#9ca3af', fontWeight: 900, mt: 0.5 }}>{activity.time}</Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
                <Button fullWidth sx={{ mt: 3, color: '#ec4899', fontWeight: 900, textTransform: 'none', '&:hover': { bgcolor: '#fce7f3' }, borderRadius: 12 }}>
                  View All History
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
