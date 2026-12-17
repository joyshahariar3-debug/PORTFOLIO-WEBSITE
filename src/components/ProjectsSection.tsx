import {ArrowUpRight, ExternalLink, FolderGit2, Image as ImageIcon, Plus, X} from 'lucide-react';
import {FormEvent, useState} from 'react';
import {ProjectItem} from '../types/portfolio';
import ProjectDetailModal from './ProjectDetailModal';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onUpdateProject: (updated: ProjectItem) => void;
  onAddProject: (project: ProjectItem) => void;
}

export default function ProjectsSection({
  projects,
  onUpdateProject,
  onAddProject,
}: ProjectsSectionProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  // Add New Project Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [problemStatement, setProblemStatement] = useState('');
  const [technologiesText, setTechnologiesText] = useState('');
  const [objectivesText, setObjectivesText] = useState('');
  const [githubUrl, setGithubUrl] = useState('');

  const selectedProject = projects.find((p) => p.id === selectedProjectId) || null;

  const handleCreateProject = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !shortDescription.trim()) return;

    const technologies = technologiesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const objectives = objectivesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const newProject: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: title.trim(),
      category: category.trim() || 'Technology · Academic Project',
      shortDescription: shortDescription.trim(),
      overview: shortDescription.trim(),
      problemStatement:
        problemStatement.trim() ||
        'Problem statement placeholder — update details via the Project Details view.',
      technologies: technologies.length > 0 ? technologies : ['To be specified'],
      objectives:
        objectives.length > 0
          ? objectives
          : ['Document project methodology and implementation steps.'],
      coverImageUrl: '',
      githubUrl: githubUrl.trim(),
      resultsNote:
        'Project results placeholder — add verified findings or documentation when ready.',
      screenshots: [
        {
          id: `ss-${Date.now()}-1`,
          caption: 'Project Screenshot Placeholder (Upload screenshot)',
          imageUrl: null,
        },
      ],
    };

    onAddProject(newProject);
    setTitle('');
    setCategory('');
    setShortDescription('');
    setProblemStatement('');
    setTechnologiesText('');
    setObjectivesText('');
    setGithubUrl('');
    setIsAddOpen(false);
  };

  return (
    <section
      id="projects"
      className="py-16 lg:py-24 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-blue-700 dark:text-blue-400 mb-2">
              Project Portfolio
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1E3D] dark:text-white mb-3"
              style={{textWrap: 'balance'}}
            >
              Featured Academic & Practical Work
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Structured project documentation highlighting problem framing, tools, objectives, and expandable project records.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B1E3D] hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Project</span>
          </button>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 gap-8">
          {projects.map((project, idx) => (
            <article
              key={project.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors hover:border-blue-300 dark:hover:border-blue-700"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Media Preview */}
                <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-[320px] bg-[#0B1E3D] overflow-hidden">
                  {project.coverImageUrl ? (
                    <img
                      src={project.coverImageUrl}
                      alt={`${project.title} visual preview`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-white bg-gradient-to-br from-[#0B1E3D] to-slate-900">
                      <ImageIcon className="w-8 h-8 text-blue-300 mb-3" />
                      <p className="font-display text-base font-semibold">{project.title}</p>
                      <p className="text-xs text-blue-200/80 mt-1">
                        Open project details to upload screenshots
                      </p>
                    </div>
                  )}
                </div>

                {/* Project Summary Content */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                      <span className="font-mono-tabular text-blue-700 dark:text-blue-400">
                        Project {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1E3D] dark:text-white mb-3">
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                      {project.shortDescription}
                    </p>

                    {/* Clean Unboxed Metadata Lines (Zero-Pill Rule) */}
                    <div className="space-y-2.5 text-sm border-t border-slate-200 dark:border-slate-800 pt-4">
                      <div className="flex flex-col sm:flex-row sm:gap-3">
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 sm:w-32 shrink-0">
                          Technologies
                        </span>
                        <span className="text-slate-800 dark:text-slate-200 font-medium">
                          {project.technologies.join(' · ')}
                        </span>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:gap-3">
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 sm:w-32 shrink-0">
                          Repository
                        </span>
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-blue-700 dark:text-blue-400 font-medium hover:underline break-all"
                          >
                            <span>{project.githubUrl}</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                          </a>
                        ) : (
                          <span className="text-slate-500 dark:text-slate-400 italic">
                            GitHub repository link placeholder (editable in project details)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0B1E3D] hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0B1E3D] dark:text-slate-100 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 hover:border-blue-600 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
                      >
                        <FolderGit2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        <span>GitHub Repo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProjectId(project.id)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
                      >
                        <FolderGit2 className="w-4 h-4 text-slate-500" />
                        <span>Add GitHub Link</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Detailed Project Page Modal */}
      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProjectId(null)}
          onUpdate={onUpdateProject}
        />
      )}

      {/* Add New Project Modal */}
      {isAddOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs"
        >
          <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xl">
            <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-slate-200 dark:border-slate-800">
              <h3
                id="add-project-title"
                className="font-display text-xl font-bold text-[#0B1E3D] dark:text-white"
              >
                Add New Project
              </h3>
              <button
                type="button"
                onClick={() => setIsAddOpen(false)}
                aria-label="Close add project dialog"
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 min-w-[40px] min-h-[40px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Customer Churn Exploratory Study"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Category
                </label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="e.g., Artificial Intelligence · Data Analysis"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Project Overview / Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="Describe the project scope, purpose, and methodology..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Problem Statement
                </label>
                <textarea
                  rows={2}
                  value={problemStatement}
                  onChange={(e) => setProblemStatement(e.target.value)}
                  placeholder="What problem does this project address?"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Technologies Used (comma-separated)
                </label>
                <input
                  type="text"
                  value={technologiesText}
                  onChange={(e) => setTechnologiesText(e.target.value)}
                  placeholder="Python, HTML, CSS, Data Analysis"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Project Objectives (one per line)
                </label>
                <textarea
                  rows={3}
                  value={objectivesText}
                  onChange={(e) => setObjectivesText(e.target.value)}
                  placeholder="Clean and inspect dataset&#10;Evaluate baseline model"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  GitHub Repository URL (Optional)
                </label>
                <input
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/username/repository"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg min-h-[40px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0B1E3D] hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg min-h-[40px]"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
