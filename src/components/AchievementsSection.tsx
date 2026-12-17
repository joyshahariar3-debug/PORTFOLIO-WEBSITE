import {Award, Eye, FileText, Pencil, Plus, Trash2, Upload, X} from 'lucide-react';
import {ChangeEvent, useState} from 'react';
import {AchievementCategory, AchievementItem} from '../types/portfolio';
import {readFileAsDataUrl} from '../utils/storage';

interface AchievementsSectionProps {
  achievements: AchievementItem[];
  onUpdateAchievements: (items: AchievementItem[]) => void;
}

const CATEGORIES: AchievementCategory[] = [
  'Academic Achievements',
  'Training Certificates',
  'Project Recognition',
  'Volunteer Recognition',
  'Extracurricular Activities',
];

export default function AchievementsSection({
  achievements,
  onUpdateAchievements,
}: AchievementsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | AchievementCategory>('All');
  const [previewItem, setPreviewItem] = useState<AchievementItem | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editIssuer, setEditIssuer] = useState('');
  const [editNotes, setEditNotes] = useState('');

  const filtered =
    activeCategory === 'All'
      ? achievements
      : achievements.filter((item) => item.category === activeCategory);

  const handleFileUpload = async (id: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const isPdf = file.type === 'application/pdf';
    const isImage = file.type.startsWith('image/');
    if (!isPdf && !isImage) return;

    const dataUrl = await readFileAsDataUrl(file);
    onUpdateAchievements(
      achievements.map((item) =>
        item.id === id
          ? {
              ...item,
              isPlaceholder: false,
              attachment: {
                fileName: file.name,
                fileType: isPdf ? 'pdf' : 'image',
                dataUrl,
              },
            }
          : item
      )
    );
    e.target.value = '';
  };

  const handleRemoveAttachment = (id: string) => {
    onUpdateAchievements(
      achievements.map((item) =>
        item.id === id ? {...item, attachment: null, isPlaceholder: true} : item
      )
    );
  };

  const startEditing = (item: AchievementItem) => {
    setEditingId(item.id);
    setEditTitle(item.title);
    setEditIssuer(item.issuer);
    setEditNotes(item.notes);
  };

  const saveEdit = (id: string) => {
    onUpdateAchievements(
      achievements.map((item) =>
        item.id === id
          ? {
              ...item,
              title: editTitle.trim() || item.title,
              issuer: editIssuer.trim() || item.issuer,
              notes: editNotes.trim() || item.notes,
              isPlaceholder: false,
            }
          : item
      )
    );
    setEditingId(null);
  };

  const handleAddRecord = () => {
    const targetCat: AchievementCategory =
      activeCategory === 'All' ? 'Training Certificates' : activeCategory;
    const newItem: AchievementItem = {
      id: `ach-${Date.now()}`,
      category: targetCat,
      title: 'New Certificate / Recognition Record',
      issuer: 'Issuing Organization',
      notes: 'Edit details and upload your certificate image or PDF file.',
      isPlaceholder: true,
      attachment: null,
    };
    onUpdateAchievements([...achievements, newItem]);
    startEditing(newItem);
  };

  return (
    <section
      id="achievements"
      className="py-16 lg:py-24 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-blue-700 dark:text-blue-400 mb-2">
              Credentials & Documentation
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1E3D] dark:text-white mb-3"
              style={{textWrap: 'balance'}}
            >
              Achievements & Certificates
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Dedicated editable placeholders organized by category. Upload verified certificate images or PDF documents anytime without fabricating awards.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddRecord}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B1E3D] hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Entry</span>
          </button>
        </div>

        {/* Interactive Category Filter Segmented Bar */}
        <div
          role="tablist"
          aria-label="Filter certificates and achievements by category"
          className="flex flex-wrap items-center gap-1.5 p-1.5 mb-8 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-fit max-w-full"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'All'}
            onClick={() => setActiveCategory('All')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
              activeCategory === 'All'
                ? 'bg-white dark:bg-slate-800 text-[#0B1E3D] dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-[#0B1E3D] dark:hover:text-white'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                activeCategory === cat
                  ? 'bg-white dark:bg-slate-800 text-[#0B1E3D] dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-[#0B1E3D] dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => {
            const isEditing = editingId === item.id;

            return (
              <article
                key={item.id}
                className="rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
                    <span className="text-blue-700 dark:text-blue-400 font-semibold">
                      {item.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => (isEditing ? saveEdit(item.id) : startEditing(item))}
                      aria-label={isEditing ? 'Save entry details' : `Edit ${item.title}`}
                      className="inline-flex items-center gap-1 text-slate-500 hover:text-[#0B1E3D] dark:hover:text-white"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>{isEditing ? 'Save' : 'Edit'}</span>
                    </button>
                  </div>

                  {isEditing ? (
                    <div className="space-y-2.5 mb-4">
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        aria-label="Title"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-blue-500 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none"
                      />
                      <input
                        type="text"
                        value={editIssuer}
                        onChange={(e) => setEditIssuer(e.target.value)}
                        aria-label="Issuer"
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none"
                      />
                      <textarea
                        rows={2}
                        value={editNotes}
                        onChange={(e) => setEditNotes(e.target.value)}
                        aria-label="Notes"
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none"
                      />
                    </div>
                  ) : (
                    <>
                      <div className="flex items-start gap-3 mb-2">
                        <Award className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                        <h3 className="font-display text-base font-bold text-[#0B1E3D] dark:text-white">
                          {item.title}
                        </h3>
                      </div>

                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3 pl-8">
                        {item.issuer}
                      </p>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                        {item.notes}
                      </p>
                    </>
                  )}
                </div>

                {/* Attachment Upload / Preview Footer */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                  {item.attachment ? (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-700 dark:text-slate-200">
                        <span className="flex items-center gap-1.5 truncate font-medium">
                          <FileText className="w-4 h-4 text-blue-600 shrink-0" />
                          <span className="truncate">{item.attachment.fileName}</span>
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => setPreviewItem(item)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-md"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Preview</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveAttachment(item.id)}
                            aria-label={`Remove ${item.attachment.fileName}`}
                            className="p-1 text-slate-400 hover:text-red-600 rounded"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <label className="cursor-pointer w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#0B1E3D] dark:text-slate-100 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 hover:border-blue-600 rounded-lg transition-colors min-h-[40px]">
                      <Upload className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      <span>Upload Certificate (Image / PDF)</span>
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        onChange={(e) => handleFileUpload(item.id, e)}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Preview Modal for Uploaded Certificate */}
      {previewItem && previewItem.attachment && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-preview-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewItem(null);
          }}
        >
          <div className="w-full max-w-3xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                  {previewItem.category}
                </p>
                <h3
                  id="cert-preview-title"
                  className="font-display text-lg font-bold text-[#0B1E3D] dark:text-white"
                >
                  {previewItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Close certificate preview"
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 min-w-[40px] min-h-[40px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-950">
              {previewItem.attachment.fileType === 'image' ? (
                <img
                  src={previewItem.attachment.dataUrl}
                  alt={previewItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[70vh] object-contain rounded-lg"
                />
              ) : (
                <iframe
                  src={previewItem.attachment.dataUrl}
                  title={previewItem.title}
                  className="w-full h-[65vh] rounded-lg border border-slate-200 dark:border-slate-800 bg-white"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
