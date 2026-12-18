'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AppBar, Toolbar, Container, Box, IconButton, Menu, MenuItem, Button } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

const navItems = [
  { key: 'home',     label: 'Inicio',    href: '/',              scrollTop: true },
  { key: 'about',    label: 'Nosotros',  href: '#about-section', scrollTop: false },
  { key: 'services', label: 'Servicios', href: '#services',      scrollTop: false },
  { key: 'projects', label: 'Proyectos', href: '#projects',      scrollTop: false },
  { key: 'pricing',  label: 'Planes',    href: '#pricing',       scrollTop: false },
  { key: 'contact',  label: 'Contacto',  href: '#contact',       scrollTop: false },
];

export default function Header() {
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState<null | HTMLElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenMobileMenu = (event: React.MouseEvent<HTMLElement>) => {
    setMobileMenuAnchor(event.currentTarget);
  };

  const handleCloseMobileMenu = () => {
    setMobileMenuAnchor(null);
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: 'rgba(9, 9, 12, 0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid #242429',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{
            py: isScrolled ? 1 : 1.5,
            transition: 'padding 0.3s ease',
          }}
        >
          {/* Logo */}
          <Box
            component={Link}
            href="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              flexGrow: 1,
              cursor: 'pointer',
              textDecoration: 'none',
              position: 'relative',
              transition: 'all 0.3s ease',
              '& img': {
                height: 'auto',
                maxHeight: isScrolled ? '35px' : '40px',
                transition: 'all 0.3s ease',
              },
              '&:hover': {
                transform: 'scale(1.05)',
              },
            }}
          >
            <Image
              src="/logoNextFlowMenu.png"
              alt="NextFlow Logo"
              width={120}
              height={40}
              priority
            />
          </Box>

          {/* Desktop Navigation */}
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              gap: 2,
              flexGrow: 1,
              justifyContent: 'flex-end',
              mx: 0,
            }}
          >
            {navItems.map((item) => (
              <Button
                key={item.key}
                href={item.href}
                component={Link}
                onClick={item.scrollTop ? () => window.scrollTo({ top: 0, behavior: 'smooth' }) : undefined}
                sx={{
                  color: '#FFFFFF',
                  opacity: 0.9,
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  letterSpacing: '0.3px',
                  px: 3,
                  py: 1,
                  textTransform: 'none',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': { color: '#b6a4ff', background: 'transparent' },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          {/* Mobile Menu Button */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <IconButton
              size="large"
              aria-label="menu"
              onClick={handleOpenMobileMenu}
              sx={{
                display: { xs: 'flex', md: 'none' },
                color: 'rgba(255, 255, 255, 0.8)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  color: '#FFFFFF',
                  transform: 'scale(1.1)',
                  backgroundColor: 'rgba(168, 85, 247, 0.1)',
                },
              }}
            >
              <MenuIcon />
            </IconButton>
          </Box>

          {/* Mobile Menu */}
          <Menu
            anchorEl={mobileMenuAnchor}
            open={Boolean(mobileMenuAnchor)}
            onClose={handleCloseMobileMenu}
            sx={{
              display: { xs: 'block', md: 'none' },
              '& .MuiPaper-root': {
                backgroundColor: 'rgba(0, 0, 0, 0.95)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(192, 38, 211, 0.2)',
                borderRadius: '12px',
                mt: 1,
              },
            }}
          >
            {navItems.map((item) => (
              <MenuItem
                key={item.key}
                onClick={() => {
                  handleCloseMobileMenu();
                  if (item.scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                component={Link}
                href={item.href}
                sx={{
                  color: '#FFFFFF',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  py: 1.5,
                  px: 3,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: '#24232c',
                    transform: 'translateX(8px)',
                  },
                }}
              >
                {item.label}
              </MenuItem>
            ))}
          </Menu>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
