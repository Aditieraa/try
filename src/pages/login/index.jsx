// aditieraa/miniprojsem5/miniprojsem5-75c321c7df90a757df51cd3228fb8df03e8097fa/src/pages/login/index.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContainer from './components/AuthContainer';
import AnimatedBackground from './components/AnimatedBackground';
import AccessibilityMenu from './components/AccessibilityMenu';
import LoadingSpinner from './components/LoadingSpinner';
import { supabase } from '../../supabaseClient';

const LoginPage = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState(null);

  const getDestinationPath = (role) => {
      switch (role) {
          case 'jobSeeker':
              return '/job-seeker-dashboard';
          case 'recruiter':
          case 'admin':
              return '/recruiter-dashboard';
          default:
              return '/job-seeker-dashboard';
      }
  };

  useEffect(() => {
    const savedUser = localStorage.getItem('prolink-user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      
      const destinationPath = getDestinationPath(userData.role);

      navigate(destinationPath, { replace: true });
    }
  }, [navigate]);

  const handleLogin = async (userData) => {
    setIsLoading(true);
    
    try {
      localStorage.setItem('prolink-user', JSON.stringify(userData));
      setUser(userData);
      
      const destinationPath = getDestinationPath(userData.role);
      
      navigate(destinationPath, { replace: true });

    } catch (error) {
      console.error('Login error:', error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  if (localStorage.getItem('prolink-user')) {
    return <LoadingSpinner message="Redirecting to your dashboard..." />;
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Accessibility Menu */}
      <AccessibilityMenu />
      
      {/* Main Content - Centered */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        {/* ENHANCEMENT: Use card-prominent for maximum glassy effect and lift */}
        <div className="card-prominent p-8 w-full max-w-md animate-scale-in border border-primary/20"> 
          <AuthContainer onLogin={handleLogin} isLoading={isLoading} />
        </div>
      </div>
      
      {/* Loading Overlay */}
      {isLoading && <LoadingSpinner />}
      
      {/* ENHANCEMENT: Decorative Elements (Stronger Blurs, Floating Animation) */}
      <div className="absolute top-20 left-10 w-40 h-40 bg-secondary/30 rounded-full blur-3xl opacity-50 animate-pulse-soft float-medium" />
      <div className="absolute bottom-20 right-10 w-52 h-52 bg-primary/30 rounded-full blur-3xl opacity-50 animate-pulse-soft float-slow" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-accent/30 rounded-full blur-2xl opacity-50 animate-pulse-soft float-fast" style={{ animationDelay: '2s' }} />
    </div>
  );
};

export default LoginPage;