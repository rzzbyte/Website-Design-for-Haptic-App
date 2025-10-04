import React, { useEffect, useState } from 'react';
import Spline from '@splinetool/react-spline';

export default function LogoSpline({
  scene = 'https://prod.spline.design/GR0Ez37xBJYY7W1m/scene.splinecode',
}: {
  scene?: string;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: 'scale(0.7)',
      }}
    >
      <Spline
        scene={scene}
        onLoad={() => console.log('LogoSpline loaded')}
        onError={(e: any) => console.error('LogoSpline error', e)}
        style={{ width: '180%', height: '180%', transform: 'translateY(-6%)' }}
      />
    </div>
  );
}
