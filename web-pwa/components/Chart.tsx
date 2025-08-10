'use client';
import React from 'react';

export default function Chart({ values = [3,5,2,8,9,7,10,11,9] }: { values?: number[] }) {
  const w = 240, h = 60, pad = 6;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const scaleX = (i: number) => pad + i * ((w - 2*pad) / (values.length - 1));
  const scaleY = (v: number) => h - pad - ((v - min) / (max - min || 1)) * (h - 2*pad);
  const path = values.map((v,i) => `${i===0?'M':'L'} ${scaleX(i)} ${scaleY(v)}`).join(' ');
  const gradId = 'g' + Math.random().toString(36).slice(2);

  return (
    <svg width={w} height={h} role="img" aria-label="trend chart">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0.6" />
          <stop offset="100%" stopColor="white" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <path d={path} fill="none" stroke={`url(#${gradId})`} strokeWidth="2" />
    </svg>
  );
}
