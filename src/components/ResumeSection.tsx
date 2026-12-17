import {Download, FileCheck2, FileText, Trash2, Upload} from 'lucide-react';
import {ChangeEvent, useRef, useState} from 'react';
import {ProfileInfo, ResumeDocument} from '../types/portfolio';
import {readFileAsDataUrl} from '../utils/storage';

interface ResumeSectionProps {
  profile: ProfileInfo;
  resume: ResumeDocument | null;
  onUpdateResume: (resume: ResumeDocument | null) => void;
}

export default function ResumeSection({
  profile,
  resume,
  onUpdateResume,
}: ResumeSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleUploadPdf = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setNotice('Please select a valid PDF file (.pdf) for your CV.');
      return;
    }

    const dataUrl = await readFileAsDataUrl(file);
    onUpdateResume({
      fileName: file.name,
      uploadedAt: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      dataUrl,
    });
    setNotice(null);
    e.target.value = '';
  };

  const handleDownloadClick = () => {
    if (!resume) {
      setNotice(
        'No CV PDF has been uploaded yet. Upload your PDF resume using the Upload CV button to enable direct download.'
      );
      return;
    }
    const link = document.createElement('a');
    link.href = resume.dataUrl;
    link.download = resume.fileName || 'Shahariar_Kabir_Joy_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="resume"
      className="py-16 lg:py-24 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Resume Controls & Status */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-blue-700 dark:text-blue-400 mb-2">
              Curriculum Vitae
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1E3D] dark:text-white mb-4"
              style={{textWrap: 'balance'}}
            >
              My Resume / CV
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              Preview and download the latest curriculum vitae in PDF format. Upload your finalized PDF document at any time to replace the placeholder preview.
            </p>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-start gap-3">
                {resume ? (
                  <FileCheck2 className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                ) : (
                  <FileText className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0B1E3D] dark:text-white truncate">
                    {resume ? resume.fileName : 'CV Placeholder (PDF Pending Upload)'}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {resume
                      ? `Uploaded on ${resume.uploadedAt}`
                      : 'Upload a PDF file to preview and share your official CV.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleDownloadClick}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0B1E3D] hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download CV</span>
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf"
                  onChange={handleUploadPdf}
                  className="hidden"
                  aria-label="Upload CV PDF"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0B1E3D] dark:text-slate-100 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 hover:border-blue-600 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <Upload className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>{resume ? 'Replace PDF' : 'Upload CV (PDF)'}</span>
                </button>

                {resume && (
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateResume(null);
                      setNotice(null);
                    }}
                    aria-label="Remove uploaded CV"
                    className="p-2.5 text-slate-500 hover:text-red-600 dark:hover:text-red-400 border border-slate-200 dark:border-slate-800 rounded-lg min-w-[40px] min-h-[40px] flex items-center justify-center"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              {notice && (
                <p
                  role="status"
                  className="text-xs text-blue-800 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 rounded-lg p-3 leading-relaxed"
                >
                  {notice}
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Modern Document Preview Sheet */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
              <div className="px-6 py-3.5 bg-slate-100 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Document Preview
                </span>
                <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                  {resume ? 'PDF Ready' : 'A4 Placeholder Layout'}
                </span>
              </div>

              {resume ? (
                <iframe
                  src={resume.dataUrl}
                  title="Shahariar Kabir Joy Resume Preview"
                  className="w-full h-[520px] bg-white"
                />
              ) : (
                /* Clean Factual Placeholder Sheet (No Fabricated Experience) */
                <div className="p-8 sm:p-10 space-y-6 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200">
                  <div className="pb-5 border-b border-slate-200 dark:border-slate-800">
                    <h3 className="font-display text-2xl font-bold text-[#0B1E3D] dark:text-white">
                      {profile.fullName}
                    </h3>
                    <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mt-1">
                      {profile.professionalTitle}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                      {profile.currentLocation} · {profile.email}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                      Education Summary
                    </h4>
                    <p className="text-sm font-semibold text-[#0B1E3D] dark:text-white">
                      {profile.degree}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      {profile.institution} · {profile.academicStatus}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                      Focus Areas
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Computing & Information System coursework, Digital Marketing learning at LEAD IT, Titanic Survival Prediction academic project, CIS Club membership, and volunteering with Uddipto Torun.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-center">
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      This is a friendly CV layout placeholder. Upload your actual PDF file above to render your complete resume here.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
