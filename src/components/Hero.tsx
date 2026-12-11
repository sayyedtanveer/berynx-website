'use client';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import TypewriterText from './TypewriterText';

const typewriterWords = [
  'Artificial Intelligence',
  'Intelligent Automation',
  'Cloud Solutions',
  'Digital Transformation',
  'Enterprise Applications',
  'Data & Analytics',
];

/* ─── Crystal particle network — light theme ──────────────────────────── */
export function ParticleNetworkCanvas({
  nodeCount = 80,
  accentNodes = 6,
  connectionDist = 155,
  speed = 0.38,
  lineAlpha = 0.18,
  dotAlpha = 0.65,
  style,
}: {
  nodeCount?: number;
  accentNodes?: number;
  connectionDist?: number;
  speed?: number;
  lineAlpha?: number;
  dotAlpha?: number;
  style?: React.CSSProperties;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let animId: number;

    type Node = {
      x: number; y: number;
      vx: number; vy: number;
      r: number;
      isAccent: boolean;
      pulse: number; pulseSpeed: number;
    };

    let nodes: Node[] = [];

    const init = () => {
      nodes = [];
      for (let i = 0; i < nodeCount; i++) {
        const ia = i < accentNodes;
        nodes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * speed,
          vy: (Math.random() - 0.5) * speed,
          r: ia ? Math.random() * 2.5 + 2 : Math.random() * 1.5 + 0.7,
          isAccent: ia,
          pulse: Math.random() * Math.PI * 2,
          pulseSpeed: 0.016 + Math.random() * 0.016,
        });
      }
    };

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      init();
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < connectionDist) {
            const fade = 1 - dist / connectionDist;
            const isAccentConn = a.isAccent || b.isAccent;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = isAccentConn
              ? `rgba(23,107,82,${fade * lineAlpha * 1.8})`
              : `rgba(23,107,82,${fade * lineAlpha * 0.6})`;
            ctx.lineWidth = isAccentConn ? 1.0 : 0.6;
            ctx.stroke();
          }
        }
      }

      nodes.forEach((n) => {
        n.pulse += n.pulseSpeed;
        const pf = (Math.sin(n.pulse) + 1) / 2;

        if (n.isAccent) {
          const glowR = n.r * (5 + pf * 3.5);
          const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, glowR);
          grd.addColorStop(0, `rgba(23,107,82,${0.22 + pf * 0.20})`);
          grd.addColorStop(1, 'transparent');
          ctx.beginPath();
          ctx.arc(n.x, n.y, glowR, 0, Math.PI * 2);
          ctx.fillStyle = grd;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.isAccent
          ? `rgba(23,107,82,${dotAlpha * (0.6 + pf * 0.4)})`
          : `rgba(23,107,82,${(0.18 + pf * 0.28) * dotAlpha})`;
        ctx.fill();

        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width)  n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, [nodeCount, accentNodes, connectionDist, speed, lineAlpha, dotAlpha]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={style}
      aria-hidden="true"
    />
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #F8FAF8 0%, #EEF6F1 45%, #E4F0EA 100%)' }}
    >
      {/* Crystal grid overlay */}
      <div className="absolute inset-0 grid-overlay pointer-events-none" />

      {/* Particle network */}
      <ParticleNetworkCanvas />

      {/* Top-right crystal bloom */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at top right, rgba(23,107,82,0.07) 0%, transparent 65%)',
        }}
      />

      {/* Bottom-left crystal bloom */}
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at bottom left, rgba(198,166,107,0.06) 0%, transparent 65%)',
        }}
      />

      {/* Centre soft vignette to keep text crisp */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 42%, rgba(248,250,248,0.55) 0%, transparent 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 text-center">

        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-8"
          style={{
            color: 'var(--emerald)',
            background: 'rgba(255,255,255,0.75)',
            border: '1px solid rgba(23,107,82,0.22)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            boxShadow: '0 2px 12px rgba(23,107,82,0.08)',
            letterSpacing: '0.1em',
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ background: 'var(--emerald)', boxShadow: '0 0 6px rgba(23,107,82,0.6)' }}
          />
          Enterprise Digital Transformation Partner
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="mb-5"
          style={{
            fontSize: 'clamp(2.6rem, 6.5vw, 5.25rem)',
            fontWeight: 800,
            letterSpacing: '-0.038em',
            lineHeight: 1.07,
            color: 'var(--deep-forest)',
          }}
        >
          Transforming Businesses
          <br />
          <span style={{
            background: 'linear-gradient(135deg, #176B52 0%, #1e8a68 50%, #176B52 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Through Intelligence,
          </span>
          <br />
          Innovation &amp; Technology
        </motion.h1>

        {/* Typewriter line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.42 }}
          className="flex items-center justify-center gap-2 mb-6 h-8"
          style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}
        >
          Experts in{' '}
          <TypewriterText
            words={typewriterWords}
            className="font-semibold"
            style={{ color: 'var(--emerald)' }}
          />
        </motion.div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mx-auto mb-12 text-base leading-relaxed"
          style={{ maxWidth: '54ch', color: 'var(--text-secondary)' }}
        >
          Helping organizations accelerate digital transformation through AI, Automation,
          Cloud Technologies, Enterprise Applications, Data &amp; Analytics, and Managed Services.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="#services"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="btn-primary"
          >
            Explore Services
            <ArrowRight className="w-4 h-4" />
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="btn-ghost"
          >
            Contact Us
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 transition-colors"
        style={{ color: 'var(--text-muted)' }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--emerald)')}
        onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-muted)')}
        aria-label="Scroll to About"
      >
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.a>
    </section>
  );
}
