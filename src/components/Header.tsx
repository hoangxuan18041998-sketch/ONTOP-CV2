import React from 'react';

interface HeaderProps {
  candidateName: string;
  isSaved: boolean;
  savedAt: string | null;
  isExporting: boolean;
  onSaveDraft: () => void;
  onExportPdf: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  candidateName,
  isSaved,
  savedAt,
  isExporting,
  onSaveDraft,
  onExportPdf,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md min-w-0">
          <div className="flex items-center justify-center w-10 h-10 rounded-md bg-light-primary text-light-on-primary shrink-0">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              badge
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-gutter-sm flex-wrap">
              <span className="font-headline text-headline-sm text-light-on-surface whitespace-nowrap">
                ONTOP CV Studio
              </span>
              <span
                role="status"
                className="inline-flex items-center gap-gutter-xs text-label-md font-label text-light-on-surface-variant whitespace-nowrap"
              >
                <span aria-hidden="true">·</span>
                <span
                  className="material-symbols-outlined text-body-md text-light-primary"
                  aria-hidden="true"
                >
                  {isSaved ? 'check_circle' : 'edit_note'}
                </span>
                <span>
                  {isSaved
                    ? savedAt
                      ? `Đã lưu lúc ${savedAt}`
                      : 'Sẵn sàng nhập liệu'
                    : 'Đang chỉnh sửa'}
                </span>
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant truncate">
              Hồ sơ ứng tuyển chuyên nghiệp ·{' '}
              <span className="font-semibold text-light-on-surface">
                {candidateName.trim() || 'Hồ sơ mới'}
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
          <button
            id="btn-save-draft"
            type="button"
            onClick={onSaveDraft}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="font-label text-label-lg">Lưu nháp</span>
          </button>

          <button
            id="btn-export-pdf"
            type="button"
            disabled={isExporting}
            onClick={onExportPdf}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-lg bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-70 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {isExporting ? 'hourglass_top' : 'download'}
            </span>
            <span className="font-label text-label-lg">
              {isExporting ? 'Đang tạo PDF...' : 'Tải xuống PDF'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
