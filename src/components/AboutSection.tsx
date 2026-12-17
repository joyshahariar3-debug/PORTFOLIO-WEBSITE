import {ProfileInfo} from '../types/portfolio';

interface AboutSectionProps {
  profile: ProfileInfo;
  paragraphs: string[];
}

const FOCUS_PILLARS = [
  {
    index: '01',
    title: 'Computing & Information System',
    description:
      'Studying BSc in CIS at Daffodil International University with a focus on structured problem-solving and computing fundamentals.',
  },
  {
    index: '02',
    title: 'AI & Data Exploration',
    description:
      'Applying Python and foundational machine learning concepts through academic project work such as Titanic Survival Prediction.',
  },
  {
    index: '03',
    title: 'Digital Marketing Learning',
    description:
      'Developing practical digital marketing and online business understanding through structured learning at LEAD IT.',
  },
  {
    index: '04',
    title: 'Community & Campus Engagement',
    description:
      'Building teamwork and communication experience through the CIS Club and volunteer work with Uddipto Torun in Hakimpur.',
  },
];

export default function AboutSection({profile, paragraphs}: AboutSectionProps) {
  return (
    <section
      id="about"
      className="py-16 lg:py-24 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Narrative Biography */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-blue-700 dark:text-blue-400 mb-2">
              Personal Profile
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1E3D] dark:text-white mb-6"
              style={{textWrap: 'balance'}}
            >
              About Me
            </h2>

            <div className="flex flex-col sm:flex-row gap-6 items-start mb-5">
              {profile.profilePhotoUrl && (
                <div className="group w-44 sm:w-44 aspect-[3/4] shrink-0 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0B1E3D] p-1.5 shadow-sm transition-all duration-300 hover:border-blue-500/60 hover:shadow-md">
                  <div className="w-full h-full overflow-hidden rounded-xl bg-slate-950/20">
                    <img
                      src={profile.profilePhotoUrl}
                      alt={`${profile.fullName} — Computing and Information System student`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-[68ch]">
                {paragraphs.slice(0, 2).map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            </div>

            {paragraphs.length > 2 && (
              <div className="space-y-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-[68ch]">
                {paragraphs.slice(2).map((text, idx) => (
                  <p key={idx + 2}>{text}</p>
                ))}
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="block text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                  Degree & Department
                </span>
                <span className="font-semibold text-[#0B1E3D] dark:text-white">
                  {profile.degree}
                </span>
              </div>
              <div>
                <span className="block text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                  Academic Email
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="font-semibold text-blue-700 dark:text-blue-400 hover:underline break-all"
                >
                  {profile.email}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Structured Focus Pillars */}
          <div className="lg:col-span-5 space-y-4">
            {FOCUS_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="p-5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                <div className="flex items-baseline gap-3 mb-1.5">
                  <span className="font-mono-tabular text-xs font-medium text-blue-700 dark:text-blue-400">
                    {pillar.index}.
                  </span>
                  <h3 className="font-display text-base font-semibold text-[#0B1E3D] dark:text-white">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-7">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
