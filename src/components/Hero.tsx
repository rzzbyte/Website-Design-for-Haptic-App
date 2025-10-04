import React, { useEffect, useState } from 'react';
import Spline from '@splinetool/react-spline';
import { Button } from "./ui/button";

export function Hero() {
  const [mounted, setMounted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    setMounted(true);
  }, []);

  // If Spline doesn't load within 10s, show an error message
  useEffect(() => {
    if (!mounted) return;
    const t = setTimeout(() => {
      if (!loaded) setError('3D scene did not load (timeout). Check network or console for details.');
    }, 10000);
    return () => clearTimeout(t);
  }, [mounted, loaded]);

  return (
    <section className="w-full py-20 px-4 relative overflow-hidden" style={{ background: 'transparent' }}>
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-5xl font-medium leading-tight">
              Navigate the world through{" "}
              <span className="text-primary">haptic guidance</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-lg">
              Experience intuitive navigation designed specifically for the blind and visually impaired community.
              Feel your way forward with precision haptic feedback.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="text-lg px-8 py-6">
              Download IRIS
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6">
              Learn More
            </Button>
          </div>

          <div className="flex items-center space-x-8 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Works offline</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Privacy first</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Free forever</span>
            </div>
          </div>
        </div>

        <div className="relative w-full h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-sm border border-border/50">
          {mounted ? (
            <div className="w-full h-full">
              <Spline
                scene="https://prod.spline.design/GR0Ez37xBJYY7W1m/scene.splinecode"
                onLoad={() => {
                  console.log('Spline: scene loaded');
                  setLoaded(true);
                  setError(null);
                }}
                onError={(e: any) => {
                  console.error('Spline error', e);
                  setError(String(e || 'unknown error'));
                }}
                style={{ width: '100%', height: '100%' }}
              />
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto"></div>
                <p>Loading 3D scene...</p>
              </div>
            </div>
          )}
          {error && (
            <div className="absolute inset-0 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
              <div className="bg-destructive/90 text-white p-4 rounded-lg max-w-md text-center shadow-lg">
                <strong className="text-lg">3D Load Error</strong>
                <div className="mt-2 text-sm opacity-90">{error}</div>
                <div className="mt-2 text-xs opacity-70">Check browser console for details.</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
