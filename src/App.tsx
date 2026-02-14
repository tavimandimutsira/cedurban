import React from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { CssBaseline, ThemeProvider, createTheme, GlobalStyles, Box } from '@mui/material';
import Home from './pages/Home';
import ImpactMap from './pages/ImpactMap';
import GamificationProfile from './pages/GamificationProfile';
import OrganizerDashboard from './pages/OrganizerDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import CampaignPage from './pages/Campaign';
import CreateCampaign from './pages/CreateCampaign';
import Login from './pages/Login';
import Profile from './pages/Profile';
import AdminApprovals from './pages/AdminApprovals';
import AdminUsers from './pages/AdminUsers';
import AdminOrgsApprove from './pages/AdminOrgsApprove';
import AdminTransfers from './pages/AdminTransfers';
import AdminAudits from './pages/AdminAudits';
import { AuthProvider } from './utils/auth';
import GiveHandNav from './components/GiveHandNav';
import GiveHandFooter from './components/GiveHandFooter';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#ec4899', contrastText: '#ffffff' },
    secondary: { main: '#fb7185' },
    background: { default: '#fdf2f8', paper: '#ffffff' },
    text: { primary: '#0f172a', secondary: '#64748b' },
    error: { main: '#d4183d' },
    success: { main: '#22c55e' },
    divider: 'rgba(15, 23, 42, 0.08)'
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", "Space Grotesk", "Segoe UI", sans-serif',
    h1: { fontWeight: 900, letterSpacing: '-0.04em' },
    h2: { fontWeight: 900, letterSpacing: '-0.03em' },
    h3: { fontWeight: 800 },
    h4: { fontWeight: 800 },
    h5: { fontWeight: 700 },
    body1: { fontWeight: 500 },
    button: { textTransform: 'none', fontWeight: 800 }
  },
  shape: { borderRadius:2 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 2, textTransform: 'none' }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 2
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 2
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 800 }
      }
    }
  }
});

function GiveHandLayout() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'rgba(253, 242, 248, 0.7)', color: '#0f172a' }}>
      <GiveHandNav />
      <Box component="main" sx={{ pt: { xs: 10, md: 12 } }}>
        <Outlet />
      </Box>
      <GiveHandFooter />
    </Box>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles
        styles={(theme) => ({
          '*': { boxSizing: 'border-box' },
          body: { backgroundColor: theme.palette.background.default },
          '::selection': { backgroundColor: 'rgba(251, 207, 232, 0.8)' }
        })}
      />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<GiveHandLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/map" element={<ImpactMap />} />
              <Route path="/rewards" element={<ProtectedRoute><GamificationProfile /></ProtectedRoute>} />
              <Route path="/dashboard" element={<ProtectedRoute><OrganizerDashboard /></ProtectedRoute>} />
              <Route path="/campaign/:id" element={<CampaignPage />} />
              <Route path="/create" element={<CreateCampaign />} />
              <Route path="/login" element={<Login />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/admin/approvals" element={<AdminApprovals />} />
              <Route path="/admin/users" element={<AdminUsers />} />
              <Route path="/admin/orgs" element={<AdminOrgsApprove />} />
              <Route path="/admin/transfers" element={<AdminTransfers />} />
              <Route path="/admin/audits" element={<AdminAudits />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
