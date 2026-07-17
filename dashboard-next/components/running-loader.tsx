'use client';
import { useEffect, useState } from 'react';

const CSS = `
  @keyframes body-bob {
    0%, 100% { transform: translateY(0px) rotate(4deg); }
    50%      { transform: translateY(-7px) rotate(5deg); }
  }
  @keyframes arm-swing-fwd {
    0%, 100% { transform: rotate(45deg); }
    50%      { transform: rotate(-35deg); }
  }
  @keyframes arm-swing-bwd {
    0%, 100% { transform: rotate(-35deg); }
    50%      { transform: rotate(45deg); }
  }
  @keyframes forearm-bend-fwd {
    0%, 100% { transform: rotate(-85deg); }
    50%      { transform: rotate(-45deg); }
  }
  @keyframes forearm-bend-bwd {
    0%, 100% { transform: rotate(-45deg); }
    50%      { transform: rotate(-85deg); }
  }
  @keyframes thigh-swing-fwd {
    0%, 100% { transform: rotate(-30deg); }
    25%      { transform: rotate(15deg); }
    50%      { transform: rotate(45deg); }
    75%      { transform: rotate(10deg); }
  }
  @keyframes thigh-swing-bwd {
    0%, 100% { transform: rotate(45deg); }
    25%      { transform: rotate(10deg); }
    50%      { transform: rotate(-30deg); }
    75%      { transform: rotate(15deg); }
  }
  @keyframes shin-bend-fwd {
    0%, 100% { transform: rotate(10deg); }
    25%      { transform: rotate(85deg); }
    50%      { transform: rotate(35deg); }
    75%      { transform: rotate(5deg); }
  }
  @keyframes shin-bend-bwd {
    0%, 100% { transform: rotate(35deg); }
    25%      { transform: rotate(5deg); }
    50%      { transform: rotate(10deg); }
    75%      { transform: rotate(85deg); }
  }
  @keyframes ponytail-wave {
    0%, 100% { transform: rotate(-10deg); }
    50%      { transform: rotate(20deg); }
  }
  @keyframes shadow-scale {
    0%, 100% { transform: scaleX(1.0); opacity: 0.35; }
    50%      { transform: scaleX(0.72); opacity: 0.15; }
  }
  @keyframes progress-fill {
    from { width: 0%; }
    to   { width: 100%; }
  }
  @keyframes loader-fade-in {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  .rl-wrap { animation: loader-fade-in 0.25s ease forwards; }
  
  .rl-runner {
    position: relative;
    width: 60px;
    height: 110px;
    animation: body-bob 0.55s ease-in-out infinite;
    z-index: 10;
  }

  .rl-part {
    position: absolute;
    background: #0d9488;
    border-radius: 99px;
  }

  .rl-head {
    top: 0; left: 20px;
    width: 20px; height: 20px;
  }

  .rl-tail {
    top: 4px; left: -10px;
    width: 18px; height: 6px;
    transform-origin: calc(100% - 3px) 3px;
    animation: ponytail-wave 0.55s ease-in-out infinite;
  }

  .rl-torso {
    top: 24px; left: 24px;
    width: 12px; height: 38px;
    z-index: 5;
  }

  /* Arms */
  .rl-arm {
    top: 27px; left: 27px;
    width: 6px; height: 24px;
    transform-origin: 3px 3px;
    z-index: 6;
  }
  .rl-arm.back { z-index: 1; opacity: 0.5; }
  
  .rl-fore {
    bottom: -18px; left: 0.5px;
    width: 5px; height: 22px;
    transform-origin: 2.5px 3px;
  }

  /* Legs */
  .rl-thigh {
    top: 56px; left: 26.5px;
    width: 7.5px; height: 32px;
    transform-origin: 3.75px 4px;
    z-index: 4;
  }
  .rl-thigh.back { z-index: 2; opacity: 0.5; }

  .rl-shin {
    bottom: -24px; left: 0.5px;
    width: 6.5px; height: 28px;
    transform-origin: 3.25px 3px;
  }
  
  .rl-foot {
    bottom: -2px; left: 0;
    width: 14px; height: 6.5px;
    transform-origin: 3px 3px;
  }

  /* Assignments */
  .rl-arm-f { animation: arm-swing-fwd 0.55s ease-in-out infinite; }
  .rl-arm-b { animation: arm-swing-bwd 0.55s ease-in-out infinite; }
  
  .rl-fore-f { animation: forearm-bend-fwd 0.55s ease-in-out infinite; }
  .rl-fore-b { animation: forearm-bend-bwd 0.55s ease-in-out infinite; }

  .rl-thigh-f { animation: thigh-swing-fwd 0.55s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
  .rl-thigh-b { animation: thigh-swing-bwd 0.55s cubic-bezier(0.4, 0, 0.2, 1) infinite; }

  .rl-shin-f { animation: shin-bend-fwd 0.55s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
  .rl-shin-b { animation: shin-bend-bwd 0.55s cubic-bezier(0.4, 0, 0.2, 1) infinite; }

  .rl-shadow-container {
    position: relative;
    width: 120px;
    height: 10px;
    margin-top: 20px;
    display: flex;
    justify-content: center;
  }
  .rl-shadow {
    width: 50px;
    height: 8px;
    background: #cbd5e1;
    border-radius: 50%;
    animation: shadow-scale 0.55s ease-in-out infinite;
  }
  .rl-bar {
    animation: progress-fill 2.0s linear forwards;
  }
`;

export function RunningLoader({ onDone }: { onDone: () => void }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 1750);
    const t2 = setTimeout(onDone, 2150);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  return (
    <div
      className="rl-wrap"
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: '#f8fafc',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 28,
        fontFamily: 'Outfit, system-ui, sans-serif',
        transition: 'opacity 0.38s ease',
        opacity: fading ? 0 : 1,
        pointerEvents: 'none',
      }}
    >
      <style>{CSS}</style>

      {/* Brand label */}
      <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, color: '#94a3b8', textTransform: 'uppercase', margin: 0 }}>
        ZenStats
      </p>

      {/* Runner Container */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
        
        <div className="rl-runner">
          
          {/* BACK ARM */}
          <div className="rl-part rl-arm back rl-arm-b">
            <div className="rl-part rl-fore rl-fore-b" />
          </div>

          {/* BACK LEG */}
          <div className="rl-part rl-thigh back rl-thigh-b">
            <div className="rl-part rl-shin rl-shin-b">
              <div className="rl-part rl-foot" />
            </div>
          </div>

          {/* TORSO & HEAD */}
          <div className="rl-part rl-torso" />
          <div className="rl-part rl-head">
            <div className="rl-part rl-tail" />
          </div>

          {/* FRONT LEG */}
          <div className="rl-part rl-thigh rl-thigh-f">
            <div className="rl-part rl-shin rl-shin-f">
              <div className="rl-part rl-foot" />
            </div>
          </div>

          {/* FRONT ARM */}
          <div className="rl-part rl-arm rl-arm-f">
            <div className="rl-part rl-fore rl-fore-f" />
          </div>

        </div>

        {/* Ground & Shadow */}
        <div className="rl-shadow-container">
          <div style={{ position: 'absolute', top: 3, width: '160px', height: '2px', background: '#e2e8f0', borderRadius: '2px' }} />
          <div className="rl-shadow" />
        </div>
      </div>

      {/* Loading label */}
      <p style={{ fontSize: 13, fontWeight: 500, color: '#64748b', margin: 0 }}>
        Loading your dashboard…
      </p>

      {/* Progress bar */}
      <div style={{ width: 160, height: 3, background: '#e2e8f0', borderRadius: 9999, overflow: 'hidden' }}>
        <div
          className="rl-bar"
          style={{ height: '100%', width: 0, background: 'linear-gradient(90deg, #0d9488, #6366f1)', borderRadius: 9999 }}
        />
      </div>
    </div>
  );
}
