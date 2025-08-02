'use client'
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import PhoneIcon from '@mui/icons-material/Phone';
import MailIcon from '@mui/icons-material/Mail';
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
import LanguageIcon from '@mui/icons-material/Language';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import Tooltip from '@mui/material/Tooltip';
import SearchIcon from '@mui/icons-material/Search';
import InputBase from '@mui/material/InputBase';
import Paper from '@mui/material/Paper';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
];

const SERVICES = [
  { key: 'business-energy', label: 'Business Energy' },
  { key: 'business-gas', label: 'Business Gas' },
  { key: 'business-electricity', label: 'Business Electricity' },
  { key: 'broadband-tv', label: 'Broadband & TV' },
  { key: 'business-loans', label: 'Business Loans' },
];

const NAV_LINKS = [
  { name: 'Home', href: '#' },
  { name: 'About', href: '#' },
  { name: 'Services', href: '#' },
  { name: 'Contact', href: '#' },
];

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

function MainNavBar({ isSticky, language }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesAnchor, setServicesAnchor] = useState(null);
  const [activeLink, setActiveLink] = useState('Home');
  const [search, setSearch] = useState('');
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('lg'));

  // For accessibility: focus trap in drawer
  const drawerId = 'main-navbar-drawer';

  // Services dropdown
  const handleServicesMenu = (event) => setServicesAnchor(event.currentTarget);
  const handleServicesClose = () => setServicesAnchor(null);

  // Mobile drawer
  const handleDrawerOpen = () => setMobileOpen(true);
  const handleDrawerClose = () => setMobileOpen(false);

  // Search
  const handleSearchChange = (e) => setSearch(e.target.value);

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
      {NAV_LINKS.map((link) =>
        link.name === 'Services' ? (
          <Button
            key={link.name}
            onClick={handleServicesMenu}
            endIcon={<ExpandMoreIcon />}
            sx={{
              color: activeLink === 'Services' ? '#EA7328' : 'grey.800',
              fontWeight: 500,
              textTransform: 'none',
              fontSize: 16,
              px: 1,
              '&:hover': { color: '#EA7328', bgcolor: 'transparent' },
            }}
          >
            Services
          </Button>
        ) : (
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
        )
      )}
      <Menu
        anchorEl={servicesAnchor}
        open={Boolean(servicesAnchor)}
        onClose={handleServicesClose}
        MenuListProps={{ dense: true }}
      >
        {SERVICES.map((service) => (
          <MenuItem
            key={service.key}
            onClick={() => {
              setActiveLink('Services');
              handleServicesClose();
            }}
            component={Link}
            href="#"
          >
            {service.label}
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );

  // Desktop actions for logged out users: only search and auth buttons
  const DesktopActions = (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Tooltip title="Search">
        <Paper
          component="form"
          sx={{
            p: '2px 4px',
            display: 'flex',
            alignItems: 'center',
            width: 180,
            borderRadius: 2,
            boxShadow: 0,
            border: '1px solid #eee',
            mr: 1,
          }}
          onSubmit={e => { e.preventDefault(); /* handle search */ }}
        >
          <InputBase
            sx={{ ml: 1, flex: 1, fontSize: 14 }}
            placeholder="Search…"
            inputProps={{ 'aria-label': 'search' }}
            value={search}
            onChange={handleSearchChange}
          />
          <IconButton type="submit" sx={{ p: '6px' }} aria-label="search">
            <SearchIcon fontSize="small" />
          </IconButton>
        </Paper>
      </Tooltip>
      <Link href="/login" passHref legacyBehavior>
        <Button
          component="a"
          sx={{
            ml: 2,
            color: '#EA7328',
            fontWeight: 600,
            px: 3,
            py: 1,
            borderRadius: 2,
            textTransform: 'none',
            fontSize: 16,
            border: '1px solid #EA7328',
            background: 'white',
            '&:hover': { background: '#EA7328', color: 'white', borderColor: '#EA7328' },
          }}
        >
          Login
        </Button>
      </Link>
      <Link href="/register" passHref legacyBehavior>
        <Button
          component="a"
          sx={{
            ml: 1,
            background: 'linear-gradient(90deg, #D26723 0%, #EA7328 100%)',
            color: 'white',
            fontWeight: 600,
            px: 3,
            py: 1,
            borderRadius: 2,
            boxShadow: 2,
            textTransform: 'none',
            fontSize: 16,
            '&:hover': { opacity: 0.9, boxShadow: 4, background: 'linear-gradient(90deg, #EA7328 0%, #D26723 100%)' },
          }}
        >
          Get Started
        </Button>
      </Link>
    </Box>
  );

  // Mobile drawer content for logged out users
  const MobileDrawer = (
    <Box
      sx={{ width: 280, display: 'flex', flexDirection: 'column', height: '100%' }}
      role="presentation"
      aria-label="Main navigation"
      id={drawerId}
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
      <List>
        {NAV_LINKS.map((link) =>
          link.name === 'Services' ? (
            <MenuItem
              key={link.name}
              onClick={handleServicesMenu}
              sx={{
                py: 1.5,
                color: activeLink === 'Services' ? '#EA7328' : 'grey.800',
                fontWeight: 500,
                fontSize: 16,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <ListItemIcon>
                <ExpandMoreIcon />
              </ListItemIcon>
              <ListItemText primary="Services" />
            </MenuItem>
          ) : (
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
          )
        )}
        <Menu
          anchorEl={servicesAnchor}
          open={Boolean(servicesAnchor)}
          onClose={handleServicesClose}
          MenuListProps={{ dense: true }}
        >
          {SERVICES.map((service) => (
            <MenuItem
              key={service.key}
              onClick={() => {
                setActiveLink('Services');
                handleServicesClose();
                handleDrawerClose();
              }}
              component={Link}
              href="#"
            >
              {service.label}
            </MenuItem>
          ))}
        </Menu>
      </List>
      <Divider />
      <Box sx={{ p: 2 }}>
        <Link href="/login" passHref legacyBehavior>
          <Button
            fullWidth
            sx={{
              color: '#EA7328',
              fontWeight: 600,
              px: 3,
              py: 1.2,
              borderRadius: 2,
              textTransform: 'none',
              fontSize: 16,
              mb: 2,
              border: '1px solid #EA7328',
              background: 'white',
              '&:hover': { background: '#EA7328', color: 'white', borderColor: '#EA7328' },
            }}
            component="a"
            onClick={handleDrawerClose}
          >
            Login
          </Button>
        </Link>
        <Link href="/register" passHref legacyBehavior>
          <Button
            fullWidth
            sx={{
              background: 'linear-gradient(90deg, #D26723 0%, #EA7328 100%)',
              color: 'white',
              fontWeight: 600,
              px: 3,
              py: 1.2,
              borderRadius: 2,
              boxShadow: 2,
              textTransform: 'none',
              fontSize: 16,
              mb: 2,
              '&:hover': { opacity: 0.9, boxShadow: 4, background: 'linear-gradient(90deg, #EA7328 0%, #D26723 100%)' },
            }}
            component="a"
            onClick={handleDrawerClose}
          >
            Get Started
          </Button>
        </Link>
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
            <Box sx={{ flexGrow: 0.5 }} />
            {DesktopActions}
          </>
        ) : (
          <IconButton
            edge="end"
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            sx={{ ml: 1 }}
          >
            <MenuIcon fontSize="large" />
          </IconButton>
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
          'aria-labelledby': drawerId,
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

const LogedoutNavbar = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.05;
      setIsSticky(window.scrollY > threshold);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header style={{ width: '100%' }}>
      <TopNavBar language={language} setLanguage={setLanguage} />
      <MainNavBar isSticky={isSticky} language={language} />
    </header>
  );
};

export default LogedoutNavbar;