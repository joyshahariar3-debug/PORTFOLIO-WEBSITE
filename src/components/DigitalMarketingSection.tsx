import {BookOpen, FileText, Trash2, Upload} from 'lucide-react';
import {ChangeEvent, useRef} from 'react';
import {DigitalMarketingJourney} from '../types/portfolio';
import {readFileAsDataUrl} from '../utils/storage';

interface DigitalMarketingSectionProps {
  journey: DigitalMarketingJourney;
  onUpdateJourney: (updated: DigitalMarketingJourney) => void;
}

export default function DigitalMarketingSection({
  journey,
  onUpdateJourney,
}: DigitalMarketingSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCertificateUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const isPdf = file.type === 'application/pdf';
    const isImage = file.type.startsWith('image/');
    if (!isPdf && !isImage) return;

    const dataUrl = await readFileAsDataUrl(file);
    onUpdateJourney({
      ...journey,
      certificate: {
        fileName: file.name,
        fileType: isPdf ? 'pdf' : 'image',
        dataUrl,
      },
    });
    e.target.value = '';
  };

  return (
    <section
      id="digital-marketing"
      className="py-16 lg:py-24 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Learning Details & Certificate Upload */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-blue-700 dark:text-blue-400 mb-2">
                Focused Skill Track
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1E3D] dark:text-white mb-4"
                style={{textWrap: 'balance'}}
              >
                Digital Marketing Journey
              </h2>

              <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 mb-5">
                <span className="text-[#0B1E3D] dark:text-white font-semibold">
                  Learning Institution: {journey.institution}
                </span>
                <span aria-hidden="true">·</span>
                <span>Area: {journey.area}</span>
              </div>

              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                {journey.description}
              </p>

              {/* Structured Learning Focus List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {journey.focusTopics.map((topic, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Editable Certificate Upload Area */}
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-base font-bold text-[#0B1E3D] dark:text-white">
                    Training Certificate Record
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {journey.certificate
                      ? `Uploaded file: ${journey.certificate.fileName}`
                      : 'No certificate uploaded yet. Upload your LEAD IT training certificate image or PDF when available.'}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={handleCertificateUpload}
                    className="hidden"
                    aria-label="Upload Digital Marketing Certificate"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B1E3D] hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap min-h-[40px]"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{journey.certificate ? 'Replace File' : 'Upload Certificate'}</span>
                  </button>

                  {journey.certificate && (
                    <button
                      type="button"
                      onClick={() => onUpdateJourney({...journey, certificate: null})}
                      aria-label="Remove uploaded certificate"
                      className="p-2 text-slate-500 hover:text-red-600 dark:hover:text-red-400 border border-slate-200 dark:border-slate-700 rounded-lg min-w-[40px] min-h-[40px] flex items-center justify-center"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {journey.certificate && (
                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                  {journey.certificate.fileType === 'image' ? (
                    <img
                      src={journey.certificate.dataUrl}
                      alt="Uploaded LEAD IT digital marketing certificate"
                      referrerPolicy="no-referrer"
                      className="w-full max-h-64 object-contain rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                    />
                  ) : (
                    <div className="flex items-center justify-between gap-3 p-3.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FileText className="w-5 h-5 text-blue-600 shrink-0" />
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">
                          {journey.certificate.fileName}
                        </span>
                      </div>
                      <a
                        href={journey.certificate.dataUrl}
                        download={journey.certificate.fileName}
                        className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                      >
                        Download PDF
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Editorial Visual */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 min-h-[300px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
              <img
                src={journey.visualUrl}
                alt="Digital marketing workspace notebook and strategy cards"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
