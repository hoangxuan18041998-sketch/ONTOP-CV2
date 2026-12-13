import React, { useState, useEffect } from 'react';
import { CvData } from '../types/cv';

interface CvPreviewProps {
  data: CvData;
  zoomLevel: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  sheetRef: React.RefObject<HTMLElement | null>;
}

const SectionTabHeader: React.FC<{ roman: string; title: string }> = ({
  roman,
  title,
}) => (
  <div className="flex items-stretch w-full mb-1">
    <div className="relative z-10 cv-section-bar ontop-cv-tab inline-flex items-center gap-gutter-md px-gutter-md py-gutter-xs text-light-on-primary rounded-tl-md shrink-0">
      <span className="font-headline text-title-sm font-bold leading-normal whitespace-nowrap">
        {roman}
      </span>
      <h3 className="font-headline text-title-sm font-bold tracking-wide leading-normal whitespace-nowrap">
        {title}
      </h3>
    </div>
    <svg
      className="w-7 h-auto shrink-0 -ml-px"
      viewBox="0 0 28 36"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polygon points="0,0 8,0 28,36 0,36" fill="#0A2463" />
      <polyline points="8,0 28,36" fill="none" stroke="#38BDF8" strokeWidth="2" />
    </svg>
    <div className="flex-1 flex items-end pb-1">
      <div className="w-full border-b border-[#38BDF8]/70" />
    </div>
  </div>
);

const IconBox: React.FC<{ icon: string; className?: string }> = ({
  icon,
  className = '',
}) => (
  <span
    className={`ontop-cv-icon-box inline-flex items-center justify-center w-6 h-6 rounded-md text-light-on-primary shrink-0 ${className}`}
  >
    <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
      {icon}
    </span>
  </span>
);

const CvFieldValue: React.FC<{
  value: string;
  placeholder: string;
  className?: string;
}> = ({ value, placeholder, className = 'font-body text-body-sm text-cv-ink' }) => {
  const trimmed = value.trim();
  if (trimmed) {
    return <span className={`${className} break-words`}>{value}</span>;
  }
  return (
    <span
      data-cv-placeholder="true"
      className="font-body text-body-sm italic text-cv-muted/65 select-none"
    >
      {placeholder}
    </span>
  );
};

export const CvPreview: React.FC<CvPreviewProps> = ({
  data,
  zoomLevel,
  onZoomIn,
  onZoomOut,
  sheetRef,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [data.avatar]);

  const hasAvatar = Boolean(data.avatar) && !imgError;

  return (
    <div className="flex flex-col gap-gutter-md">
      {/* Preview Toolbar */}
      <div
        id="preview-toolbar"
        className="flex flex-wrap items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm rounded-xl bg-light-surface-container-lowest border border-light-outline-variant"
      >
        <div className="flex items-center gap-gutter-sm">
          <span
            className="material-symbols-outlined text-light-primary text-title-md"
            aria-hidden="true"
          >
            visibility
          </span>
          <span className="font-title text-title-sm text-light-on-surface">
            Xem trước trực tiếp · Khổ A4
          </span>
        </div>

        <div className="flex items-center gap-gutter-sm">
          <button
            id="btn-zoom-out"
            type="button"
            onClick={onZoomOut}
            disabled={zoomLevel <= 70}
            aria-label="Thu nhỏ bản xem trước"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
              zoom_out
            </span>
          </button>

          <span
            id="zoom-label"
            className="font-mono text-mono-sm text-light-on-surface tabular-nums min-w-12 text-center"
          >
            {zoomLevel}%
          </span>

          <button
            id="btn-zoom-in"
            type="button"
            onClick={onZoomIn}
            disabled={zoomLevel >= 110}
            aria-label="Phóng to bản xem trước"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
              zoom_in
            </span>
          </button>
        </div>
      </div>

      {/* A4 CV Sheet Container */}
      <div
        id="cv-sheet-wrapper"
        className="p-gutter-md rounded-2xl bg-light-surface-container border border-light-outline-variant overflow-x-auto"
      >
        <article
          id="cv-sheet"
          ref={sheetRef}
          style={{
            transform: zoomLevel === 100 ? undefined : `scale(${zoomLevel / 100})`,
          }}
          className="mx-auto w-full max-w-[760px] rounded-2xl ontop-cv-bg p-gutter-md pb-gutter-xl shadow-lg border-2 border-cv-cyan transition-transform duration-200 origin-top"
        >
          {/* CV Header */}
          <div className="relative flex items-center justify-between gap-gutter-md px-gutter-sm pt-gutter-xs">
            <div className="flex-1 flex flex-col items-center text-center pt-gutter-sm pb-gutter-md">
              <h2 className="font-headline text-display-lg-mobile text-light-on-primary tracking-wider font-bold ontop-cv-title-glow leading-normal">
                HỒ SƠ ỨNG TUYỂN
              </h2>
            </div>

            {/* Portrait Box (Top Right, overlapping Section I border) */}
            <div className="relative z-10 -mb-4 w-28 h-32 rounded-xl border-2 border-cv-cyan bg-cv-navy overflow-hidden shrink-0 ontop-cv-portrait flex items-center justify-center">
              {hasAvatar ? (
                <img
                  id="cv-avatar-preview"
                  src={data.avatar}
                  alt="Ảnh hồ sơ ứng viên"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-[#061A47] text-[#7DD3FC] p-2 text-center gap-1">
                  <span className="material-symbols-outlined text-display-lg" aria-hidden="true">
                    person
                  </span>
                  <span
                    data-cv-placeholder="true"
                    className="font-label text-label-sm text-[#7DD3FC]/85"
                  >
                    Ảnh 3x4
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* CV Content Sections */}
          <div className="flex flex-col gap-gutter-md">
            {/* I. THÔNG TIN CÁ NHÂN */}
            <section className="rounded-xl ontop-cv-section p-gutter-xs">
              <SectionTabHeader roman="I." title="THÔNG TIN CÁ NHÂN" />

              <div className="ontop-cv-paper rounded-lg p-gutter-md flex flex-col gap-gutter-sm text-cv-ink">
                {/* Họ và tên */}
                <div className="flex items-center gap-gutter-sm">
                  <IconBox icon="person" />
                  <span className="font-label text-body-sm font-semibold text-cv-navy shrink-0">
                    Họ và tên:
                  </span>
                  <div className="flex-1 border-b border-cv-blue/40 pb-0.5 min-w-0 min-h-[22px] flex items-center">
                    <CvFieldValue
                      value={data.personal.fullName}
                      placeholder="Nhập họ và tên ở biểu mẫu bên trái"
                      className="font-title text-body-md font-semibold text-cv-ink"
                    />
                  </div>
                </div>

                {/* Ngày sinh | Giới tính */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-sm items-center">
                  <div className="sm:col-span-7 flex items-center gap-gutter-sm">
                    <IconBox icon="calendar_month" />
                    <span className="font-label text-body-sm font-semibold text-cv-navy shrink-0">
                      Ngày sinh:
                    </span>
                    <div className="flex-1 border-b border-cv-blue/40 pb-0.5 min-w-0 min-h-[20px] flex items-center">
                      <CvFieldValue
                        value={data.personal.dob}
                        placeholder="DD/MM/YYYY"
                        className="font-body text-body-sm text-cv-ink tabular-nums"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-5 flex items-center gap-gutter-sm">
                    <span
                      className="hidden sm:inline-block text-cv-navy font-bold"
                      aria-hidden="true"
                    >
                      |
                    </span>
                    <span
                      className="material-symbols-outlined text-title-md text-cv-blue shrink-0"
                      aria-hidden="true"
                    >
                      wc
                    </span>
                    <span className="font-label text-body-sm font-semibold text-cv-navy shrink-0">
                      Giới tính:
                    </span>
                    <div className="flex-1 border-b border-cv-blue/40 pb-0.5 min-w-0 min-h-[20px] flex items-center">
                      <CvFieldValue
                        value={data.personal.gender}
                        placeholder="Chọn giới tính"
                        className="font-body text-body-sm text-cv-ink"
                      />
                    </div>
                  </div>
                </div>

                {/* Vị trí ứng tuyển */}
                <div className="flex items-center gap-gutter-sm">
                  <IconBox icon="work" />
                  <span className="font-label text-body-sm font-semibold text-cv-navy shrink-0">
                    Vị trí ứng tuyển:
                  </span>
                  <div className="flex-1 border-b border-cv-blue/40 pb-0.5 min-w-0 min-h-[20px] flex items-center">
                    <CvFieldValue
                      value={data.personal.position}
                      placeholder="Nhập vị trí ứng tuyển"
                      className="font-title text-body-sm font-semibold text-cv-blue"
                    />
                  </div>
                </div>

                {/* Số điện thoại */}
                <div className="flex items-center gap-gutter-sm">
                  <IconBox icon="call" />
                  <span className="font-label text-body-sm font-semibold text-cv-navy shrink-0">
                    Số điện thoại:
                  </span>
                  <div className="flex-1 border-b border-cv-blue/40 pb-0.5 min-w-0 min-h-[20px] flex items-center">
                    <CvFieldValue
                      value={data.personal.phone}
                      placeholder="Nhập số điện thoại liên hệ"
                      className="font-body text-body-sm text-cv-ink tabular-nums"
                    />
                  </div>
                </div>

                {/* Quốc tịch | Dân tộc */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-sm items-center">
                  <div className="sm:col-span-7 flex items-center gap-gutter-sm">
                    <IconBox icon="public" />
                    <span className="font-label text-body-sm font-semibold text-cv-navy shrink-0">
                      Quốc tịch:
                    </span>
                    <div className="flex-1 border-b border-cv-blue/40 pb-0.5 min-w-0 min-h-[20px] flex items-center">
                      <CvFieldValue
                        value={data.personal.nationality}
                        placeholder="Nhập quốc tịch"
                        className="font-body text-body-sm text-cv-ink"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-5 flex items-center gap-gutter-sm">
                    <span
                      className="hidden sm:inline-block text-cv-navy font-bold"
                      aria-hidden="true"
                    >
                      |
                    </span>
                    <span
                      className="material-symbols-outlined text-title-md text-cv-blue shrink-0"
                      aria-hidden="true"
                    >
                      groups
                    </span>
                    <span className="font-label text-body-sm font-semibold text-cv-navy shrink-0">
                      Dân tộc:
                    </span>
                    <div className="flex-1 border-b border-cv-blue/40 pb-0.5 min-w-0 min-h-[20px] flex items-center">
                      <CvFieldValue
                        value={data.personal.ethnicity}
                        placeholder="Nhập dân tộc"
                        className="font-body text-body-sm text-cv-ink"
                      />
                    </div>
                  </div>
                </div>

                {/* Địa chỉ hiện tại */}
                <div className="flex items-center gap-gutter-sm">
                  <IconBox icon="location_on" />
                  <span className="font-label text-body-sm font-semibold text-cv-navy shrink-0">
                    Địa chỉ hiện tại:
                  </span>
                  <div className="flex-1 border-b border-cv-blue/40 pb-0.5 min-w-0 min-h-[20px] flex items-center">
                    <CvFieldValue
                      value={data.personal.address}
                      placeholder="Nhập địa chỉ nơi ở hiện tại"
                      className="font-body text-body-sm text-cv-ink"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* II. TRÌNH ĐỘ HỌC VẤN */}
            <section className="rounded-xl ontop-cv-section p-gutter-xs">
              <SectionTabHeader roman="II." title="TRÌNH ĐỘ HỌC VẤN" />

              <div id="cv-edu-list" className="flex flex-col gap-gutter-xs text-cv-ink">
                {data.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="ontop-cv-paper rounded-lg p-gutter-md flex flex-col gap-gutter-sm"
                  >
                    <div className="flex items-center gap-gutter-sm">
                      <IconBox icon="school" />
                      <span className="font-label text-body-sm font-semibold text-cv-navy shrink-0">
                        Trình độ học vấn:
                      </span>
                      <div className="flex-1 border-b border-cv-blue/40 pb-0.5 min-w-0 min-h-[20px] flex items-center">
                        <CvFieldValue
                          value={edu.level}
                          placeholder="Nhập bằng cấp, chuyên ngành và niên khóa"
                          className="font-body text-body-sm font-semibold text-cv-ink"
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-gutter-sm">
                      <IconBox icon="apartment" />
                      <span className="font-label text-body-sm font-semibold text-cv-navy shrink-0">
                        Tên trường:
                      </span>
                      <div className="flex-1 border-b border-cv-blue/40 pb-0.5 min-w-0 min-h-[20px] flex items-center">
                        <CvFieldValue
                          value={edu.school}
                          placeholder="Nhập tên trường / cơ sở đào tạo"
                          className="font-body text-body-sm text-cv-ink"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* III. KINH NGHIỆM LÀM VIỆC */}
            <section className="rounded-xl ontop-cv-section p-gutter-xs">
              <SectionTabHeader roman="III." title="KINH NGHIỆM LÀM VIỆC" />

              <div id="cv-exp-list" className="flex flex-col gap-gutter-xs text-cv-ink">
                {data.experience.map((exp, idx) => {
                  const subTitle =
                    idx === 0 ? 'Công việc gần nhất' : 'Công việc trước đó';
                  const lines = (exp.desc || '')
                    .split('\n')
                    .map((line) => line.trim())
                    .filter(Boolean);

                  return (
                    <div
                      key={idx}
                      className="ontop-cv-paper rounded-lg p-gutter-md flex flex-col gap-gutter-sm"
                    >
                      <div className="flex items-center gap-gutter-sm">
                        <span className="inline-flex items-center justify-center px-gutter-sm py-0.5 rounded-md bg-cv-blue text-light-on-primary font-headline text-body-sm font-bold shrink-0">
                          {idx + 1}.
                        </span>
                        <div className="flex-1 px-gutter-md py-0.5 rounded-full ontop-cv-subbar">
                          <span className="font-headline text-body-sm font-bold text-cv-navy">
                            {subTitle}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-gutter-xs pl-gutter-xs">
                        <div className="flex items-center gap-gutter-sm">
                          <IconBox icon="calendar_month" />
                          <span className="font-label text-body-sm font-semibold text-cv-navy shrink-0">
                            Thời gian:
                          </span>
                          <div className="flex-1 border-b border-cv-blue/40 pb-0.5 min-w-0 min-h-[20px] flex items-center">
                            <CvFieldValue
                              value={exp.time}
                              placeholder="MM/YYYY – MM/YYYY"
                              className="font-body text-body-sm text-cv-ink tabular-nums"
                            />
                          </div>
                        </div>

                        <div className="flex items-center gap-gutter-sm">
                          <IconBox icon="corporate_fare" />
                          <span className="font-label text-body-sm font-semibold text-cv-navy shrink-0">
                            Tên công ty:
                          </span>
                          <div className="flex-1 border-b border-cv-blue/40 pb-0.5 min-w-0 min-h-[20px] flex items-center">
                            <CvFieldValue
                              value={exp.company}
                              placeholder="Nhập tên công ty"
                              className="font-body text-body-sm font-semibold text-cv-ink"
                            />
                          </div>
                        </div>

                        <div className="flex items-center gap-gutter-sm">
                          <IconBox icon="work" />
                          <span className="font-label text-body-sm font-semibold text-cv-navy shrink-0">
                            Vị trí công việc:
                          </span>
                          <div className="flex-1 border-b border-cv-blue/40 pb-0.5 min-w-0 min-h-[20px] flex items-center">
                            <CvFieldValue
                              value={exp.role}
                              placeholder="Nhập chức danh / vị trí công việc"
                              className="font-body text-body-sm font-semibold text-cv-blue"
                            />
                          </div>
                        </div>

                        <div className="flex items-start gap-gutter-sm">
                          <IconBox icon="lightbulb" className="mt-0.5" />
                          <span className="font-label text-body-sm font-semibold text-cv-navy shrink-0 mt-0.5">
                            Mô tả công việc:
                          </span>
                          <ul className="flex-1 list-disc pl-5 font-body text-body-sm text-cv-ink flex flex-col gap-gutter-xs min-w-0">
                            {lines.length > 0 ? (
                              lines.map((line, lineIdx) => (
                                <li
                                  key={lineIdx}
                                  className="border-b border-cv-blue/40 pb-0.5 break-words"
                                >
                                  {line}
                                </li>
                              ))
                            ) : (
                              <>
                                <li className="border-b border-cv-blue/40 pb-0.5 min-h-[20px]">
                                  <span
                                    data-cv-placeholder="true"
                                    className="font-body text-body-sm italic text-cv-muted/65 select-none"
                                  >
                                    Nhập mô tả công việc ở biểu mẫu bên trái
                                  </span>
                                </li>
                                <li className="border-b border-cv-blue/40 pb-0.5 min-h-[20px]">
                                  <span aria-hidden="true">&nbsp;</span>
                                </li>
                              </>
                            )}
                          </ul>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
};
