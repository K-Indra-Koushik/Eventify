import React from 'react';

interface QrCodeSvgProps {
  code: string;
  sizeClass?: string;
}

export const QrCodeSvg: React.FC<QrCodeSvgProps> = ({ code, sizeClass = 'w-24 h-24' }) => {
  // Deterministic pattern modules derived from booking ID
  let hash = 0;
  for (let i = 0; i < code.length; i++) {
    hash = (hash * 31 + code.charCodeAt(i)) % 9973;
  }

  const cells: Array<{ x: number; y: number; w: number; h: number }> = [];
  const coords = [
    [42, 12],
    [56, 12],
    [42, 24],
    [54, 24],
    [12, 42],
    [26, 42],
    [42, 42],
    [56, 42],
    [70, 42],
    [82, 42],
    [42, 56],
    [58, 56],
    [72, 56],
    [42, 70],
    [56, 70],
    [70, 70],
    [82, 70],
    [42, 82],
    [60, 82],
    [76, 82],
  ];

  coords.forEach(([x, y], idx) => {
    if (((hash >> (idx % 12)) + idx) % 3 !== 0) {
      cells.push({ x, y, w: 9, h: 9 });
    }
  });

  return (
    <svg
      viewBox="0 0 100 100"
      className={`${sizeClass} text-light-on-surface`}
      role="img"
      aria-label={`QR Code ${code}`}
    >
      <rect width="100" height="100" fill="#FFFFFF" rx="6" />
      <rect x="8" y="8" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="4" />
      <rect x="15" y="15" width="10" height="10" fill="currentColor" />
      <rect x="68" y="8" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="4" />
      <rect x="75" y="15" width="10" height="10" fill="currentColor" />
      <rect x="8" y="68" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="4" />
      <rect x="15" y="75" width="10" height="10" fill="currentColor" />
      {cells.map((c, i) => (
        <rect key={i} x={c.x} y={c.y} width={c.w} height={c.h} fill="currentColor" />
      ))}
    </svg>
  );
};
