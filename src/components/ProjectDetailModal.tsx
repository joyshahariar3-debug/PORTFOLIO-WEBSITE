import {Check, ExternalLink, FolderGit2, ImagePlus, Pencil, Trash2, X} from 'lucide-react';
import {ChangeEvent, useEffect, useState} from 'react';
import {ProjectItem} from '../types/portfolio';
import {readFileAsDataUrl} from '../utils/storage';

interface ProjectDetailModalProps {
  project: ProjectItem;
  onClose: () => void;
  onUpdate: (updated: ProjectItem) => void;
}

export default function ProjectDetailModal({
  project,
  onClose,
  onUpdate,
}: ProjectDetailModalProps) {
  const [githubDraft, setGithubDraft] = useState(project.githubUrl);
  const [editingGithub, setEditingGithub] = useState(false);

  const [resultsDraft, setResultsDraft] = useState(project.resultsNote);
  const [editingResults, setEditingResults] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleSaveGithub = () => {
    onUpdate({...project, githubUrl: githubDraft.trim()});
    setEditingGithub(false);
  };

  const handleSaveResults = () => {
    onUpdate({...project, resultsNote: resultsDraft.trim()});
    setEditingResults(false);
  };

  const handleScreenshotUpload = async (
    screenshotId: string,
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const dataUrl = await readFileAsDataUrl(file);
    onUpdate({
      ...project,
      screenshots: project.screenshots.map((shot) =>
        shot.id === screenshotId
          ? {...shot, imageUrl: dataUrl, caption: file.name.replace(/\.[^.]+$/, '')}
          : shot
      ),
    });
    e.target.value = '';
  };

  const handleAddScreenshotSlot = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const dataUrl = await readFileAsDataUrl(file);
    onUpdate({
      ...project,
      screenshots: [
        ...project.screenshots,
        {
          id: `ss-${Date.now()}`,
          caption: file.name.replace(/\.[^.]+$/, ''),
          imageUrl: dataUrl,
        },
      ],
    });
    e.target.value = '';
  };

  const handleClearScreenshot = (screenshotId: string) => {
    onUpdate({
      ...project,
      screenshots: project.screenshots.map((shot) =>
        shot.id === screenshotId ? {...shot, imageUrl: null} : shot
      ),
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl">
        {/* Modal Top Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-1">
              {project.category}
            </p>
            <h3
              id="project-detail-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#0B1E3D] dark:text-white"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 min-w-[40px] min-h-[40px] flex items-center justify-center shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* Cover Visual */}
          {project.coverImageUrl && (
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 max-h-[300px] bg-[#0B1E3D]">
              <img
                src={project.coverImageUrl}
                alt={`${project.title} illustration`}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[300px] object-cover"
              />
            </div>
          )}

          {/* Overview & Problem Statement */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-display text-base font-bold text-[#0B1E3D] dark:text-white mb-2">
                Project Overview
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {project.overview}
              </p>
            </div>
            <div>
              <h4 className="font-display text-base font-bold text-[#0B1E3D] dark:text-white mb-2">
                Problem Statement
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {project.problemStatement}
              </p>
            </div>
          </div>

          {/* Technologies Used & Objectives */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-6 border-t border-slate-200 dark:border-slate-800">
            <div className="md:col-span-5">
              <h4 className="font-display text-base font-bold text-[#0B1E3D] dark:text-white mb-3">
                Technologies Used
              </h4>
              <ul className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 px-4">
                {project.technologies.map((tech, idx) => (
                  <li
                    key={idx}
                    className="py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-7">
              <h4 className="font-display text-base font-bold text-[#0B1E3D] dark:text-white mb-3">
                Project Objectives
              </h4>
              <ul className="space-y-2.5">
                {project.objectives.map((objective, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                  >
                    <span className="font-mono-tabular text-xs font-semibold text-blue-700 dark:text-blue-400 mt-0.5">
                      0{idx + 1}.
                    </span>
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Editable GitHub Repository & Results Notes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-200 dark:border-slate-800">
            {/* GitHub Repository Link */}
            <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2 mb-2">
                <h4 className="font-display text-sm font-bold text-[#0B1E3D] dark:text-white flex items-center gap-2">
                  <FolderGit2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>GitHub Repository Link</span>
                </h4>
                {!editingGithub && (
                  <button
                    type="button"
                    onClick={() => setEditingGithub(true)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Edit</span>
                  </button>
                )}
              </div>

              {editingGithub ? (
                <div className="space-y-2 mt-2">
                  <input
                    type="url"
                    value={githubDraft}
                    onChange={(e) => setGithubDraft(e.target.value)}
                    placeholder="https://github.com/username/titanic-survival-prediction"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-blue-500 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleSaveGithub}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-[#0B1E3D] dark:bg-blue-600 rounded-md"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Save Link</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setGithubDraft(project.githubUrl);
                        setEditingGithub(false);
                      }}
                      className="px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline break-all"
                >
                  <span>{project.githubUrl}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Placeholder — click Edit to link your GitHub repository URL when published.
                </p>
              )}
            </div>

            {/* Results & Findings Placeholder */}
            <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2 mb-2">
                <h4 className="font-display text-sm font-bold text-[#0B1E3D] dark:text-white">
                  Project Results & Notes
                </h4>
                {!editingResults && (
                  <button
                    type="button"
                    onClick={() => setEditingResults(true)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Edit</span>
                  </button>
                )}
              </div>

              {editingResults ? (
                <div className="space-y-2 mt-2">
                  <textarea
                    rows={3}
                    value={resultsDraft}
                    onChange={(e) => setResultsDraft(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-blue-500 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleSaveResults}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-[#0B1E3D] dark:bg-blue-600 rounded-md"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Save Notes</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setResultsDraft(project.resultsNote);
                        setEditingResults(false);
                      }}
                      className="px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {project.resultsNote}
                </p>
              )}
            </div>
          </div>

          {/* Screenshots / Project Gallery */}
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h4 className="font-display text-base font-bold text-[#0B1E3D] dark:text-white">
                  Screenshots & Project Gallery
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Upload notebook outputs, visualizations, or workflow screenshots.
                </p>
              </div>

              <label className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0B1E3D] dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors min-h-[38px]">
                <ImagePlus className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Add Screenshot</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAddScreenshotSlot}
                  className="hidden"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.screenshots.map((shot) => (
                <div
                  key={shot.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 overflow-hidden flex flex-col"
                >
                  {shot.imageUrl ? (
                    <div className="relative h-44 bg-slate-900">
                      <img
                        src={shot.imageUrl}
                        alt={shot.caption}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="h-44 flex flex-col items-center justify-center p-4 text-center border-b border-slate-200 dark:border-slate-800">
                      <ImagePlus className="w-6 h-6 text-slate-400 mb-2" />
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Screenshot Placeholder
                      </span>
                    </div>
                  )}

                  <div className="p-3.5 flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate">
                      {shot.caption}
                    </span>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <label className="cursor-pointer px-2.5 py-1 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-md transition-colors">
                        <span>{shot.imageUrl ? 'Replace' : 'Upload'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleScreenshotUpload(shot.id, e)}
                          className="hidden"
                        />
                      </label>

                      {shot.imageUrl && (
                        <button
                          type="button"
                          onClick={() => handleClearScreenshot(shot.id)}
                          aria-label={`Remove ${shot.caption}`}
                          className="p-1 text-slate-400 hover:text-red-600 rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
