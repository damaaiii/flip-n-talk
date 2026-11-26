import React, {useState} from 'react';
import {ArrowRight, Users} from 'lucide-react';
import {PlayersConfig} from '../types';
import {StickerHeart, StickerStar, StickerSmiley} from '../components/Decorations';

interface PlayerSetupPageProps {
  players: PlayersConfig;
  onSavePlayers: (players: PlayersConfig) => void;
  onBack?: () => void;
}

export const PlayerSetupPage: React.FC<PlayerSetupPageProps> = ({
  players,
  onSavePlayers,
  onBack,
}) => {
  const [p1, setP1] = useState(players.player1);
  const [p2, setP2] = useState(players.player2);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed1 = p1.trim();
    const trimmed2 = p2.trim();
    if (!trimmed1 || !trimmed2) {
      setError('Isi dulu nama kedua pemain ya biar gilirannya jelas!');
      return;
    }
    setError('');
    onSavePlayers({player1: trimmed1, player2: trimmed2});
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="relative text-center mb-8">
        <div className="inline-flex items-center gap-2 rounded-xl border-[2.5px] border-ink bg-eyellow px-3.5 py-1 text-xs font-extrabold text-ink shadow-[4px_4px_0_#171717] -rotate-2 mb-3">
          <Users className="w-4 h-4" />
          <span>PERSIAPAN PEMAIN</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-ink text-balance">
          WHO&apos;S PLAYING?
        </h1>
        <p className="mt-2 font-serif italic text-lg sm:text-xl text-ink/85 font-semibold">
          Masukkan nama kalian sebelum mulai!
        </p>

        <StickerStar
          className="hidden sm:block w-12 h-12 absolute -top-2 left-8 -rotate-12 animate-float-slow"
          fill="#FFE600"
        />
        <StickerHeart
          className="hidden sm:block w-11 h-11 absolute top-2 right-10 rotate-12 animate-wiggle"
          fill="#FF4EB8"
        />
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Player 1 Panel: Electric Yellow + Hot Pink */}
          <div className="game-card-lg relative rounded-[30px] bg-eyellow p-6 sm:p-7 text-ink">
            <div
              className="washi-tape absolute -top-3 left-8 h-6 w-20 -rotate-3 bg-hpink"
              aria-hidden="true"
            />
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="font-hand text-2xl font-bold text-ink">
                Pemain Pertama
              </span>
              <span className="rounded-xl border-2 border-ink bg-hpink px-3 py-1 text-xs font-extrabold text-ink">
                SISI HEADS
              </span>
            </div>

            <label
              htmlFor="player-1-input"
              className="block text-xs font-extrabold uppercase tracking-wider text-ink/80 mb-2"
            >
              Nama panggilan kamu
            </label>
            <input
              id="player-1-input"
              type="text"
              maxLength={24}
              value={p1}
              onChange={(e) => setP1(e.target.value)}
              placeholder="Ketik nama pemain 1..."
              className="w-full min-h-[54px] rounded-2xl border-[3px] border-ink bg-white px-4 py-3 font-display text-lg font-extrabold text-ink placeholder:text-ink/40 focus:outline-none focus:ring-4 focus:ring-upurple"
            />
            <p className="mt-3 text-xs font-bold text-ink/85">
              Kalau koin berhenti di <strong>HEADS</strong>, giliran kamu duluan!
            </p>
          </div>

          {/* Player 2 Panel: Electric Blue + Neon Mint */}
          <div className="game-card-lg relative rounded-[30px] bg-eblue p-6 sm:p-7 text-white">
            <div
              className="washi-tape absolute -top-3 right-8 h-6 w-20 rotate-3 bg-nmint"
              aria-hidden="true"
            />
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="font-hand text-2xl font-bold text-eyellow">
                Pemain Kedua
              </span>
              <span className="rounded-xl border-2 border-ink bg-nmint px-3 py-1 text-xs font-extrabold text-ink">
                SISI TAILS
              </span>
            </div>

            <label
              htmlFor="player-2-input"
              className="block text-xs font-extrabold uppercase tracking-wider text-white/90 mb-2"
            >
              Nama panggilan pasangan
            </label>
            <input
              id="player-2-input"
              type="text"
              maxLength={24}
              value={p2}
              onChange={(e) => setP2(e.target.value)}
              placeholder="Ketik nama pemain 2..."
              className="w-full min-h-[54px] rounded-2xl border-[3px] border-ink bg-white px-4 py-3 font-display text-lg font-extrabold text-ink placeholder:text-ink/40 focus:outline-none focus:ring-4 focus:ring-eyellow"
            />
            <p className="mt-3 text-xs font-bold text-white/90">
              Kalau koin berhenti di <strong>TAILS</strong>, waktunya kamu jawab!
            </p>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-2xl border-[2.5px] border-ink bg-cred px-4 py-3 text-center text-sm font-extrabold text-white"
          >
            {error}
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="submit"
            className="game-btn w-full sm:w-auto min-h-[56px] px-8 py-3.5 rounded-2xl bg-upurple text-white font-display font-extrabold text-lg flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
          >
            <span>MULAI PERMAINAN</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="game-btn w-full sm:w-auto min-h-[56px] px-6 py-3.5 rounded-2xl bg-white text-ink font-display font-extrabold text-sm cursor-pointer whitespace-nowrap"
            >
              Kembali
            </button>
          )}
        </div>

        <div className="flex items-center justify-center gap-2 text-xs font-bold text-ink/75 pt-2">
          <StickerSmiley className="w-6 h-6 shrink-0" />
          <span>
            Nama disimpan secara lokal di perangkat ini dan bisa diganti kapan aja.
          </span>
        </div>
      </form>
    </section>
  );
};
