/**
 * NeuralGrid.jsx
 *
 * A CSS-driven floating tech-element overlay that renders 20 decorative
 * shapes and code/math glyphs drifting gently across the viewport.
 *
 * Each element is generated once via useMemo and rendered as a positioned
 * div with randomised size, placement, animation timing, and opacity.
 *
 * Shape types:
 *   hexagon  – CSS clip-path hexagon
 *   circle   – border-radius: 50%
 *   diamond  – square rotated 45°
 *   plus     – "+" glyph
 *   bracket  – "< >" glyph
 *   text     – small code / math snippet
 */

import { useMemo } from 'react';
import './NeuralGrid.css';

/* ───────────────────── configuration ────────────────────────────── */

/** Text snippets rendered inside "text" type elements */
const TEXT_SNIPPETS = [
  'AI', 'ML', '{}', '01', '∞', 'λ', 'Σ', 'π', '⟨⟩', 'ΔW',
  '∂f', 'η', '∇', 'Θ', '⊕',
];

/** Available shape types with rough distribution weights */
const SHAPE_TYPES = [
  'hexagon', 'hexagon',
  'circle', 'circle', 'circle',
  'diamond', 'diamond',
  'plus',
  'bracket',
  'text', 'text', 'text', 'text', 'text', 'text',
];

const ELEMENT_COUNT = 20;

/* ───────────────────── helpers ──────────────────────────────────── */

/** Return a random float in [min, max). */
const rand = (min, max) => Math.random() * (max - min) + min;

/** Pick a random item from an array. */
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/**
 * Build the static element descriptor array.
 * Each entry carries enough info to render & style a floating element.
 */
const generateElements = () =>
  Array.from({ length: ELEMENT_COUNT }, (_, i) => {
    const shape = pick(SHAPE_TYPES);
    const size  = Math.round(rand(15, 60));

    return {
      id:        `ng-${i}`,
      shape,
      size,
      text:      shape === 'text' || shape === 'plus' || shape === 'bracket'
                   ? (shape === 'plus' ? '+' : shape === 'bracket' ? '< >' : pick(TEXT_SNIPPETS))
                   : null,
      top:       rand(0, 100),         // %
      left:      rand(0, 100),         // %
      duration:  rand(15, 45),         // seconds
      delay:     rand(0, 10),          // seconds
      opacity:   rand(0.03, 0.08),
      rotate:    shape === 'diamond',  // diamonds start rotated 45°
      spin:      Math.random() < 0.35, // ~35 % of elements slowly rotate
    };
  });

/* ───────────────────── component ────────────────────────────────── */

const NeuralGrid = () => {
  // Generate once and memoise – no deps so it never re-runs
  const elements = useMemo(generateElements, []);

  return (
    <div className="neural-grid" aria-hidden="true">
      {elements.map((el) => {
        /* Build per-element inline styles */
        const style = {
          width:             el.shape !== 'text' && el.shape !== 'plus' && el.shape !== 'bracket'
                               ? `${el.size}px` : undefined,
          height:            el.shape !== 'text' && el.shape !== 'plus' && el.shape !== 'bracket'
                               ? `${el.size}px` : undefined,
          fontSize:          (el.shape === 'text' || el.shape === 'plus' || el.shape === 'bracket')
                               ? `${el.size * 0.55}px` : undefined,
          top:               `${el.top}%`,
          left:              `${el.left}%`,
          opacity:           el.opacity,
          animationDuration: `${el.duration}s`,
          animationDelay:    `${el.delay}s`,
          transform:         el.rotate ? 'rotate(45deg)' : undefined,
        };

        /* Compose CSS class names */
        const classNames = [
          'neural-grid__element',
          `neural-grid__element--${el.shape}`,
          el.spin ? 'neural-grid__element--spin' : '',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <div key={el.id} className={classNames} style={style}>
            {el.text}
          </div>
        );
      })}
    </div>
  );
};

export default NeuralGrid;
