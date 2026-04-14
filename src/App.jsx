import React from "react";

export default function PrivateFlowerMessageWebsite() {
  const [opened, setOpened] = React.useState(false);
  const [showFinal, setShowFinal] = React.useState(false);
  const [typedDone, setTypedDone] = React.useState(false);

  React.useEffect(() => {
    let timer;
    if (opened && typedDone) {
      timer = setTimeout(() => setShowFinal(true), 1200);
    } else {
      setShowFinal(false);
    }
    return () => clearTimeout(timer);
  }, [opened, typedDone]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,#24102d_0%,#09040d_35%,#020203_75%,#000_100%)] text-white">
      <style>{`
        @keyframes drift {0%,100%{transform:translateY(0) translateX(0)}50%{transform:translateY(-18px) translateX(10px)}}
        @keyframes twinkle {0%,100%{opacity:.2}50%{opacity:1}}
        @keyframes glowPulse {0%,100%{box-shadow:0 0 30px rgba(255,180,220,.16),0 0 70px rgba(255,120,200,.08)}50%{box-shadow:0 0 70px rgba(255,180,220,.34),0 0 140px rgba(255,120,200,.18)}}
        @keyframes flowerFloat {0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
        @keyframes raySpin {from{transform:translate(-50%,-50%) rotate(0)}to{transform:translate(-50%,-50%) rotate(360deg)}}
        @keyframes heartRise {0%{opacity:0;transform:translateY(0) scale(.7)}15%{opacity:1}100%{opacity:0;transform:translateY(-180px) scale(1.25) rotate(10deg)}}
        @keyframes fadeUp {from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
        @keyframes softZoom {0%{transform:scale(1)}100%{transform:scale(1.02)}}
        @keyframes shimmer {0%,100%{opacity:.55}50%{opacity:1}}
        @keyframes nameReveal {0%{opacity:0;transform:scale(.92) translateY(10px)}100%{opacity:1;transform:scale(1) translateY(0)}}
        @keyframes sparkleBurst {0%{opacity:0;transform:translate(0,0) scale(.2) rotate(0deg)}10%{opacity:1;transform:translate(calc(var(--tx) * .18),calc(var(--ty) * .18)) scale(1.1) rotate(35deg)}55%{opacity:1;transform:translate(calc(var(--tx) * .78),calc(var(--ty) * .78)) scale(.95) rotate(180deg)}100%{opacity:0;transform:translate(var(--tx),var(--ty)) scale(.15) rotate(320deg)}}
        @keyframes sparkleTrail {0%{opacity:0;transform:translate(0,0) scale(.25)}20%{opacity:.9}100%{opacity:0;transform:translate(calc(var(--tx) * .72),calc(var(--ty) * .72)) scale(.08)}}
        @keyframes sparklePop {0%{opacity:0;transform:scale(.2)}30%{opacity:1;transform:scale(1.15)}100%{opacity:0;transform:scale(1.9)}}
        @keyframes miniHeartRise {0%{opacity:0;transform:translateY(0) scale(.3)}20%{opacity:1}100%{opacity:0;transform:translateY(-34px) scale(1)}}
      `}</style>

      <Stars />
      <BackgroundFlowers />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="select-none text-[22vw] font-extralight tracking-[0.5em] text-pink-200/[0.04]">HIBA</div>
      </div>

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <p className="mb-7 text-xs uppercase tracking-[0.45em] text-pink-100/70 sm:text-sm">
          a private flower for hiba
        </p>

        <button
          onClick={() => setOpened((v) => !v)}
          className="group relative rounded-full focus:outline-none"
          aria-label="Open private message"
          style={{ animation: "flowerFloat 5s ease-in-out infinite" }}
        >
          <LightRays opened={opened} />
          <div
            className="relative flex h-64 w-64 items-center justify-center rounded-full border border-pink-100/20 bg-white/5 backdrop-blur-md sm:h-80 sm:w-80"
            style={{ animation: "glowPulse 3.6s ease-in-out infinite" }}
          >
            <RealisticRose opened={opened} />
          </div>
        </button>

        <p className="mt-6 text-sm text-pink-100/65">press the flower</p>

        {opened && <SparkleBurst />}
        {opened && <HeartParticles />}

        {opened && (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden">
            <div
              className="select-none text-[18vw] font-extralight tracking-[0.35em] text-pink-100/12"
              style={{ animation: 'nameReveal 1.4s ease-out forwards' }}
            >
              HIBA
            </div>
          </div>
        )}

        {opened && (
          <div
            className="mt-10 w-full max-w-3xl rounded-[2rem] border border-pink-100/15 bg-black/25 px-6 py-6 backdrop-blur-xl sm:px-10 sm:py-8"
            style={{ animation: "fadeUp 900ms ease-out forwards, softZoom 5s ease-in-out infinite alternate" }}
          >
            <TypingMessage
              text="i love you my sweety hiba with all your states 🤍"
              onDone={() => setTypedDone(true)}
            />

            {showFinal && (
              <p
                className="mt-5 text-sm uppercase tracking-[0.4em] text-pink-100/85 sm:text-base"
                style={{ animation: "fadeUp 1s ease-out forwards, shimmer 2.2s ease-in-out infinite" }}
              >
                forever yours 🤍
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Stars() {
  const stars = React.useMemo(() => Array.from({ length: 40 }, (_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: `${2 + Math.random() * 3}px`,
    duration: `${2.5 + Math.random() * 4}s`,
    delay: `${Math.random() * 4}s`,
  })), []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            animation: `twinkle ${star.duration} ease-in-out infinite`,
            animationDelay: star.delay,
            boxShadow: '0 0 12px rgba(255,255,255,0.8)',
          }}
        />
      ))}
    </div>
  );
}

function BackgroundFlowers() {
  const items = React.useMemo(() => [
    { top: '12%', left: '8%', size: 46, duration: '8s' },
    { top: '20%', right: '11%', size: 58, duration: '10s' },
    { top: '72%', left: '10%', size: 54, duration: '9s' },
    { top: '76%', right: '14%', size: 48, duration: '11s' },
    { top: '38%', left: '6%', size: 40, duration: '7.5s' },
    { top: '42%', right: '8%', size: 42, duration: '8.5s' },
  ], []);

  return (
    <div className="pointer-events-none absolute inset-0">
      {items.map((item, i) => (
        <div key={i} className="absolute" style={{ top: item.top, left: item.left, right: item.right, animation: `drift ${item.duration} ease-in-out infinite` }}>
          <SmallFlower size={item.size} />
        </div>
      ))}
    </div>
  );
}

function SmallFlower({ size }) {
  return (
    <div className="relative opacity-70" style={{ width: size, height: size }}>
      <div className="absolute left-1/2 top-0 h-[45%] w-[26%] -translate-x-1/2 rounded-full bg-pink-200/70" />
      <div className="absolute left-1/2 bottom-0 h-[45%] w-[26%] -translate-x-1/2 rounded-full bg-fuchsia-300/60" />
      <div className="absolute left-0 top-1/2 h-[26%] w-[45%] -translate-y-1/2 rounded-full bg-rose-300/60" />
      <div className="absolute right-0 top-1/2 h-[26%] w-[45%] -translate-y-1/2 rounded-full bg-pink-300/60" />
      <div className="absolute left-1/2 top-1/2 h-[16%] w-[16%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90 shadow-[0_0_12px_rgba(255,255,255,0.55)]" />
    </div>
  );
}

function LightRays({ opened }) {
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 h-[150%] w-[150%]" style={{ opacity: opened ? 0.65 : 0.28, animation: 'raySpin 24s linear infinite' }}>
      <div className="absolute left-1/2 top-1/2 h-[90%] w-[10%] rounded-full bg-gradient-to-b from-transparent via-pink-200/30 to-transparent blur-xl" style={{ transform: 'translate(-50%, -50%) rotate(0deg)' }} />
      <div className="absolute left-1/2 top-1/2 h-[90%] w-[10%] rounded-full bg-gradient-to-b from-transparent via-fuchsia-300/25 to-transparent blur-xl" style={{ transform: 'translate(-50%, -50%) rotate(60deg)' }} />
      <div className="absolute left-1/2 top-1/2 h-[90%] w-[10%] rounded-full bg-gradient-to-b from-transparent via-rose-200/20 to-transparent blur-xl" style={{ transform: 'translate(-50%, -50%) rotate(120deg)' }} />
    </div>
  );
}

function RealisticRose({ opened }) {
  const petals = [
    { angle: -55, color: 'from-rose-200 to-pink-400', offset: opened ? -58 : -34, scale: opened ? 1.06 : 0.96 },
    { angle: -25, color: 'from-pink-200 to-fuchsia-400', offset: opened ? -66 : -38, scale: opened ? 1.08 : 0.98 },
    { angle: 10, color: 'from-fuchsia-200 to-pink-500', offset: opened ? -68 : -40, scale: opened ? 1.08 : 1 },
    { angle: 42, color: 'from-pink-200 to-rose-500', offset: opened ? -62 : -36, scale: opened ? 1.06 : 0.98 },
    { angle: 78, color: 'from-rose-100 to-fuchsia-500', offset: opened ? -54 : -30, scale: opened ? 1.04 : 0.96 },
  ];

  return (
    <div className="relative flex h-52 w-52 items-center justify-center sm:h-64 sm:w-64">
      <div className="absolute h-24 w-24 rounded-full bg-pink-300/20 blur-2xl sm:h-28 sm:w-28" />

      {petals.map((petal, i) => (
        <div
          key={i}
          className={`absolute h-28 w-16 rounded-[999px] bg-gradient-to-b ${petal.color} shadow-[0_0_20px_rgba(255,180,220,0.25)] sm:h-36 sm:w-20`}
          style={{
            transform: `rotate(${petal.angle}deg) translateY(${petal.offset}px) scale(${petal.scale})`,
            transformOrigin: 'center bottom',
            transition: 'transform 1.2s cubic-bezier(0.22, 1, 0.36, 1), filter 1.2s ease',
            filter: opened ? 'brightness(1.08)' : 'brightness(0.96)',
            borderRadius: '60% 60% 55% 55% / 82% 82% 28% 28%',
          }}
        />
      ))}

      <div
        className="absolute h-20 w-20 rounded-[55%_55%_45%_45%/65%_65%_35%_35%] bg-gradient-to-b from-pink-100 via-pink-300 to-fuchsia-500 shadow-[0_0_35px_rgba(255,170,220,0.35)] sm:h-24 sm:w-24"
        style={{ transform: opened ? 'scale(1.08) rotate(4deg)' : 'scale(1)', transition: 'transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)' }}
      />

      <div
        className="absolute h-10 w-10 rounded-full bg-white/95 shadow-[0_0_40px_rgba(255,255,255,0.65)] sm:h-12 sm:w-12"
        style={{ transform: opened ? 'scale(1.15)' : 'scale(1)', transition: 'transform 1s ease-out' }}
      />
    </div>
  );
}

function SparkleBurst() {
  const sparkles = React.useMemo(() => Array.from({ length: 28 }, (_, i) => {
    const angle = (Math.PI * 2 * i) / 28;
    const distance = 85 + Math.random() * 120;
    return {
      id: i,
      tx: `${Math.cos(angle) * distance}px`,
      ty: `${Math.sin(angle) * distance}px`,
      size: `${7 + Math.random() * 12}px`,
      delay: `${Math.random() * 0.28}s`,
      heartDelay: `${0.55 + Math.random() * 0.45}s`,
    };
  }), []);

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden">
      <div
        className="absolute h-24 w-24 rounded-full bg-pink-100/20 blur-2xl"
        style={{ animation: 'sparklePop .9s ease-out forwards' }}
      />

      {sparkles.map((sparkle) => (
        <React.Fragment key={sparkle.id}>
          <span
            className="absolute rounded-full bg-white"
            style={{
              width: sparkle.size,
              height: sparkle.size,
              ['--tx']: sparkle.tx,
              ['--ty']: sparkle.ty,
              animation: 'sparkleBurst 1.5s cubic-bezier(.19,1,.22,1) forwards',
              animationDelay: sparkle.delay,
              boxShadow: '0 0 18px rgba(255,255,255,0.95), 0 0 34px rgba(255,190,230,0.75)',
            }}
          />
          <span
            className="absolute rounded-full bg-pink-100/85 blur-[1px]"
            style={{
              width: `calc(${sparkle.size} * .55)`,
              height: `calc(${sparkle.size} * .55)`,
              ['--tx']: sparkle.tx,
              ['--ty']: sparkle.ty,
              animation: 'sparkleTrail 1.15s ease-out forwards',
              animationDelay: sparkle.delay,
              boxShadow: '0 0 14px rgba(255,210,235,0.7)',
            }}
          />
          <span
            className="absolute text-pink-50"
            style={{
              fontSize: `calc(${sparkle.size} * 1.15)`,
              ['--tx']: sparkle.tx,
              ['--ty']: sparkle.ty,
              animation: 'miniHeartRise .9s ease-out forwards',
              animationDelay: sparkle.heartDelay,
              transform: `translate(${sparkle.tx}, ${sparkle.ty})`,
              textShadow: '0 0 14px rgba(255,220,240,0.85)',
            }}
          >
            🤍
          </span>
        </React.Fragment>
      ))}
    </div>
  );
}

function HeartParticles() {
  const hearts = React.useMemo(() => Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${8 + Math.random() * 84}%`,
    delay: `${Math.random() * 2.5}s`,
    duration: `${2.8 + Math.random() * 2.5}s`,
    size: `${16 + Math.random() * 18}px`,
  })), []);

  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {hearts.map((heart) => (
        <span key={heart.id} className="absolute bottom-[12%] text-pink-50" style={{ left: heart.left, fontSize: heart.size, animation: `heartRise ${heart.duration} ease-out infinite`, animationDelay: heart.delay, textShadow: '0 0 16px rgba(255,220,240,0.55)' }}>🤍</span>
      ))}
    </div>
  );
}

function TypingMessage({ text, onDone }) {
  const [displayed, setDisplayed] = React.useState('');

  React.useEffect(() => {
    let index = 0;
    setDisplayed('');
    const timer = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) { clearInterval(timer); onDone?.(); }
    }, 42);
    return () => clearInterval(timer);
  }, [text, onDone]);

  return (
    <p className="min-h-[72px] text-xl font-light leading-relaxed text-pink-50 sm:min-h-[96px] sm:text-3xl">
      {displayed}
      <span className="ml-1 inline-block animate-pulse text-pink-100/70">|</span>
    </p>
  );
}
