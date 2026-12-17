import {ArrowUp, BookOpenCheck, X} from 'lucide-react';
import {useState} from 'react';
import {ProfileInfo} from '../types/portfolio';

interface FooterProps {
  profile: ProfileInfo;
}

export default function Footer({profile}: FooterProps) {
  const [guideOpen, setGuideOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <footer className="bg-[#0B1E3D] text-slate-200 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/15">
          <div>
            <p className="font-display text-lg font-bold text-white">
              {profile.fullName}
            </p>
            <p className="text-xs text-blue-200/80 mt-1">
              {profile.degree} · {profile.institution}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-blue-100/90"
          >
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#education" className="hover:text-white transition-colors">
              Education
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#experience" className="hover:text-white transition-colors">
              Experience
            </a>
            <a href="#resume" className="hover:text-white transition-colors">
              Resume
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-blue-200/75">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</span>
            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              className="inline-flex items-center gap-1.5 text-blue-300 hover:text-white underline underline-offset-4 transition-colors"
            >
              <BookOpenCheck className="w-3.5 h-3.5" />
              <span>Asset & Publishing Guide</span>
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0B1E3D] bg-white hover:bg-blue-50 rounded-lg transition-colors whitespace-nowrap shrink-0 w-fit min-h-[38px]"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>

      {/* Asset Replacement & Publishing Guide Modal */}
      {guideOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setGuideOpen(false);
          }}
        >
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-200 dark:border-slate-800">
              <h3
                id="guide-modal-title"
                className="font-display text-xl font-bold text-[#0B1E3D] dark:text-white"
              >
                Editing & Publishing Guide
              </h3>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                aria-label="Close guide"
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 min-w-[40px] min-h-[40px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-5 text-sm leading-relaxed">
              <div>
                <h4 className="font-display font-bold text-[#0B1E3D] dark:text-white mb-1">
                  1. Replacing Profile Photo, CV, and Screenshots
                </h4>
                <p className="text-slate-600 dark:text-slate-300">
                  Use the direct upload buttons in the Hero portrait card, Resume / CV section, Project Details modal, and Achievements cards to preview and store files locally in your browser. For permanent source-code updates before deploying, edit{' '}
                  <code className="font-mono-tabular text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                    src/data/portfolioData.ts
                  </code>{' '}
                  and place static files inside{' '}
                  <code className="font-mono-tabular text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                    public/
                  </code>
                  .
                </p>
              </div>

              <div>
                <h4 className="font-display font-bold text-[#0B1E3D] dark:text-white mb-1">
                  2. Publishing to GitHub Pages
                </h4>
                <p className="text-slate-600 dark:text-slate-300">
                  Do not deploy the raw repository root directly (browsers cannot execute <code className="font-mono-tabular text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">.tsx</code> files). Push to the <code className="font-mono-tabular text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">main</code> branch on GitHub and set <strong>Settings → Pages → Source</strong> to <strong>GitHub Actions</strong>. The included workflow (<code className="font-mono-tabular text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">.github/workflows/deploy.yml</code>) automatically runs <code className="font-mono-tabular text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">npm run build</code> and publishes the compiled <code className="font-mono-tabular text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">dist/</code> folder with relative asset paths.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
