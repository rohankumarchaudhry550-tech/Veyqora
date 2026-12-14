import React, { useEffect, useRef } from 'react';

/**
 * AnimatedBackground - High-End Studio & Landing Background
 * Supports two distinct variants:
 * - 'landing': Broad, cinematic, aurora-infused ambient background with interactive neural constellations.
 * - 'studio': Minimalist, spotlight-centered hardware lab canvas optimized for 3D phone simulation.
 */
export default function AnimatedBackground({ variant = 'landing', className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle settings adapted by variant
    const isStudio = variant === 'studio';
    const particleCount = isStudio 
      ? Math.min(28, Math.floor((width * height) / 35000))
      : Math.min(48, Math.floor((width * height) / 20000));

    const particles = [];
    const colors = isStudio
      ? ['#6366F1', '#8B5CF6', '#38BDF8']
      : ['#6366F1', '#8B5CF6', '#06B6D4', '#3B82F6', '#10B981'];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * (isStudio ? 1.4 : 1.8) + 0.8,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * (isStudio ? 0.25 : 0.4),
        vy: (Math.random() - 0.5) * (isStudio ? 0.25 : 0.4),
        alpha: Math.random() * 0.35 + 0.15,
        baseAlpha: Math.random() * 0.35 + 0.15,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        phase: Math.random() * Math.PI * 2,
      });
    }

    let mouse = { x: null, y: null };
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    canvas.parentElement.addEventListener('mousemove', handleMouseMove);
    canvas.parentElement.addEventListener('mouseleave', handleMouseLeave);

    const maxLineDist = isStudio ? 90 : 120;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw subtle connective constellation threads
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxLineDist) {
            const alpha = (1 - dist / maxLineDist) * (isStudio ? 0.12 : 0.2);
            ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // 2. Draw and update particles
      for (const p of particles) {
        // Gentle organic alpha pulsing (twinkle)
        p.phase += p.pulseSpeed;
        p.alpha = p.baseAlpha + Math.sin(p.phase) * 0.12;

        // Subtle interactive mouse repulsion
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            const force = (110 - dist) / 110;
            p.x -= (dx / dist) * force * 1.0;
            p.y -= (dy / dist) * force * 1.0;
          }
        }

        p.x += p.vx;
        p.y += p.vy;

        // Screen wrap
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.5, p.radius), 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.05, Math.min(0.7, p.alpha));
        ctx.fill();
        ctx.globalAlpha = 1.0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (canvas && canvas.parentElement) {
        canvas.parentElement.removeEventListener('mousemove', handleMouseMove);
        canvas.parentElement.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [variant]);

  if (variant === 'studio') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}>
        {/* Central Ambient Device Spotlight (Illuminates the Phone) */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[880px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.14) 0%, rgba(139, 92, 246, 0.07) 35%, rgba(6, 182, 212, 0.03) 60%, transparent 75%)',
            filter: 'blur(70px)',
          }}
        />

        {/* Soft Breathing Accent Halo */}
        <div 
          className="absolute -top-20 -right-20 w-[480px] h-[480px] rounded-full pointer-events-none animate-pulse"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.10) 0%, transparent 70%)',
            filter: 'blur(90px)',
            animationDuration: '10s',
          }}
        />

        <div 
          className="absolute -bottom-20 -left-20 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.08) 0%, transparent 70%)',
            filter: 'blur(90px)',
            animation: 'floating-orb 18s ease-in-out infinite alternate',
          }}
        />

        {/* Precision Radial-Masked Studio Grid (Fades out softly near boundaries) */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              radial-gradient(rgba(99, 102, 241, 0.18) 1px, transparent 1px)
            `,
            backgroundSize: '24px 24px',
            maskImage: 'radial-gradient(ellipse at 50% 50%, black 30%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 50% 50%, black 30%, transparent 80%)',
          }}
        />

        {/* Sparse Studio Constellations Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60" />
      </div>
    );
  }

  // Default 'landing' Variant: Rich, Cinematic & Ambient
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}>
      {/* 1. Ethereal Aurora Light Orbs (Floating & Breathing) */}
      <div 
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[850px] h-[550px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(99, 102, 241, 0.22) 0%, rgba(139, 92, 246, 0.12) 45%, rgba(6, 182, 212, 0.06) 70%, transparent 100%)',
          filter: 'blur(100px)',
          animation: 'floating-orb 12s ease-in-out infinite alternate',
        }}
      />

      <div 
        className="absolute top-1/3 -left-36 w-[580px] h-[580px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.18) 0%, rgba(99, 102, 241, 0.08) 55%, transparent 75%)',
          filter: 'blur(110px)',
          animation: 'floating-orb-rev 15s ease-in-out infinite alternate',
        }}
      />

      <div 
        className="absolute top-1/2 -right-36 w-[620px] h-[620px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.18) 0%, rgba(236, 72, 153, 0.08) 50%, transparent 75%)',
          filter: 'blur(120px)',
          animation: 'floating-orb 17s ease-in-out infinite alternate',
        }}
      />

      {/* 2. Soft Radial-Masked Architectural Grid (Zero harsh cutoff) */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(99, 102, 241, 0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(99, 102, 241, 0.06) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at 50% 40%, black 25%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 40%, black 25%, transparent 75%)',
        }}
      />

      {/* 3. Interactive Neural Star Constellations */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-85" />
    </div>
  );
}
