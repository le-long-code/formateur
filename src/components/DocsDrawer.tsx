import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { TranslationDictionary } from '../i18n/types.ts';

interface DocsDrawerProps {
  copy: TranslationDictionary['docs'];
  activeTab: 'users' | 'developers' | 'agents' | null;
  onSelectTab: (tab: 'users' | 'developers' | 'agents') => void;
  onClose: () => void;
}

export function DocsDrawer({
  copy,
  activeTab,
  onSelectTab,
  onClose,
}: DocsDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeTab) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeTab]);

  const current =
    copy.tabs.find((tab) => tab.id === activeTab) ?? copy.tabs[0];

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="docs-dialog-title"
      className="m-auto w-[min(94vw,46rem)] rounded-2xl border border-[#CBD5E1] bg-white p-0 text-[#0F172A] shadow-2xl backdrop:bg-[#0F172A]/50 backdrop:backdrop-blur-xs"
    >
      {activeTab && (
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                id="docs-dialog-title"
                className="font-display text-2xl font-bold tracking-tight text-[#0F172A]"
              >
                {copy.heading}
              </h2>
              <p className="mt-1.5 text-sm text-[#475569]">{copy.intro}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.close}
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label={copy.heading}
            className="mt-6 inline-flex flex-wrap gap-1 rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] p-1"
          >
            {copy.tabs.map((tab) => {
              const selected = tab.id === current.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectTab(tab.id)}
                  className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    selected
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                {current.title}
              </h3>
              <p className="mt-1 text-sm text-[#475569]">{current.summary}</p>
            </div>

            {current.sections.map((section) => (
              <div
                key={section.heading}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
              >
                <h4 className="font-display text-sm font-semibold text-[#0F172A]">
                  {section.heading}
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#334155]">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>— {bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
            >
              {copy.close}
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
