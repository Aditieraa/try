// aditieraa/miniprojsem5/miniprojsem5-75c321c7df90a757df51cd3228fb8df03e8097fa/src/pages/login/components/AnimatedBackground.jsx
import React, { useEffect, useRef } from 'react';

const AnimatedBackground = () => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticles = () => {
      const particles = [];
      // ENHANCEMENT: Increased particle count and size/speed for dramatic effect
      const particleCount = Math.min(150, Math.floor(window.innerWidth / 8)); 
      
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 1,
          speedX: (Math.random() - 0.5) * 0.7, 
          speedY: (Math.random() - 0.5) * 0.7,
          opacity: Math.random() * 0.7 + 0.3, // Higher base opacity
          // Vibrant Electric Blue/Cyan Hues (200-240)
          hue: Math.random() * 40 + 200 
        });
      }
      return particles;
    };

    const animate = () => {
      // FIX & ENHANCEMENT: Use if(ctx) to prevent Babel errors and implement motion blur
      if (ctx) {
        // Clear with a *very subtle* overlay to create motion blur/trail effect
        ctx.fillStyle = 'rgba(244, 247, 251, 0.08)'; 
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      
      // Animate particles
      particlesRef.current.forEach((particle, index) => {
        // Update position
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;
        
        // Draw particle
        if (ctx) { // FIX: Conditional drawing
          ctx.save();
          ctx.globalAlpha = particle.opacity;
          // Brighter, more saturated particle dots
          ctx.fillStyle = `hsl(${particle.hue}, 90%, 70%)`; 
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        
        // Draw connections to nearby particles
        particlesRef.current.slice(index + 1).forEach(otherParticle => {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 180 && ctx) { // Larger connection distance
            ctx.save();
            // More prominent connection lines
            ctx.globalAlpha = (180 - distance) / 180 * 0.2; 
            ctx.strokeStyle = `hsl(210, 80%, 60%)`; 
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.stroke();
            ctx.restore();
          }
        });
      });
      
      animationId = requestAnimationFrame(animate);
    };

    const init = () => {
      resizeCanvas();
      particlesRef.current = createParticles();
      animate();
    };

    init();
    window.addEventListener('resize', () => {
      resizeCanvas();
      particlesRef.current = createParticles();
    });

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: -1, backgroundColor: '#F4F7FB' }} 
    />
  );
};

export default AnimatedBackground;