import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Spline from '@splinetool/react-spline';

export default function BackgroundSpline() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    let container = document.getElementById('spline-background-portal') as HTMLDivElement | null;
    const created = !container;

    if (!container) {
      container = document.createElement('div');
      container.id = 'spline-background-portal';
      document.body.prepend(container);
    }

    if (!container) return;

    Object.assign(container.style, {
      position: 'fixed',
      top: '0',
      left: '0',
      width: '100vw',
      height: '100vh',
      zIndex: '-1',
      pointerEvents: 'none',
      overflow: 'hidden',
      background:
        'radial-gradient(circle at 20% 20%, rgba(99, 102, 241, 0.18), transparent 55%), radial-gradient(circle at 80% 30%, rgba(244, 63, 94, 0.18), transparent 60%), #050315',
    });

    return () => {
      if (created && container?.parentNode) {
        container.parentNode.removeChild(container);
      }
    };
  }, []);

  const portalContainer = mounted ? document.getElementById('spline-background-portal') : null;

  if (!portalContainer) {
    return null;
  }

  return createPortal(
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
      }}
    >
      <Spline
        scene="https://prod.spline.design/wtbTMDKKWEqNTT2w/scene.splinecode"
        style={{
          width: '120%',
          height: '120%',
          marginTop: '-10%',
          marginLeft: '-10%',
          filter: 'saturate(1.15) brightness(0.95)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(120deg, rgba(5, 3, 21, 0.6) 0%, rgba(5, 3, 21, 0.35) 40%, rgba(12, 10, 32, 0.25) 100%)',
          backdropFilter: 'blur(2px)',
        }}
      />
    </div>,
    portalContainer
  );
}
