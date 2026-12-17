import {ArrowRight, Camera, Mail, Moon, RotateCcw, Sun, Upload} from 'lucide-react';
import {ChangeEvent, useRef} from 'react';
import {initialPortfolioData} from '../data/portfolioData';
import {ProfileInfo} from '../types/portfolio';
import {readFileAsDataUrl} from '../utils/storage';

interface HeroSectionProps {
  profile: ProfileInfo;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onUpdateProfilePhoto: (photoUrl: string | null) => void;
  hasCustomEdits: boolean;
  onResetAllEdits: () => void;
}

export default function HeroSection({
  profile,
  theme,
  onToggleTheme,
  onUpdateProfilePhoto,
  hasCustomEdits,
  onResetAllEdits,
}: HeroSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const dataUrl = await readFileAsDataUrl(file);
    onUpdateProfilePhoto(dataUrl);
    e.target.value = '';
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-gradient-to-b from-white via-slate-50 to-slate-100/70 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900/60"
    >
      {/* Subtle architectural radial glow in Soft Blue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-blue-100/60 dark:bg-blue-950/30 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        {/* Subtle inline workspace utility strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
            <span>{profile.institution}</span>
            <span aria-hidden="true">·</span>
            <span>{profile.department}</span>
            <span aria-hidden="true">·</span>
            <span>{profile.academicStatus}</span>
          </div>

          <div className="flex items-center gap-3">
            {hasCustomEdits && (
              <button
                type="button"
                onClick={onResetAllEdits}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#0B1E3D] dark:hover:text-white border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Saved Edits</span>
              </button>
            )}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-[#0B1E3D] dark:hover:text-white border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-blue-600" />
                  <span>Dark Mode</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-blue-400" />
                  <span>Light Mode</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Brand Identity & Introduction */}
          <div className="lg:col-span-7 flex flex-col justify-center animate-fade-in-up">
            <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-3">
              {profile.professionalTitle}
            </p>

            <h1
              className="font-display font-extrabold tracking-tight text-[#0B1E3D] dark:text-white leading-[1.08] mb-5"
              style={{fontSize: 'clamp(2.35rem, 4.2vw, 3.75rem)', textWrap: 'balance'}}
            >
              {profile.fullName}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mb-8">
              {profile.heroSummary}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B1E3D] hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B1E3D] dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-blue-600 dark:hover:border-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Contact Me</span>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-3 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
              >
                LinkedIn Profile
              </a>
            </div>
          </div>

          {/* Right Column: Portrait Photo Frame */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center">
            <div className="group relative w-full max-w-[380px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0B1E3D] text-white flex flex-col p-4 sm:p-5 shadow-md transition-all duration-300 hover:border-blue-400/70 dark:hover:border-blue-500/70 hover:shadow-lg">
              {profile.profilePhotoUrl ? (
                <div className="relative w-full aspect-[3/4] overflow-hidden rounded-xl bg-slate-950/30 ring-1 ring-white/10">
                  <img
                    src={profile.profilePhotoUrl}
                    alt={`${profile.fullName} portrait`}
                    referrerPolicy="no-referrer"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                </div>
              ) : (
                /* Fallback Monogram Placeholder */
                <div className="relative z-10 w-full aspect-[3/4] flex flex-col items-center justify-center text-center py-6">
                  <div
                    aria-hidden="true"
                    className="w-28 h-28 rounded-full border border-blue-400/40 bg-gradient-to-br from-blue-500/20 to-slate-900/60 flex items-center justify-center mb-5"
                  >
                    <span className="font-display text-3xl font-bold tracking-wider text-white">
                      {profile.initials}
                    </span>
                  </div>
                  <p className="font-display text-lg font-semibold text-white">
                    Profile Photo Placeholder
                  </p>
                </div>
              )}

              {/* Upload / Replace Controls */}
              <div className="relative z-10 flex items-center justify-between gap-2 pt-4">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                  aria-label="Upload profile photo"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#0B1E3D] bg-white hover:bg-blue-50 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  {profile.profilePhotoUrl ? (
                    <>
                      <Camera className="w-3.5 h-3.5 text-blue-700" />
                      <span>Replace Photo</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-3.5 h-3.5 text-blue-700" />
                      <span>Upload Photo</span>
                    </>
                  )}
                </button>

                {profile.profilePhotoUrl !== initialPortfolioData.profile.profilePhotoUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateProfilePhoto(initialPortfolioData.profile.profilePhotoUrl)
                    }
                    aria-label="Restore original profile photo"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-slate-900/80 hover:bg-slate-900 border border-white/20 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Restore</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Identity Summary Strip Below Split */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              Academic Program
            </p>
            <p className="text-sm font-semibold text-[#0B1E3D] dark:text-white">
              BSc in CIS ({profile.academicStatus})
            </p>
          </div>
          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              Current Institution
            </p>
            <p className="text-sm font-semibold text-[#0B1E3D] dark:text-white">
              {profile.institution}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              Current Location
            </p>
            <p className="text-sm font-semibold text-[#0B1E3D] dark:text-white">
              {profile.currentLocation}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              Hometown
            </p>
            <p className="text-sm font-semibold text-[#0B1E3D] dark:text-white">
              {profile.hometown}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
