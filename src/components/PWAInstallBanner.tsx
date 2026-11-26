import React, {useState} from 'react';
import {Download, Share, PlusSquare, X, CheckCircle2, Info} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'prominent' | 'settings';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'prominent',
}) => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [showUnsupportedInfo, setShowUnsupportedInfo] = useState(false);

  if (isInstalled) {
    if (variant === 'settings') {
      return (
        <div className="flex items-center gap-2.5 rounded-2xl border-[2.5px] border-ink bg-nmint px-4 py-3 text-sm font-extrabold text-ink">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>BETWEEN US sudah berjalan sebagai aplikasi ter-install.</span>
        </div>
      );
    }
    return null;
  }

  if (!isInstallable && !isIOS && variant !== 'settings') {
    return null;
  }

  const handleAction = async () => {
    if (isInstallable) {
      await install();
    } else if (isIOS) {
      setShowIOSGuide(true);
    } else {
      setShowUnsupportedInfo((prev) => !prev);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleAction}
        className="game-btn inline-flex items-center justify-center gap-2.5 min-h-[48px] px-5 py-3 rounded-2xl bg-nmint text-ink font-display font-extrabold text-sm sm:text-base cursor-pointer whitespace-nowrap"
      >
        <Download className="w-5 h-5 shrink-0" />
        <span>INSTALL BETWEEN US</span>
      </button>

      {variant === 'settings' && !isInstallable && !isIOS && showUnsupportedInfo && (
        <div className="mt-3 rounded-2xl border-[2.5px] border-ink bg-white p-4 text-xs sm:text-sm text-ink leading-relaxed">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 mt-0.5 shrink-0 text-upurple" />
            <div>
              <p className="font-extrabold">Belum bisa memunculkan pop-up install otomatis</p>
              <p className="mt-1 font-medium">
                Browser saat ini belum mengirim izin instalasi otomatis (biasanya karena browser belum mendukung <code className="font-mono">beforeinstallprompt</code>, sedang dibuka dalam mode pratinjau/iframe, atau belum diakses lewat HTTPS langsung). Buka tautan aplikasi langsung di Chrome/Edge Android/Desktop atau Safari iOS untuk menambahkannya ke layar utama.
              </p>
            </div>
          </div>
        </div>
      )}

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
        >
          <div className="game-card-lg animate-pop-in w-full max-w-md rounded-3xl bg-white p-6 text-ink">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-hand text-xl font-bold text-upurple">
                  Pengguna iPhone &amp; iPad
                </span>
                <h3
                  id="ios-install-title"
                  className="font-display text-2xl font-extrabold text-ink mt-0.5"
                >
                  Pasang BETWEEN US di Home Screen
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Tutup panduan instalasi"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border-2 border-ink bg-eyellow cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ol className="mt-5 space-y-3 text-sm font-semibold">
              <li className="flex items-start gap-3 rounded-2xl border-2 border-ink bg-eyellow/45 p-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-eyellow font-display font-extrabold">
                  1
                </span>
                <div>
                  Ketuk tombol{' '}
                  <strong className="inline-flex items-center gap-1 font-extrabold">
                    Share <Share className="w-4 h-4 inline" />
                  </strong>{' '}
                  di bar bawah atau atas Safari.
                </div>
              </li>
              <li className="flex items-start gap-3 rounded-2xl border-2 border-ink bg-hpink/35 p-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-hpink font-display font-extrabold">
                  2
                </span>
                <div>
                  Gulir ke bawah lalu pilih{' '}
                  <strong className="inline-flex items-center gap-1 font-extrabold">
                    Add to Home Screen <PlusSquare className="w-4 h-4 inline" />
                  </strong>
                  .
                </div>
              </li>
              <li className="flex items-start gap-3 rounded-2xl border-2 border-ink bg-nmint/40 p-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-nmint font-display font-extrabold">
                  3
                </span>
                <div>
                  Ketuk <strong>Add</strong>. Setelah itu BETWEEN US bisa dibuka langsung dari layar utama, bahkan saat offline!
                </div>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="game-btn mt-5 w-full min-h-[48px] rounded-2xl bg-upurple text-white font-display font-extrabold text-base cursor-pointer"
            >
              OKE, PAHAM!
            </button>
          </div>
        </div>
      )}
    </>
  );
};
