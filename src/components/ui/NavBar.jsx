'use client'
import React from 'react';
import LogedInNavbar from './LogedInNavbar';
import LogedoutNavbar from './LogedoutNavbar';
import { useAuth } from '@/context/AuthContext';

const NavBar = () => {
  const { isLoggedIn } = useAuth();

  return isLoggedIn ? <LogedInNavbar /> : <LogedoutNavbar />;
};

export default NavBar;
