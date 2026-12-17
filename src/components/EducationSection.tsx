import {GraduationCap} from 'lucide-react';
import {EducationItem} from '../types/portfolio';

interface EducationSectionProps {
  education: EducationItem[];
}

export default function EducationSection({education}: EducationSectionProps) {
  return (
    <section
      id="education"
      className="py-16 lg:py-24 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wide text-blue-700 dark:text-blue-400 mb-2">
            Academic Timeline
          </p>
          <h2
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1E3D] dark:text-white mb-3"
            style={{textWrap: 'balance'}}
          >
            Educational Background
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Academic progression from secondary schooling to undergraduate studies in Computing and Information System.
          </p>
        </div>

        {/* Clean Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-6">
          {/* Continuous subtle vertical timeline rule */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-3 bottom-3 w-px bg-slate-300 dark:bg-slate-700"
          />

          {education.map((item, idx) => (
            <div key={item.id} className="relative">
              {/* Timeline node icon */}
              <div
                aria-hidden="true"
                className="absolute -left-6 sm:-left-10 top-6 w-5 h-5 sm:w-8 sm:h-8 rounded-full bg-white dark:bg-slate-950 border border-blue-600 dark:border-blue-500 flex items-center justify-center text-[#0B1E3D] dark:text-blue-400 shadow-xs"
              >
                <GraduationCap className="w-3 h-3 sm:w-4 sm:h-4" />
              </div>

              <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 transition-colors hover:border-blue-300 dark:hover:border-blue-700">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                      <span className="font-mono-tabular text-blue-700 dark:text-blue-400">
                        0{idx + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.level}</span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B1E3D] dark:text-white">
                      {item.institution}
                    </h3>

                    <p className="text-sm font-medium text-slate-700 dark:text-slate-200 mt-1">
                      {item.degreeOrBoard}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                      {item.statusNote}
                    </p>
                  </div>

                  <div className="md:text-right shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
                    <span className="block text-xs text-slate-500 dark:text-slate-400 mb-1">
                      {item.resultLabel}
                    </span>
                    <span className="font-mono-tabular text-base sm:text-lg font-semibold text-[#0B1E3D] dark:text-blue-300">
                      {item.resultValue}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
