import React, { useState } from 'react';
import {
  CvData,
  EducationItem,
  ExperienceItem,
  PersonalInfo,
} from '../types/cv';
import { readImageFileAsDataUrl } from '../utils/storage';

interface CvFormProps {
  data: CvData;
  onChangePersonal: <K extends keyof PersonalInfo>(
    field: K,
    value: PersonalInfo[K],
  ) => void;
  onChangeAvatar: (avatarUrl: string) => void;
  onUpdateEducation: (
    index: number,
    field: keyof EducationItem,
    value: string,
  ) => void;
  onAddEducation: () => void;
  onRemoveEducation: (index: number) => void;
  onUpdateExperience: (
    index: number,
    field: keyof ExperienceItem,
    value: string,
  ) => void;
  onAddExperience: () => void;
  onRemoveExperience: (index: number) => void;
  onResetDefault: () => void;
}

const inputBaseClass =
  'w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm placeholder:text-light-on-surface-variant/65 focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors duration-150';

const inputWithIconClass =
  'w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md pl-10 pr-gutter-md py-gutter-sm placeholder:text-light-on-surface-variant/65 focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors duration-150';

export const CvForm: React.FC<CvFormProps> = ({
  data,
  onChangePersonal,
  onChangeAvatar,
  onUpdateEducation,
  onAddEducation,
  onRemoveEducation,
  onUpdateExperience,
  onAddExperience,
  onRemoveExperience,
  onResetDefault,
}) => {
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [avatarBroken, setAvatarBroken] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Vui lòng chọn tệp hình ảnh (JPG, PNG, WEBP).');
      return;
    }
    setUploadError(null);
    try {
      const dataUrl = await readImageFileAsDataUrl(file);
      setAvatarBroken(false);
      onChangeAvatar(dataUrl);
    } catch {
      setUploadError('Không thể xử lý tệp ảnh này, vui lòng thử ảnh khác.');
    } finally {
      e.target.value = '';
    }
  };

  const hasAvatar = Boolean(data.avatar) && !avatarBroken;

  return (
    <section
      id="panel-form"
      className="flex flex-col gap-gutter-md"
      aria-label="Biểu mẫu nhập thông tin CV"
    >
      <div className="flex items-start justify-between gap-gutter-md">
        <div className="min-w-0">
          <h1 className="font-headline text-headline-md text-light-on-surface text-balance">
            Biểu mẫu hồ sơ ứng viên
          </h1>
          <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
            Nhập thông tin theo 3 mục chuẩn; bản xem trước bên phải tự động cập nhật.
          </p>
        </div>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onResetDefault}
            title="Xóa toàn bộ dữ liệu đang nhập để tạo CV mới"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              restart_alt
            </span>
            <span>Làm mới</span>
          </button>
        </div>
      </div>

      {/* Accordion Group */}
      <div className="flex flex-col gap-gutter-md">
        {/* Section I: Thông tin cá nhân */}
        <details
          open
          className="group rounded-xl border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden"
        >
          <summary className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md cursor-pointer list-none hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150">
            <div className="flex items-center gap-gutter-sm">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-light-surface-container-high text-light-primary font-headline text-label-lg">
                I
              </span>
              <span className="font-title text-title-md text-light-on-surface">
                Thông tin cá nhân
              </span>
            </div>
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-light-on-surface-variant transition-transform duration-150 group-open:rotate-180"
            >
              expand_more
            </span>
          </summary>

          <div className="px-gutter-lg pb-gutter-lg pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-md">
            {/* Avatar Upload Row */}
            <div className="flex items-center gap-gutter-md p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant">
              {hasAvatar ? (
                <img
                  id="form-avatar-preview"
                  src={data.avatar}
                  alt="Ảnh chân dung ứng viên"
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarBroken(true)}
                  className="w-16 h-16 rounded-lg object-cover border border-light-outline-variant shrink-0 bg-white"
                />
              ) : (
                <div className="w-16 h-16 rounded-lg bg-light-surface-container-high border border-dashed border-light-outline flex flex-col items-center justify-center text-light-primary shrink-0">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    add_a_photo
                  </span>
                </div>
              )}
              <div className="flex flex-col gap-gutter-xs flex-1 min-w-0">
                <span className="font-title text-title-sm text-light-on-surface">
                  Ảnh chân dung ứng viên (3x4 hoặc 1:1)
                </span>
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <label className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-lg bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-surface-container cursor-pointer font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0">
                    <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                      upload
                    </span>
                    <span>{hasAvatar ? 'Đổi ảnh khác' : 'Tải ảnh lên'}</span>
                    <input
                      id="input-avatar-file"
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                  {hasAvatar && (
                    <button
                      type="button"
                      onClick={() => {
                        setAvatarBroken(false);
                        onChangeAvatar('');
                      }}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-light-error hover:bg-light-surface-container font-label text-label-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Xóa ảnh
                    </button>
                  )}
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Nền sáng, rõ mặt
                  </span>
                </div>
                {uploadError && (
                  <p className="font-body text-body-sm text-light-error">
                    {uploadError}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {/* Họ và tên */}
              <label className="flex flex-col gap-gutter-xs sm:col-span-2">
                <span className="font-label text-label-md text-light-on-surface">
                  Họ và tên
                </span>
                <input
                  type="text"
                  value={data.personal.fullName}
                  onChange={(e) => onChangePersonal('fullName', e.target.value)}
                  placeholder="Nhập họ và tên đầy đủ"
                  className={inputBaseClass}
                />
              </label>

              {/* Ngày sinh */}
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Ngày sinh
                </span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined absolute left-3 text-light-on-surface-variant text-title-md pointer-events-none"
                  >
                    calendar_month
                  </span>
                  <input
                    type="text"
                    value={data.personal.dob}
                    onChange={(e) => onChangePersonal('dob', e.target.value)}
                    placeholder="DD/MM/YYYY"
                    className={inputWithIconClass}
                  />
                </div>
              </label>

              {/* Giới tính */}
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Giới tính
                </span>
                <select
                  value={data.personal.gender}
                  onChange={(e) => onChangePersonal('gender', e.target.value)}
                  className={inputBaseClass}
                >
                  <option value="">-- Chọn giới tính --</option>
                  <option value="Nam">Nam</option>
                  <option value="Nữ">Nữ</option>
                  <option value="Khác">Khác</option>
                </select>
              </label>

              {/* Vị trí ứng tuyển */}
              <label className="flex flex-col gap-gutter-xs sm:col-span-2">
                <span className="font-label text-label-md text-light-on-surface">
                  Vị trí ứng tuyển
                </span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined absolute left-3 text-light-on-surface-variant text-title-md pointer-events-none"
                  >
                    work
                  </span>
                  <input
                    type="text"
                    value={data.personal.position}
                    onChange={(e) => onChangePersonal('position', e.target.value)}
                    placeholder="Nhập vị trí muốn ứng tuyển"
                    className={inputWithIconClass}
                  />
                </div>
              </label>

              {/* Số điện thoại */}
              <label className="flex flex-col gap-gutter-xs sm:col-span-2">
                <span className="font-label text-label-md text-light-on-surface">
                  Số điện thoại
                </span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined absolute left-3 text-light-on-surface-variant text-title-md pointer-events-none"
                  >
                    call
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    value={data.personal.phone}
                    onChange={(e) => onChangePersonal('phone', e.target.value)}
                    placeholder="Nhập số điện thoại liên hệ"
                    className={inputWithIconClass}
                  />
                </div>
              </label>

              {/* Quốc tịch */}
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Quốc tịch
                </span>
                <input
                  type="text"
                  value={data.personal.nationality}
                  onChange={(e) => onChangePersonal('nationality', e.target.value)}
                  placeholder="Nhập quốc tịch"
                  className={inputBaseClass}
                />
              </label>

              {/* Dân tộc */}
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Dân tộc
                </span>
                <input
                  type="text"
                  value={data.personal.ethnicity}
                  onChange={(e) => onChangePersonal('ethnicity', e.target.value)}
                  placeholder="Nhập dân tộc"
                  className={inputBaseClass}
                />
              </label>

              {/* Địa chỉ hiện tại */}
              <label className="flex flex-col gap-gutter-xs sm:col-span-2">
                <span className="font-label text-label-md text-light-on-surface">
                  Địa chỉ hiện tại
                </span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined absolute left-3 text-light-on-surface-variant text-title-md pointer-events-none"
                  >
                    location_on
                  </span>
                  <input
                    type="text"
                    value={data.personal.address}
                    onChange={(e) => onChangePersonal('address', e.target.value)}
                    placeholder="Nhập địa chỉ nơi ở hiện tại"
                    className={inputWithIconClass}
                  />
                </div>
              </label>
            </div>
          </div>
        </details>

        {/* Section II: Trình độ học vấn */}
        <details
          open
          className="group rounded-xl border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden"
        >
          <summary className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md cursor-pointer list-none hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150">
            <div className="flex items-center gap-gutter-sm">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-light-surface-container-high text-light-primary font-headline text-label-lg">
                II
              </span>
              <span className="font-title text-title-md text-light-on-surface">
                Trình độ học vấn
              </span>
            </div>
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-light-on-surface-variant transition-transform duration-150 group-open:rotate-180"
            >
              expand_more
            </span>
          </summary>

          <div className="px-gutter-lg pb-gutter-lg pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-md">
            <div id="edu-form-list" className="flex flex-col gap-gutter-md">
              {data.education.map((edu, idx) => (
                <div
                  key={idx}
                  className="flex flex-col gap-gutter-sm p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-title text-title-sm text-light-primary">
                      Học vấn #{idx + 1}
                    </span>
                    {data.education.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onRemoveEducation(idx)}
                        className="inline-flex items-center gap-gutter-xs text-light-error hover:underline font-label text-label-md cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                          delete
                        </span>
                        <span>Xóa</span>
                      </button>
                    )}
                  </div>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      Trình độ học vấn
                    </span>
                    <input
                      type="text"
                      value={edu.level}
                      onChange={(e) =>
                        onUpdateEducation(idx, 'level', e.target.value)
                      }
                      placeholder="Nhập bằng cấp, chuyên ngành và thời gian học"
                      className={inputBaseClass}
                    />
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      Tên trường
                    </span>
                    <input
                      type="text"
                      value={edu.school}
                      onChange={(e) =>
                        onUpdateEducation(idx, 'school', e.target.value)
                      }
                      placeholder="Nhập tên trường / cơ sở đào tạo"
                      className={inputBaseClass}
                    />
                  </label>
                </div>
              ))}
            </div>

            <button
              id="btn-add-edu"
              type="button"
              onClick={onAddEducation}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-lg border border-dashed border-light-primary text-light-primary hover:bg-light-surface-container-low font-label text-label-md transition-colors duration-150 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                add
              </span>
              <span>Thêm trình độ học vấn</span>
            </button>
          </div>
        </details>

        {/* Section III: Kinh nghiệm làm việc */}
        <details
          open
          className="group rounded-xl border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden"
        >
          <summary className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md cursor-pointer list-none hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150">
            <div className="flex items-center gap-gutter-sm">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-light-surface-container-high text-light-primary font-headline text-label-lg">
                III
              </span>
              <span className="font-title text-title-md text-light-on-surface">
                Kinh nghiệm làm việc
              </span>
            </div>
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-light-on-surface-variant transition-transform duration-150 group-open:rotate-180"
            >
              expand_more
            </span>
          </summary>

          <div className="px-gutter-lg pb-gutter-lg pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-md">
            <div id="exp-form-list" className="flex flex-col gap-gutter-md">
              {data.experience.map((exp, idx) => {
                const labelTitle =
                  idx === 0
                    ? '1. Công việc gần nhất'
                    : `${idx + 1}. Công việc trước đó`;
                return (
                  <div
                    key={idx}
                    className="flex flex-col gap-gutter-md p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-title text-title-sm text-light-primary">
                        {labelTitle}
                      </span>
                      {data.experience.length > 1 && (
                        <button
                          type="button"
                          onClick={() => onRemoveExperience(idx)}
                          className="inline-flex items-center gap-gutter-xs text-light-error hover:underline font-label text-label-md cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                            delete
                          </span>
                          <span>Xóa</span>
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-light-on-surface">
                          Thời gian
                        </span>
                        <input
                          type="text"
                          value={exp.time}
                          onChange={(e) =>
                            onUpdateExperience(idx, 'time', e.target.value)
                          }
                          placeholder="MM/YYYY – MM/YYYY"
                          className={inputBaseClass}
                        />
                      </label>

                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-light-on-surface">
                          Tên công ty
                        </span>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) =>
                            onUpdateExperience(idx, 'company', e.target.value)
                          }
                          placeholder="Nhập tên công ty / tổ chức"
                          className={inputBaseClass}
                        />
                      </label>

                      <label className="flex flex-col gap-gutter-xs sm:col-span-2">
                        <span className="font-label text-label-md text-light-on-surface">
                          Vị trí công việc
                        </span>
                        <input
                          type="text"
                          value={exp.role}
                          onChange={(e) =>
                            onUpdateExperience(idx, 'role', e.target.value)
                          }
                          placeholder="Nhập chức danh / vị trí công việc"
                          className={inputBaseClass}
                        />
                      </label>

                      <label className="flex flex-col gap-gutter-xs sm:col-span-2">
                        <span className="font-label text-label-md text-light-on-surface">
                          Mô tả công việc (mỗi dòng một ý)
                        </span>
                        <textarea
                          rows={3}
                          value={exp.desc}
                          onChange={(e) =>
                            onUpdateExperience(idx, 'desc', e.target.value)
                          }
                          placeholder="Nhập nhiệm vụ và kết quả đạt được (mỗi dòng một gạch đầu dòng)"
                          className={inputBaseClass}
                        />
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              id="btn-add-exp"
              type="button"
              onClick={onAddExperience}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-lg border border-dashed border-light-primary text-light-primary hover:bg-light-surface-container-low font-label text-label-md transition-colors duration-150 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                add
              </span>
              <span>Thêm kinh nghiệm làm việc</span>
            </button>
          </div>
        </details>
      </div>
    </section>
  );
};
