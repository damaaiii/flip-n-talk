import React, {useEffect, useRef, useState} from 'react';

export const StickerStar: React.FC<{
  className?: string;
  fill?: string;
}> = ({className = 'w-10 h-10', fill = '#FFE600'}) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M32 4 L39.5 22.5 L59 24.5 L44 37.5 L48.5 57 L32 46.5 L15.5 57 L20 37.5 L5 24.5 L24.5 22.5 Z"
      fill={fill}
      stroke="#171717"
      strokeWidth="3.8"
      strokeLinejoin="round"
    />
    <circle cx="26" cy="28" r="2.5" fill="#171717" />
    <circle cx="38" cy="28" r="2.5" fill="#171717" />
    <path
      d="M27 34 Q32 39 37 34"
      stroke="#171717"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
  </svg>
);

export const StickerHeart: React.FC<{
  className?: string;
  fill?: string;
}> = ({className = 'w-10 h-10', fill = '#FF4EB8'}) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M32 54 C32 54 8 38 8 21 C8 12.5 14.5 7 22 7 C27 7 30.5 9.8 32 13.5 C33.5 9.8 37 7 42 7 C49.5 7 56 12.5 56 21 C56 38 32 54 32 54 Z"
      fill={fill}
      stroke="#171717"
      strokeWidth="3.8"
      strokeLinejoin="round"
    />
    <path
      d="M16 18 C16 14 19 12 22 12"
      stroke="#FFFFFF"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
  </svg>
);

export const StickerSmiley: React.FC<{
  className?: string;
  fill?: string;
}> = ({className = 'w-11 h-11', fill = '#FFE600'}) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle
      cx="32"
      cy="32"
      r="26"
      fill={fill}
      stroke="#171717"
      strokeWidth="3.8"
    />
    <ellipse cx="22" cy="26" rx="3.2" ry="4.8" fill="#171717" />
    <ellipse cx="42" cy="26" rx="3.2" ry="4.8" fill="#171717" />
    <path
      d="M20 37 C23 45 41 45 44 37"
      stroke="#171717"
      strokeWidth="3.8"
      strokeLinecap="round"
    />
    <circle cx="15" cy="34" r="3.4" fill="#FF4EB8" />
    <circle cx="49" cy="34" r="3.4" fill="#FF4EB8" />
  </svg>
);

export const StickerFlower: React.FC<{
  className?: string;
  petalColor?: string;
  centerColor?: string;
}> = ({
  className = 'w-12 h-12',
  petalColor = '#FF4EB8',
  centerColor = '#FFE600',
}) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    {[0, 60, 120, 180, 240, 300].map((deg) => (
      <ellipse
        key={deg}
        cx="32"
        cy="16"
        rx="9"
        ry="12"
        fill={petalColor}
        stroke="#171717"
        strokeWidth="3.2"
        transform={`rotate(${deg} 32 32)`}
      />
    ))}
    <circle
      cx="32"
      cy="32"
      r="10"
      fill={centerColor}
      stroke="#171717"
      strokeWidth="3.2"
    />
  </svg>
);

export const StickerSun: React.FC<{className?: string}> = ({
  className = 'w-14 h-14',
}) => (
  <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
      <line
        key={deg}
        x1="36"
        y1="6"
        x2="36"
        y2="14"
        stroke="#171717"
        strokeWidth="3.8"
        strokeLinecap="round"
        transform={`rotate(${deg} 36 36)`}
      />
    ))}
    <circle
      cx="36"
      cy="36"
      r="16"
      fill="#FFE600"
      stroke="#171717"
      strokeWidth="3.8"
    />
  </svg>
);

export const StickerCloud: React.FC<{
  className?: string;
  fill?: string;
}> = ({className = 'w-16 h-10', fill = '#FFFFFF'}) => (
  <svg viewBox="0 0 88 52" fill="none" className={className} aria-hidden="true">
    <path
      d="M20 44 H68 C76 44 82 38 82 30 C82 23 76 17 69 17 C67 9 59 4 50 4 C41 4 33 10 31 18 C29 17 27 17 25 17 C15 17 8 24 8 33 C8 39 13 44 20 44 Z"
      fill={fill}
      stroke="#171717"
      strokeWidth="3.8"
      strokeLinejoin="round"
    />
  </svg>
);

export const DoodleQuestionMark: React.FC<{
  className?: string;
  fill?: string;
}> = ({className = 'w-10 h-14', fill = '#FF3B30'}) => (
  <svg viewBox="0 0 48 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 20 C12 10 20 6 27 6 C35 6 40 11 40 18 C40 26 28 29 25 36 L25 42"
      stroke="#171717"
      strokeWidth="10"
      strokeLinecap="round"
    />
    <path
      d="M12 20 C12 10 20 6 27 6 C35 6 40 11 40 18 C40 26 28 29 25 36 L25 42"
      stroke={fill}
      strokeWidth="5"
      strokeLinecap="round"
    />
    <circle
      cx="25"
      cy="53"
      r="5"
      fill={fill}
      stroke="#171717"
      strokeWidth="3"
    />
  </svg>
);

export const DoodleCurvedArrow: React.FC<{className?: string}> = ({
  className = 'w-14 h-10',
}) => (
  <svg viewBox="0 0 80 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M6 34 C22 10 52 10 68 24"
      stroke="#171717"
      strokeWidth="3.8"
      strokeLinecap="round"
      strokeDasharray="6 5"
    />
    <path
      d="M58 26 L70 26 L66 14"
      stroke="#171717"
      strokeWidth="3.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CHAR1_QUIPS = [
  'EH, SERIUS?!',
  'JAWAB JUJUR!',
  'AWAS KENA!',
  'NGOBROL YUK!',
];

const CHAR2_QUIPS = [
  'GILIRAN KAMU!',
  'TEBAK DULU!',
  'NO SKIP YA!',
  'SERU BANGET!',
];

interface InteractivePlayersProps {
  className?: string;
  onChatBubbleClick?: () => void;
  onCoinClick?: () => void;
  onCharacterTap?: (charIndex: 1 | 2) => void;
}

export const TwoPlayersIllustration: React.FC<InteractivePlayersProps> = ({
  className = 'w-full max-w-md',
  onChatBubbleClick,
  onCoinClick,
  onCharacterTap,
}) => {
  const [mood1, setMood1] = useState(0);
  const [mood2, setMood2] = useState(0);
  const [pop1, setPop1] = useState(false);
  const [pop2, setPop2] = useState(false);

  const tapChar1 = () => {
    setMood1((m) => (m + 1) % CHAR1_QUIPS.length);
    setPop1(true);
    onCharacterTap?.(1);
    setTimeout(() => setPop1(false), 260);
  };

  const tapChar2 = () => {
    setMood2((m) => (m + 1) % CHAR2_QUIPS.length);
    setPop2(true);
    onCharacterTap?.(2);
    setTimeout(() => setPop2(false), 260);
  };

  return (
    <div className={`relative select-none ${className}`}>
      <svg
        viewBox="0 0 420 280"
        fill="none"
        className="w-full h-auto drop-shadow-[6px_6px_0_#171717]"
        role="img"
        aria-label="Dua karakter ilustrasi interaktif. Sentuh karakter untuk ubah ekspresi atau klik gelembung obrolan."
      >
        {/* Bold High-Contrast Stage Card */}
        <rect
          x="26"
          y="26"
          width="368"
          height="228"
          rx="30"
          fill="#FFFFFF"
          stroke="#171717"
          strokeWidth="4.5"
        />
        {/* Electric Stripes Top Band */}
        <path
          d="M28 56 Q120 34 210 56 Q300 78 392 52 L392 226 Q392 252 366 252 L54 252 Q28 252 28 226 Z"
          fill="#00DDAA"
          opacity="0.35"
        />
        {/* Bright Geometric Sun & Zigzag */}
        <circle cx="352" cy="74" r="20" fill="#FFE600" stroke="#171717" strokeWidth="3.5" />
        <path
          d="M48 214 L70 194 L92 214 L114 194 L136 214"
          stroke="#713BFF"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* CHARACTER 1 (Clickable!) */}
        <g
          transform={`translate(66, 94) ${pop1 ? 'scale(1.06)' : 'scale(1)'}`}
          onClick={tapChar1}
          className="cursor-pointer"
          style={{transformOrigin: '56px 90px', transition: 'transform 180ms ease'}}
        >
          <path
            d="M8 156 C8 112 32 96 56 96 C80 96 104 112 104 156"
            fill="#FF3B30"
            stroke="#171717"
            strokeWidth="4.5"
          />
          <circle cx="56" cy="54" r="39" fill="#171717" />
          <circle
            cx="56"
            cy="58"
            r="32"
            fill="#FFE600"
            stroke="#171717"
            strokeWidth="4.5"
          />
          <path
            d="M26 48 Q42 26 58 36 Q72 26 86 48 Q70 38 56 42 Q40 38 26 48 Z"
            fill="#171717"
          />
          {/* Dynamic Eyes */}
          {mood1 % 2 === 0 ? (
            <>
              <circle cx="45" cy="59" r="3.8" fill="#171717" />
              <circle cx="67" cy="59" r="3.8" fill="#171717" />
            </>
          ) : (
            <>
              <path d="M40 59 Q45 53 50 59" stroke="#171717" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="67" cy="59" r="4" fill="#171717" />
            </>
          )}
          <circle cx="37" cy="68" r="5" fill="#FF4EB8" />
          <circle cx="75" cy="68" r="5" fill="#FF4EB8" />
          {/* Dynamic Mouth */}
          {mood1 === 0 && (
            <path d="M47 71 Q56 81 66 71" stroke="#171717" strokeWidth="3.5" strokeLinecap="round" />
          )}
          {mood1 === 1 && (
            <ellipse cx="56" cy="74" rx="6" ry="5" fill="#FF3B30" stroke="#171717" strokeWidth="3" />
          )}
          {mood1 === 2 && (
            <path d="M46 73 L66 71" stroke="#171717" strokeWidth="3.8" strokeLinecap="round" />
          )}
          {mood1 === 3 && (
            <path d="M45 70 Q56 84 67 70 Z" fill="#FFFFFF" stroke="#171717" strokeWidth="3" />
          )}

          {/* Question Card in hand */}
          <rect
            x="78"
            y="96"
            width="38"
            height="48"
            rx="9"
            fill="#FF4EB8"
            stroke="#171717"
            strokeWidth="3.8"
            transform="rotate(10 97 120)"
          />
          <text
            x="97"
            y="128"
            textAnchor="middle"
            fontWeight="900"
            fontSize="22"
            fill="#FFFFFF"
            transform="rotate(10 97 120)"
          >
            ?
          </text>
        </g>

        {/* CHARACTER 2 (Clickable!) */}
        <g
          transform={`translate(244, 94) ${pop2 ? 'scale(1.06)' : 'scale(1)'}`}
          onClick={tapChar2}
          className="cursor-pointer"
          style={{transformOrigin: '56px 90px', transition: 'transform 180ms ease'}}
        >
          <path
            d="M8 156 C8 112 32 96 56 96 C80 96 104 112 104 156"
            fill="#2676FF"
            stroke="#171717"
            strokeWidth="4.5"
          />
          <circle cx="32" cy="36" r="16" fill="#713BFF" stroke="#171717" strokeWidth="3.5" />
          <circle cx="56" cy="25" r="18" fill="#713BFF" stroke="#171717" strokeWidth="3.5" />
          <circle cx="80" cy="36" r="16" fill="#713BFF" stroke="#171717" strokeWidth="3.5" />
          <circle
            cx="56"
            cy="58"
            r="32"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth="4.5"
          />
          <rect x="33" y="49" width="19" height="15" rx="5" fill="#00DDAA" fillOpacity="0.35" stroke="#171717" strokeWidth="3.2" />
          <rect x="60" y="49" width="19" height="15" rx="5" fill="#00DDAA" fillOpacity="0.35" stroke="#171717" strokeWidth="3.2" />
          <line x1="52" y1="56" x2="60" y2="56" stroke="#171717" strokeWidth="3.2" />
          {mood2 % 2 === 0 ? (
            <>
              <circle cx="42.5" cy="56.5" r="3" fill="#171717" />
              <circle cx="69.5" cy="56.5" r="3" fill="#171717" />
            </>
          ) : (
            <>
              <circle cx="42.5" cy="55" r="3.5" fill="#713BFF" />
              <path d="M64 57 Q69.5 52 75 57" stroke="#171717" strokeWidth="3" strokeLinecap="round" />
            </>
          )}
          {mood2 % 2 === 0 ? (
            <path d="M46 73 Q56 82 66 73" stroke="#171717" strokeWidth="3.5" strokeLinecap="round" />
          ) : (
            <path d="M44 72 Q56 85 68 72 Z" fill="#FFE600" stroke="#171717" strokeWidth="3" />
          )}
        </g>

        {/* CLICKABLE CHAT BUBBLE LEFT -> Opens Random Question */}
        <g
          transform="translate(46, 38)"
          onClick={onChatBubbleClick}
          className="cursor-pointer"
        >
          <rect
            x="0"
            y="0"
            width="124"
            height="38"
            rx="14"
            fill="#FF4EB8"
            stroke="#171717"
            strokeWidth="3.5"
          />
          <path
            d="M28 38 L22 49 L42 38"
            fill="#FF4EB8"
            stroke="#171717"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <text
            x="62"
            y="24"
            textAnchor="middle"
            fontWeight="900"
            fontSize="12"
            fill="#FFFFFF"
          >
            {CHAR1_QUIPS[mood1]}
          </text>
        </g>

        {/* CLICKABLE CHAT BUBBLE RIGHT -> Opens Random Question */}
        <g
          transform="translate(244, 40)"
          onClick={onChatBubbleClick}
          className="cursor-pointer"
        >
          <rect
            x="0"
            y="0"
            width="126"
            height="38"
            rx="14"
            fill="#FFE600"
            stroke="#171717"
            strokeWidth="3.5"
          />
          <path
            d="M84 38 L92 49 L70 38"
            fill="#FFE600"
            stroke="#171717"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <text
            x="63"
            y="24"
            textAnchor="middle"
            fontWeight="900"
            fontSize="12"
            fill="#171717"
          >
            {CHAR2_QUIPS[mood2]}
          </text>
        </g>

        {/* CLICKABLE CENTER COIN -> Opens FLIP & TALK */}
        <g
          onClick={onCoinClick}
          className="cursor-pointer"
        >
          <circle
            cx="210"
            cy="132"
            r="25"
            fill="#FF7A00"
            stroke="#171717"
            strokeWidth="4"
          />
          <circle
            cx="210"
            cy="132"
            r="18"
            fill="#FFE600"
            stroke="#171717"
            strokeWidth="2.5"
            strokeDasharray="4 3"
          />
          <text
            x="210"
            y="137"
            textAnchor="middle"
            fontWeight="900"
            fontSize="14"
            fill="#171717"
          >
            FLIP
          </text>
        </g>
      </svg>
      <p className="mt-1.5 text-center text-[11px] font-extrabold text-ink/75">
        Sentuh karakter, gelembung chat, atau koin untuk interaksi!
      </p>
    </div>
  );
};

export const RippedPaperDivider: React.FC<{
  fill?: string;
  className?: string;
}> = ({fill = '#FFFFFF', className = 'w-full h-6'}) => (
  <svg
    viewBox="0 0 1200 32"
    preserveAspectRatio="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M0 16 L30 6 L65 20 L105 8 L145 22 L190 5 L235 19 L280 9 L325 24 L375 7 L420 20 L465 9 L510 23 L560 6 L605 21 L655 8 L705 22 L755 6 L805 20 L855 7 L905 23 L955 9 L1005 21 L1055 6 L1105 19 L1155 8 L1200 18 L1200 32 L0 32 Z"
      fill={fill}
    />
  </svg>
);

export const ConfettiBurst: React.FC<{active: boolean}> = ({active}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const prefersReduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.classList.contains('reduce-motion');
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = [
      '#FFE600',
      '#FF3B30',
      '#713BFF',
      '#FF4EB8',
      '#2676FF',
      '#00DDAA',
      '#FF7A00',
    ];

    const pieces = Array.from({length: 105}, (_, i) => ({
      x: canvas.width * (0.2 + Math.random() * 0.6),
      y: canvas.height * 0.28 + (Math.random() - 0.5) * 60,
      vx: (Math.random() - 0.5) * 15,
      vy: -Math.random() * 14 - 4,
      size: 7 + Math.random() * 8,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.26,
      color: colors[i % colors.length],
      shape: i % 3,
      life: 1,
    }));

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35;
        p.vx *= 0.99;
        p.rot += p.vRot;
        p.life -= 0.008;
        if (p.life > 0 && p.y < canvas.height + 40) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          if (p.shape === 0) {
            ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
          } else if (p.shape === 1) {
            ctx.beginPath();
            ctx.arc(0, 0, p.size / 2.3, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.moveTo(0, -p.size / 2);
            ctx.lineTo(p.size / 2, p.size / 2);
            ctx.lineTo(-p.size / 2, p.size / 2);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();
        }
      }
      if (alive) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-50"
      aria-hidden="true"
    />
  );
};
