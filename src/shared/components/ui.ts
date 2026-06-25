import type { CSSProperties } from 'react'

// Estilos compartidos para formularios y botones, alineados con el sistema de diseño.

export const inputStyle: CSSProperties = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: 9,
  border: '1px solid var(--border)',
  background: 'var(--field)',
  font: "400 13.5px 'Hanken Grotesk'",
  color: 'var(--ink)',
  outline: 'none',
}

export const labelStyle: CSSProperties = {
  display: 'block',
  font: "500 12.5px 'Hanken Grotesk'",
  color: 'var(--muted)',
  marginBottom: 6,
}

export const primaryBtn: CSSProperties = {
  padding: '10px 18px',
  background: 'var(--accent)',
  color: 'var(--on-accent)',
  border: 'none',
  borderRadius: 9,
  font: "600 13.5px 'Hanken Grotesk'",
  cursor: 'pointer',
}

export const secondaryBtn: CSSProperties = {
  padding: '10px 18px',
  background: 'var(--surface-2)',
  color: 'var(--ink-2)',
  border: '1px solid var(--border)',
  borderRadius: 9,
  font: "600 13.5px 'Hanken Grotesk'",
  cursor: 'pointer',
}

export const dangerBtn: CSSProperties = {
  padding: '8px 14px',
  background: 'var(--danger-soft)',
  color: 'var(--danger)',
  border: '1px solid #e8c9c1',
  borderRadius: 8,
  font: "600 12.5px 'Hanken Grotesk'",
  cursor: 'pointer',
}

export const cardStyle: CSSProperties = {
  background: 'var(--surface)',
  border: '1px solid var(--border)',
  borderRadius: 14,
  boxShadow: 'var(--shadow)',
}

export const h1Style: CSSProperties = {
  font: "700 22px 'Hanken Grotesk'",
  letterSpacing: '-0.02em',
  color: 'var(--ink)',
}
