/**
 * ParticleCanvas.jsx
 * 
 * A full-screen canvas-based particle network animation.
 * Renders 100 particles that drift, bounce off edges, connect with lines
 * when nearby, and are gently attracted toward the mouse cursor.
 * 
 * Design tokens used:
 *   --color-accent-blue:   #00d4ff
 *   --color-accent-violet: #7c3aed
 *   --color-accent-cyan:   #06ffa5
 */

import { useRef, useEffect, useCallback } from 'react';
import './ParticleCanvas.css';

/* ───────────────────────── colour palette ───────────────────────── */
const PARTICLE_COLORS = [
  '#00d4ff',  // electric blue
  '#0066ff',  // deep blue
  '#7c3aed',  // vivid violet
  '#a855f7',  // soft violet
  '#06ffa5',  // neon cyan
];

/* ───────────────────────── tunables ─────────────────────────────── */
const PARTICLE_COUNT       = 100;
const CONNECTION_DISTANCE  = 150;   // px – max distance for line drawing
const MOUSE_RADIUS         = 200;   // px – mouse attraction range
const MOUSE_FORCE          = 0.012; // strength of mouse pull
const BASE_SPEED           = 0.35;  // max initial velocity component

/* ───────────────────────── Particle class ───────────────────────── */
class Particle {
  /**
   * @param {number} canvasW  – current canvas width
   * @param {number} canvasH  – current canvas height
   */
  constructor(canvasW, canvasH) {
    this.x       = Math.random() * canvasW;
    this.y       = Math.random() * canvasH;
    this.vx      = (Math.random() - 0.5) * BASE_SPEED * 2;
    this.vy      = (Math.random() - 0.5) * BASE_SPEED * 2;
    this.radius  = Math.random() * 2 + 1;            // 1 – 3 px
    this.opacity = Math.random() * 0.5 + 0.1;        // 0.1 – 0.6
    this.color   = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
  }

  /** Advance position one tick, bounce off canvas edges. */
  update(canvasW, canvasH, mouseX, mouseY) {
    /* ── mouse attraction ── */
    if (mouseX !== null && mouseY !== null) {
      const dx   = mouseX - this.x;
      const dy   = mouseY - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < MOUSE_RADIUS && dist > 0) {
        // Normalise direction and scale by proximity
        const force = (1 - dist / MOUSE_RADIUS) * MOUSE_FORCE;
        this.vx += (dx / dist) * force;
        this.vy += (dy / dist) * force;
      }
    }

    /* ── movement ── */
    this.x += this.vx;
    this.y += this.vy;

    /* ── edge bouncing ── */
    if (this.x < 0 || this.x > canvasW) {
      this.vx *= -1;
      this.x = Math.max(0, Math.min(canvasW, this.x));
    }
    if (this.y < 0 || this.y > canvasH) {
      this.vy *= -1;
      this.y = Math.max(0, Math.min(canvasH, this.y));
    }

    /* ── gentle speed damping so particles don't accelerate endlessly ── */
    this.vx *= 0.999;
    this.vy *= 0.999;
  }

  /** Draw the particle dot. */
  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.opacity;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

/* ───────────────────────── React component ──────────────────────── */
const ParticleCanvas = () => {
  const canvasRef    = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef     = useRef({ x: null, y: null });
  const rafRef       = useRef(null);

  /* ── Initialise / re-init particles on resize ── */
  const initParticles = useCallback((width, height) => {
    particlesRef.current = Array.from(
      { length: PARTICLE_COUNT },
      () => new Particle(width, height),
    );
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    /* ── Size canvas to viewport ── */
    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;

      // Re-seed particles only on initial mount or drastic resize
      if (particlesRef.current.length === 0) {
        initParticles(canvas.width, canvas.height);
      }
    };
    resize();

    /* ── Track mouse ── */
    const onMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    const onMouseLeave = () => {
      mouseRef.current.x = null;
      mouseRef.current.y = null;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);

    /* ── Animation loop ── */
    const animate = () => {
      const { width, height } = canvas;
      const { x: mx, y: my } = mouseRef.current;
      const particles = particlesRef.current;

      // Clear frame
      ctx.clearRect(0, 0, width, height);

      // Update & draw particles
      for (let i = 0; i < particles.length; i++) {
        particles[i].update(width, height, mx, my);
        particles[i].draw(ctx);
      }

      // Draw connection lines between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx   = particles[i].x - particles[j].x;
          const dy   = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECTION_DISTANCE) {
            // Opacity fades linearly with distance
            const lineOpacity = (1 - dist / CONNECTION_DISTANCE) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${lineOpacity})`;
            ctx.lineWidth   = 0.5;
            ctx.stroke();
          }
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    animate();

    /* ── Cleanup ── */
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [initParticles]);

  return <canvas ref={canvasRef} className="particle-canvas" />;
};

export default ParticleCanvas;
