import {Check, Pencil, Plus, Trash2, X} from 'lucide-react';
import {useState} from 'react';
import {SkillCategory} from '../types/portfolio';

interface SkillsSectionProps {
  categories: SkillCategory[];
  onUpdateCategories: (categories: SkillCategory[]) => void;
}

export default function SkillsSection({categories, onUpdateCategories}: SkillsSectionProps) {
  const [editMode, setEditMode] = useState(false);
  const [newSkillDrafts, setNewSkillDrafts] = useState<Record<string, string>>({});
  const [editingSkill, setEditingSkill] = useState<{
    catId: string;
    index: number;
    value: string;
  } | null>(null);

  const handleAddSkill = (catId: string) => {
    const trimmed = (newSkillDrafts[catId] || '').trim();
    if (!trimmed) return;
    onUpdateCategories(
      categories.map((cat) =>
        cat.id === catId ? {...cat, skills: [...cat.skills, trimmed]} : cat
      )
    );
    setNewSkillDrafts((prev) => ({...prev, [catId]: ''}));
  };

  const handleRemoveSkill = (catId: string, index: number) => {
    onUpdateCategories(
      categories.map((cat) =>
        cat.id === catId
          ? {...cat, skills: cat.skills.filter((_, idx) => idx !== index)}
          : cat
      )
    );
  };

  const handleSaveSkillEdit = () => {
    if (!editingSkill) return;
    const trimmed = editingSkill.value.trim();
    if (!trimmed) return;
    onUpdateCategories(
      categories.map((cat) =>
        cat.id === editingSkill.catId
          ? {
              ...cat,
              skills: cat.skills.map((s, idx) =>
                idx === editingSkill.index ? trimmed : s
              ),
            }
          : cat
      )
    );
    setEditingSkill(null);
  };

  return (
    <section
      id="skills"
      className="py-16 lg:py-24 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-blue-700 dark:text-blue-400 mb-2">
              Capabilities & Learning Areas
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1E3D] dark:text-white mb-3"
              style={{textWrap: 'balance'}}
            >
              Skills & Competencies
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Organized across technical studies, digital marketing concepts, and collaborative workplace skills. All entries can be edited or expanded.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setEditMode((prev) => !prev);
              setEditingSkill(null);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              editMode
                ? 'bg-[#0B1E3D] text-white border-[#0B1E3D] dark:bg-blue-600 dark:border-blue-600'
                : 'bg-white dark:bg-slate-900 text-[#0B1E3D] dark:text-slate-100 border-slate-300 dark:border-slate-700 hover:border-blue-600'
            }`}
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>{editMode ? 'Done Editing' : 'Edit Skills'}</span>
          </button>
        </div>

        {/* 3-Column Structured Skill Grid (No Fake Percentages, No Pill Boxes) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex flex-col rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6"
            >
              <div className="pb-4 mb-4 border-b border-slate-200 dark:border-slate-800">
                <span className="font-mono-tabular text-xs font-medium text-blue-700 dark:text-blue-400">
                  Category {category.code}
                </span>
                <h3 className="font-display text-lg font-bold text-[#0B1E3D] dark:text-white mt-1">
                  {category.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {category.subtitle}
                </p>
              </div>

              <ul className="divide-y divide-slate-200/80 dark:divide-slate-800 flex-1">
                {category.skills.length === 0 ? (
                  <li className="py-4 text-sm text-slate-500 dark:text-slate-400 italic">
                    No skills listed in this category yet.
                  </li>
                ) : (
                  category.skills.map((skill, idx) => {
                    const isEditingThis =
                      editingSkill?.catId === category.id && editingSkill.index === idx;

                    return (
                      <li
                        key={`${category.id}-${idx}`}
                        className="py-3 flex items-center justify-between gap-2 min-h-[44px]"
                      >
                        {isEditingThis ? (
                          <div className="flex items-center gap-2 w-full">
                            <input
                              type="text"
                              value={editingSkill.value}
                              onChange={(e) =>
                                setEditingSkill({...editingSkill, value: e.target.value})
                              }
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSaveSkillEdit();
                                if (e.key === 'Escape') setEditingSkill(null);
                              }}
                              aria-label="Edit skill name"
                              className="flex-1 px-2.5 py-1.5 text-sm bg-white dark:bg-slate-950 border border-blue-500 rounded-md text-slate-900 dark:text-white focus:outline-none"
                              autoFocus
                            />
                            <button
                              type="button"
                              onClick={handleSaveSkillEdit}
                              aria-label="Save skill edit"
                              className="p-1.5 text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-md min-w-[36px] min-h-[36px] flex items-center justify-center"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingSkill(null)}
                              aria-label="Cancel skill edit"
                              className="p-1.5 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-md min-w-[36px] min-h-[36px] flex items-center justify-center"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <>
                            <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                              {skill}
                            </span>

                            {editMode && (
                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setEditingSkill({
                                      catId: category.id,
                                      index: idx,
                                      value: skill,
                                    })
                                  }
                                  aria-label={`Edit ${skill}`}
                                  className="p-1.5 text-slate-500 hover:text-blue-700 dark:hover:text-blue-400 rounded-md transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveSkill(category.id, idx)}
                                  aria-label={`Remove ${skill}`}
                                  className="p-1.5 text-slate-500 hover:text-red-600 dark:hover:text-red-400 rounded-md transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            )}
                          </>
                        )}
                      </li>
                    );
                  })
                )}
              </ul>

              {editMode && (
                <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Add new skill..."
                    value={newSkillDrafts[category.id] || ''}
                    onChange={(e) =>
                      setNewSkillDrafts((prev) => ({
                        ...prev,
                        [category.id]: e.target.value,
                      }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleAddSkill(category.id);
                    }}
                    aria-label={`Add new skill to ${category.title}`}
                    className="flex-1 px-3 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-600 min-h-[40px]"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddSkill(category.id)}
                    aria-label={`Add skill to ${category.title}`}
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-white bg-[#0B1E3D] hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
