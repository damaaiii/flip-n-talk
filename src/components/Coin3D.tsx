import React from 'react';
import {Crown, MoonStar} from 'lucide-react';

interface Coin3DProps {
  side: 'HEADS' | 'TAILS' | null;
  isFlipping: boolean;
  spinDegrees: number;
  player1Name: string;
  player2Name: string;
  onFlip: () => void;
  disabled?: boolean;
}

export const Coin3D: React.FC<Coin3DProps> = ({
  side,
  isFlipping,
  spinDegrees,
  player1Name,
  player2Name,
  onFlip,
  disabled,
}) => {
  return (
    <div className="flex flex-col items-center">
      <div className="coin-scene relative flex items-center justify-center my-2">
        <div
          className={`absolute -bottom-3 h-4 w-40 rounded-full bg-ink/30 blur-[2px] transition-transform duration-500 ${
            isFlipping ? 'scale-75 opacity-60' : 'scale-100 opacity-100'
          }`}
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={onFlip}
          disabled={isFlipping || disabled}
          aria-label="Lempar koin virtual"
          className="coin-body relative h-44 w-44 sm:h-48 sm:w-48 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-hpink rounded-full disabled:cursor-wait"
          style={{
            transform: `rotateY(${spinDegrees}deg) scale(${isFlipping ? 1.09 : 1})`,
            transition: isFlipping
              ? 'transform 1850ms cubic-bezier(0.22, 1, 0.36, 1)'
              : 'transform 220ms ease',
          }}
        >
          {/* HEADS FACE (Player 1 - Electric Yellow + Hot Pink) */}
          <div className="coin-face absolute inset-0 rounded-full border-[4.5px] border-ink bg-eyellow shadow-[0_9px_0_#171717] flex flex-col items-center justify-center p-4">
            <div className="absolute inset-2.5 rounded-full border-[2.5px] border-dashed border-ink/50 pointer-events-none" />
            <div className="w-12 h-12 rounded-2xl bg-hpink border-[2.5px] border-ink flex items-center justify-center mb-1.5 shadow-[3px_3px_0_#171717]">
              <Crown className="w-6 h-6 text-white" />
            </div>
            <span className="font-display text-xl font-extrabold tracking-wider text-ink">
              HEADS
            </span>
            <span className="mt-0.5 max-w-[125px] truncate text-xs font-extrabold text-ink">
              {player1Name}
            </span>
          </div>

          {/* TAILS FACE (Player 2 - Electric Blue + Neon Mint) */}
          <div className="coin-face coin-face-tails absolute inset-0 rounded-full border-[4.5px] border-ink bg-eblue shadow-[0_9px_0_#171717] flex flex-col items-center justify-center p-4">
            <div className="absolute inset-2.5 rounded-full border-[2.5px] border-dashed border-white/60 pointer-events-none" />
            <div className="w-12 h-12 rounded-2xl bg-nmint border-[2.5px] border-ink flex items-center justify-center mb-1.5 shadow-[3px_3px_0_#171717]">
              <MoonStar className="w-6 h-6 text-ink" />
            </div>
            <span className="font-display text-xl font-extrabold tracking-wider text-white">
              TAILS
            </span>
            <span className="mt-0.5 max-w-[125px] truncate text-xs font-extrabold text-white">
              {player2Name}
            </span>
          </div>
        </button>
      </div>

      {/* Result Banner */}
      <div className="mt-4 min-h-[58px] flex flex-col items-center justify-center text-center">
        {isFlipping ? (
          <p className="font-hand text-2xl text-borange font-bold animate-pulse">
            Koin lagi berputar... siapa yang kena ya?
          </p>
        ) : side ? (
          <div className="animate-pop-in flex flex-col items-center">
            <p className="text-xs font-extrabold tracking-widest text-ink/75 uppercase">
              Hasil Koin: {side}
            </p>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-ink mt-1">
              Giliran{' '}
              <span
                className="px-3 py-0.5 rounded-xl border-[2.5px] border-ink inline-block shadow-[3px_3px_0_#171717]"
                style={{
                  backgroundColor: side === 'HEADS' ? '#FFE600' : '#2676FF',
                  color: side === 'HEADS' ? '#171717' : '#FFFFFF',
                }}
              >
                {side === 'HEADS' ? player1Name : player2Name}
              </span>
            </p>
          </div>
        ) : (
          <p className="font-hand text-2xl text-ink/85 font-bold">
            Klik koin atau tekan tombol buat lempar!
          </p>
        )}
      </div>
    </div>
  );
};
