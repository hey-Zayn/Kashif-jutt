'use client'
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import AccountCircle from '@mui/icons-material/AccountCircle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Drawer from '@mui/material/Drawer';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import DashboardIcon from '@mui/icons-material/Dashboard';
import LogoutIcon from '@mui/icons-material/Logout';
import SettingsIcon from '@mui/icons-material/Settings';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import Tooltip from '@mui/material/Tooltip';
import Avatar from '@mui/material/Avatar';
import Badge from '@mui/material/Badge';
import NotificationsIcon from '@mui/icons-material/Notifications';
import LanguageIcon from '@mui/icons-material/Language';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import PhoneIcon from '@mui/icons-material/Phone';
import MailIcon from '@mui/icons-material/Mail';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';
import Paper from '@mui/material/Paper';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';

// Language options (copied from LogedoutNavbar.jsx)
const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' },
];

// Use the same NAV_LINKS as in LogedoutNavbar.jsx for consistency
const NAV_LINKS = [
  { name: 'Home', href: '#' },
  { name: 'About', href: '#' },
  { name: 'Services', href: '#' },
  { name: 'Contact', href: '#' },
];

// Dummy authentication check (replace with your real auth logic)
function useAuth() {
  // In a real app, replace this with your authentication logic
  // For demo, always return true (user is logged in)
  return { isLoggedIn: true, user: { name: 'John Doe', email: 'john@example.com' } };
}

// Top bar for contact, support, and language (copied/adapted from LogedoutNavbar.jsx)
function TopNavBar({ language, setLanguage }) {
  const [langAnchor, setLangAnchor] = useState(null);

  const handleLangMenu = (event) => setLangAnchor(event.currentTarget);
  const handleLangClose = () => setLangAnchor(null);
  const handleLangSelect = (code) => {
    setLanguage(code);
    handleLangClose();
  };

  return (
    <Box sx={{ width: '100%', bgcolor: '#37393D', color: 'grey.300', fontSize: 14 }}>
      <Box
        sx={{
          maxWidth: '1200px',
          mx: 'auto',
          px: 2,
          py: 1,
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: { xs: 1, md: 0 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <PhoneIcon sx={{ fontSize: 18, mr: 0.5 }} />
            <Typography variant="body2" component="span">
              +1 (555) 123-4567
            </Typography>
          </Box>
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>|</Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <MailIcon sx={{ fontSize: 18, mr: 0.5 }} />
            <Typography variant="body2" component="span">
              info@company.com
            </Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Link href="#" passHref legacyBehavior>
            <Button
              component="a"
              startIcon={<SupportAgentIcon sx={{ color: 'white', opacity: 0.7 }} />}
              sx={{
                color: 'white',
                opacity: 0.7,
                textTransform: 'none',
                '&:hover': { opacity: 1, color: 'white' },
                fontWeight: 400,
                fontSize: 14,
                px: 1,
              }}
            >
              Support
            </Button>
          </Link>
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>|</Box>
          <Button
            startIcon={<LanguageIcon />}
            endIcon={<ExpandMoreIcon />}
            onClick={handleLangMenu}
            sx={{
              color: 'white',
              textTransform: 'none',
              fontWeight: 400,
              fontSize: 14,
              px: 1,
              '&:hover': { color: 'white' },
            }}
          >
            {LANGUAGES.find((l) => l.code === language)?.label || 'English'}
          </Button>
          <Menu
            anchorEl={langAnchor}
            open={Boolean(langAnchor)}
            onClose={handleLangClose}
            MenuListProps={{ dense: true }}
          >
            {LANGUAGES.map((lang) => (
              <MenuItem
                key={lang.code}
                selected={lang.code === language}
                onClick={() => handleLangSelect(lang.code)}
              >
                {lang.label}
              </MenuItem>
            ))}
          </Menu>
        </Box>
      </Box>
    </Box>
  );
}

// SearchBar component
function SearchBar({ sx, ...props }) {
  const [search, setSearch] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    // You can handle the search logic here (e.g., redirect, filter, etc.)
    // For now, just log the search value
    // eslint-disable-next-line no-console
    console.log('Search:', search);
  };
  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: 'flex',
        alignItems: 'center',
        borderRadius: 2,
        boxShadow: 0,
        bgcolor: 'grey.100',
        px: 1,
        py: 0.2,
        minWidth: { xs: 120, sm: 180, md: 220 },
        maxWidth: 320,
        ...sx,
      }}
      elevation={0}
      {...props}
    >
      <InputBase
        sx={{
          ml: 1,
          flex: 1,
          fontSize: 15,
        }}
        placeholder="Search…"
        inputProps={{ 'aria-label': 'search' }}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <IconButton type="submit" sx={{ p: '6px', color: 'grey.600' }} aria-label="search">
        <SearchIcon />
      </IconButton>
    </Paper>
  );
}

// MainNavBar: language selector removed from main navbar (both desktop and mobile)
// SearchBar added to main navbar (desktop and mobile)
function MainNavBar({ isSticky, onLogout, showNotification }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userAnchor, setUserAnchor] = useState(null);
  const [activeLink, setActiveLink] = useState(NAV_LINKS[0].name);
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('lg'));
  const [notifications] = useState(2);

  // User dropdown
  const handleUserMenu = (event) => setUserAnchor(event.currentTarget);
  const handleUserClose = () => setUserAnchor(null);

  // Mobile drawer
  const handleDrawerOpen = () => setMobileOpen(true);
  const handleDrawerClose = () => setMobileOpen(false);

  // Sticky style
  const navSx = {
    width: '100%',
    bgcolor: 'white',
    boxShadow: 2,
    transition: 'all 0.3s',
    position: isSticky ? 'fixed' : 'relative',
    top: isSticky ? 0 : 'auto',
    left: 0,
    zIndex: isSticky ? 1201 : 1100,
    animation: isSticky ? 'fadeInNavbar 0.4s cubic-bezier(0.4,0,0.2,1)' : undefined,
  };

  // Logo
  const Logo = (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: 2,
          background: 'linear-gradient(90deg, #D26723 0%, #EA7328 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 2,
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </Box>
      <Typography variant="h6" sx={{ fontWeight: 700, color: 'grey.900', letterSpacing: 1 }}>
        Company
      </Typography>
    </Box>
  );

  // Desktop nav links
  const DesktopNavLinks = (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
      {NAV_LINKS.map((link) => (
        <Link href={link.href} passHref legacyBehavior key={link.name}>
          <Button
            component="a"
            onClick={() => setActiveLink(link.name)}
            sx={{
              color: activeLink === link.name ? '#EA7328' : 'grey.800',
              fontWeight: 500,
              textTransform: 'none',
              fontSize: 16,
              px: 1,
              '&:hover': { color: '#EA7328', bgcolor: 'transparent' },
            }}
          >
            {link.name}
          </Button>
        </Link>
      ))}
    </Box>
  );

  // Desktop actions (language selector removed)
  const DesktopActions = (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Tooltip title="Notifications">
        <IconButton color="inherit" sx={{ color: 'grey.700' }}>
          <Badge badgeContent={notifications} color="error">
            <NotificationsIcon />
          </Badge>
        </IconButton>
      </Tooltip>
      <Tooltip title="User menu">
        <IconButton
          color="inherit"
          onClick={handleUserMenu}
          sx={{ color: 'grey.700' }}
          size="large"
        >
          <Avatar sx={{ width: 32, height: 32, bgcolor: '#EA7328', fontSize: 18 }}>
            <AccountCircle />
          </Avatar>
        </IconButton>
      </Tooltip>
      <Menu
        anchorEl={userAnchor}
        open={Boolean(userAnchor)}
        onClose={handleUserClose}
        MenuListProps={{ dense: true }}
      >
        <MenuItem
          key="dashboard"
          onClick={handleUserClose}
          component={Link}
          href="/dashboard"
        >
          <ListItemIcon><DashboardIcon fontSize="small" /></ListItemIcon>
          Dashboard
        </MenuItem>
        <MenuItem
          key="account"
          onClick={handleUserClose}
          component={Link}
          href="/profile"
        >
          <ListItemIcon><SettingsIcon fontSize="small" /></ListItemIcon>
          My Account
        </MenuItem>
        <MenuItem
          key="logout"
          onClick={async () => {
            handleUserClose();
            if (onLogout) await onLogout();
          }}
        >
          <ListItemIcon><LogoutIcon fontSize="small" /></ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
      {/* Language selector removed from main navbar */}
    </Box>
  );

  // Mobile drawer content (language selector removed)
  // SearchBar added to mobile drawer
  const MobileDrawer = (
    <Box
      sx={{ width: 280, display: 'flex', flexDirection: 'column', height: '100%' }}
      role="presentation"
      aria-label="Main navigation"
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 2 }}>
        <Box
          sx={{
            width: 32,
            height: 32,
            borderRadius: 2,
            background: 'linear-gradient(90deg, #D26723 0%, #EA7328 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 1,
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'grey.900' }}>
          Company
        </Typography>
        <Box sx={{ flexGrow: 1 }} />
        <IconButton onClick={handleDrawerClose} aria-label="Close menu">
          <CloseIcon />
        </IconButton>
      </Box>
      <Divider />
      <Box sx={{ px: 2, py: 1 }}>
        <SearchBar sx={{ width: '100%' }} />
      </Box>
      <List>
        {NAV_LINKS.map((link) => (
          <ListItem key={link.name} disablePadding>
            <ListItemButton
              component={Link}
              href={link.href}
              selected={activeLink === link.name}
              onClick={() => {
                setActiveLink(link.name);
                handleDrawerClose();
              }}
              sx={{
                py: 1.5,
                color: activeLink === link.name ? '#EA7328' : 'grey.800',
                fontWeight: 500,
                fontSize: 16,
              }}
            >
              <ListItemText primary={link.name} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
          <Tooltip title="User menu">
            <IconButton
              color="inherit"
              onClick={handleUserMenu}
              sx={{ color: 'grey.700' }}
              size="large"
            >
              <Avatar sx={{ width: 32, height: 32, bgcolor: '#EA7328', fontSize: 18 }}>
                <AccountCircle />
              </Avatar>
            </IconButton>
          </Tooltip>
          <Tooltip title="Notifications">
            <IconButton color="inherit" sx={{ color: 'grey.700' }}>
              <Badge badgeContent={notifications} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
          </Tooltip>
        </Box>
        <Menu
          anchorEl={userAnchor}
          open={Boolean(userAnchor)}
          onClose={handleUserClose}
          MenuListProps={{ dense: true }}
        >
          <MenuItem
            key="dashboard"
            onClick={handleUserClose}
            component={Link}
            href="/dashboard"
          >
            <ListItemIcon><DashboardIcon fontSize="small" /></ListItemIcon>
            Dashboard
          </MenuItem>
          <MenuItem
            key="account"
            onClick={handleUserClose}
            component={Link}
            href="/profile"
          >
            <ListItemIcon><SettingsIcon fontSize="small" /></ListItemIcon>
            My Account
          </MenuItem>
          <MenuItem
            key="logout"
            onClick={async () => {
              handleUserClose();
              if (onLogout) await onLogout();
            }}
          >
            <ListItemIcon><LogoutIcon fontSize="small" /></ListItemIcon>
            Logout
          </MenuItem>
        </Menu>
        {/* Language selector removed from mobile drawer */}
      </Box>
    </Box>
  );

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={navSx}
      component="nav"
    >
      <Toolbar sx={{ maxWidth: '1200px', mx: 'auto', width: '100%', py: 1, px: { xs: 1, sm: 2 } }}>
        {Logo}
        <Box sx={{ flexGrow: 1 }} />
        {isDesktop ? (
          <>
            {DesktopNavLinks}
            {/* SearchBar for desktop */}
            <Box sx={{ mx: 2 }}>
              <SearchBar />
            </Box>
            <Box sx={{ flexGrow: 0.5 }} />
            {DesktopActions}
          </>
        ) : (
          <>
            <Box sx={{ flexGrow: 0.2 }} />
            {/* SearchBar for mobile, shown in toolbar (optional, can be removed if only in drawer) */}
            <Box sx={{ display: { xs: 'none', sm: 'flex', md: 'none' }, mx: 1 }}>
              <SearchBar />
            </Box>
            <IconButton
              edge="end"
              color="inherit"
              aria-label="open drawer"
              onClick={handleDrawerOpen}
              sx={{ ml: 1 }}
            >
              <MenuIcon fontSize="large" />
            </IconButton>
          </>
        )}
      </Toolbar>
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerClose}
        ModalProps={{
          keepMounted: true,
        }}
        PaperProps={{
          sx: { width: 280, bgcolor: 'background.paper' },
        }}
      >
        {MobileDrawer}
      </Drawer>
      <style jsx global>{`
        @keyframes fadeInNavbar {
          from {
            opacity: 0;
            transform: translateY(-16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </AppBar>
  );
}

const LogedInNavbar = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [language, setLanguage] = useState('en');
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState('');
  const { isLoggedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.05;
      setIsSticky(window.scrollY > threshold);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth/logout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      if (res.ok) {
        setNotificationMsg('Logout successful!');
        setNotificationOpen(true);
        // setTimeout(() => {
        //   router.push('/');
        // }, 1200);
      } else {
        setNotificationMsg('Logout failed. Please try again.');
        setNotificationOpen(true);
      }
    } catch (err) {
      setNotificationMsg('Logout failed. Please try again.');
      setNotificationOpen(true);
    }
  };

  const handleNotificationClose = (event, reason) => {
    if (reason === 'clickaway') return;
    setNotificationOpen(false);
  };

  if (!isLoggedIn) {
    // If not logged in, render nothing or null (or redirect, as needed)
    return null;
  }

  return (
    <header style={{ width: '100%' }}>
      <TopNavBar language={language} setLanguage={setLanguage} />
      <MainNavBar
        isSticky={isSticky}
        onLogout={handleLogout}
      />
      <Snackbar
        open={notificationOpen}
        autoHideDuration={2000}
        onClose={handleNotificationClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <MuiAlert
          onClose={handleNotificationClose}
          severity={notificationMsg === 'Logout successful!' ? 'success' : 'error'}
          sx={{ width: '100%' }}
          elevation={6}
          variant="filled"
        >
          {notificationMsg}
        </MuiAlert>
      </Snackbar>
    </header>
  );
};

export default LogedInNavbar;