import {Camera, Trash2, Users} from 'lucide-react';
import {ChangeEvent} from 'react';
import {ActivityItem} from '../types/portfolio';
import {readFileAsDataUrl} from '../utils/storage';

interface ExperienceSectionProps {
  activities: ActivityItem[];
  onUpdateActivities: (activities: ActivityItem[]) => void;
}

export default function ExperienceSection({
  activities,
  onUpdateActivities,
}: ExperienceSectionProps) {
  const handlePhotoUpload = async (id: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const dataUrl = await readFileAsDataUrl(file);
    onUpdateActivities(
      activities.map((item) => (item.id === id ? {...item, photoUrl: dataUrl} : item))
    );
    e.target.value = '';
  };

  const handleRemovePhoto = (id: string) => {
    onUpdateActivities(
      activities.map((item) => (item.id === id ? {...item, photoUrl: null} : item))
    );
  };

  return (
    <section
      id="experience"
      className="py-16 lg:py-24 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wide text-blue-700 dark:text-blue-400 mb-2">
            Campus & Community Involvement
          </p>
          <h2
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1E3D] dark:text-white mb-3"
            style={{textWrap: 'balance'}}
          >
            Extracurricular Activities & Volunteering
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Active participation in university student communities and grassroots volunteer initiatives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activities.map((activity, idx) => (
            <article
              key={activity.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between transition-colors hover:border-blue-300 dark:hover:border-blue-700"
            >
              {/* Optional Activity Photo Area */}
              {activity.photoUrl ? (
                <div className="relative h-52 bg-slate-900">
                  <img
                    src={activity.photoUrl}
                    alt={`${activity.organization} activity`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    <label className="cursor-pointer px-3 py-1.5 text-xs font-semibold text-[#0B1E3D] bg-white/95 hover:bg-white rounded-lg shadow-sm">
                      <span>Replace Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handlePhotoUpload(activity.id, e)}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(activity.id)}
                      aria-label={`Remove ${activity.organization} photo`}
                      className="p-1.5 text-white bg-slate-900/80 hover:bg-slate-900 rounded-lg"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="h-36 px-6 bg-gradient-to-br from-[#0B1E3D] to-slate-900 text-white flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5 text-blue-300" />
                    </div>
                    <div>
                      <span className="font-mono-tabular text-xs text-blue-300 block">
                        Activity 0{idx + 1}
                      </span>
                      <span className="font-display text-base font-bold text-white">
                        {activity.organization}
                      </span>
                    </div>
                  </div>

                  <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0B1E3D] bg-white hover:bg-blue-50 rounded-lg transition-colors whitespace-nowrap shrink-0">
                    <Camera className="w-3.5 h-3.5 text-blue-700" />
                    <span>Add Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handlePhotoUpload(activity.id, e)}
                      className="hidden"
                    />
                  </label>
                </div>
              )}

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                    <span className="text-blue-700 dark:text-blue-400 font-semibold">
                      {activity.role}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activity.locationOrInstitution}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#0B1E3D] dark:text-white mb-2.5">
                    {activity.organization}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activity.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
