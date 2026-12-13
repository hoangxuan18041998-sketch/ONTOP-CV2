import { useCallback, useEffect, useRef, useState } from 'react';
import { CvForm } from './components/CvForm';
import { CvPreview } from './components/CvPreview';
import { Header } from './components/Header';
import { CvData, EducationItem, ExperienceItem, PersonalInfo } from './types/cv';
import { exportCvToPdf } from './utils/exportPdf';
import { loadCvDraft, resetCvDraft, saveCvDraft } from './utils/storage';

type MobileTab = 'form' | 'preview';

export default function App() {
  const [{ data: initialData, savedAt: initialSavedAt }] = useState(() =>
    loadCvDraft(),
  );
  const [cvData, setCvData] = useState<CvData>(initialData);
  const [isSaved, setIsSaved] = useState<boolean>(true);
  const [savedAt, setSavedAt] = useState<string | null>(initialSavedAt);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [mobileTab, setMobileTab] = useState<MobileTab>('form');
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const sheetRef = useRef<HTMLElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 5000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const updateAndAutoSave = useCallback((updater: (prev: CvData) => CvData) => {
    setCvData((prev) => {
      const next = updater(prev);
      const res = saveCvDraft(next);
      setIsSaved(res.ok);
      if (res.ok) setSavedAt(res.savedAt);
      return next;
    });
  }, []);

  const handleChangePersonal = useCallback(
    <K extends keyof PersonalInfo>(field: K, value: PersonalInfo[K]) => {
      updateAndAutoSave((prev) => ({
        ...prev,
        personal: {
          ...prev.personal,
          [field]: value,
        },
      }));
    },
    [updateAndAutoSave],
  );

  const handleChangeAvatar = useCallback(
    (avatarUrl: string) => {
      updateAndAutoSave((prev) => ({
        ...prev,
        avatar: avatarUrl,
      }));
    },
    [updateAndAutoSave],
  );

  const handleUpdateEducation = useCallback(
    (index: number, field: keyof EducationItem, value: string) => {
      updateAndAutoSave((prev) => {
        const nextEdu = prev.education.map((item, idx) =>
          idx === index ? { ...item, [field]: value } : item,
        );
        return { ...prev, education: nextEdu };
      });
    },
    [updateAndAutoSave],
  );

  const handleAddEducation = useCallback(() => {
    updateAndAutoSave((prev) => ({
      ...prev,
      education: [...prev.education, { level: '', school: '' }],
    }));
  }, [updateAndAutoSave]);

  const handleRemoveEducation = useCallback(
    (index: number) => {
      updateAndAutoSave((prev) => ({
        ...prev,
        education: prev.education.filter((_, idx) => idx !== index),
      }));
    },
    [updateAndAutoSave],
  );

  const handleUpdateExperience = useCallback(
    (index: number, field: keyof ExperienceItem, value: string) => {
      updateAndAutoSave((prev) => {
        const nextExp = prev.experience.map((item, idx) =>
          idx === index ? { ...item, [field]: value } : item,
        );
        return { ...prev, experience: nextExp };
      });
    },
    [updateAndAutoSave],
  );

  const handleAddExperience = useCallback(() => {
    updateAndAutoSave((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        { time: '', company: '', role: '', desc: '' },
      ],
    }));
  }, [updateAndAutoSave]);

  const handleRemoveExperience = useCallback(
    (index: number) => {
      updateAndAutoSave((prev) => ({
        ...prev,
        experience: prev.experience.filter((_, idx) => idx !== index),
      }));
    },
    [updateAndAutoSave],
  );

  const handleSaveDraft = useCallback(() => {
    const res = saveCvDraft(cvData);
    if (res.ok) {
      setIsSaved(true);
      setSavedAt(res.savedAt);
      showToast('Đã lưu bản nháp CV vào trình duyệt (localStorage).');
    } else {
      showToast('Không thể lưu vào trình duyệt do dung lượng ảnh hoặc bộ nhớ đầy.');
    }
  }, [cvData, showToast]);

  const handleResetDefault = useCallback(() => {
    const fresh = resetCvDraft();
    setCvData(fresh);
    setIsSaved(true);
    setSavedAt(null);
    showToast('Đã xóa dữ liệu và làm mới biểu mẫu CV trống.');
  }, [showToast]);

  const handleExportPdf = useCallback(async () => {
    if (!sheetRef.current || isExporting) return;
    setIsExporting(true);
    try {
      await exportCvToPdf(sheetRef.current, cvData.personal.fullName);
      showToast('Đã tải xuống file PDF khổ A4 thành công.');
    } catch {
      showToast(
        'Đang mở hộp thoại in A4 để lưu PDF giữ nguyên ảnh và màu sắc...',
      );
      window.print();
    } finally {
      setIsExporting(false);
    }
  }, [cvData.personal.fullName, isExporting, showToast]);

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body">
      <Header
        candidateName={cvData.personal.fullName}
        isSaved={isSaved}
        savedAt={savedAt}
        isExporting={isExporting}
        onSaveDraft={handleSaveDraft}
        onExportPdf={handleExportPdf}
      />

      {/* Inline Action Toast */}
      {toastMessage && (
        <div
          id="action-toast"
          role="status"
          className="max-w-[1440px] mx-auto px-page-margin pt-gutter-md"
        >
          <div className="flex items-center justify-between gap-gutter-md px-gutter-md py-gutter-sm rounded-lg bg-light-primary text-light-on-primary">
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                check_circle
              </span>
              <span className="font-body text-body-md">{toastMessage}</span>
            </div>
            <button
              id="btn-close-toast"
              type="button"
              onClick={() => setToastMessage(null)}
              aria-label="Đóng thông báo"
              className="p-gutter-xs rounded-sm hover:bg-light-primary-container transition-colors duration-150 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Mobile View Switcher (< lg) */}
      <div
        id="mobile-view-switcher"
        className="lg:hidden max-w-[1440px] mx-auto px-page-margin pt-gutter-md"
      >
        <div className="grid grid-cols-2 gap-gutter-xs p-gutter-xs rounded-lg bg-light-surface-container border border-light-outline-variant">
          <button
            id="mobile-tab-form"
            type="button"
            onClick={() => setMobileTab('form')}
            className={`py-gutter-sm px-gutter-md rounded-md font-label text-label-lg transition-colors duration-150 cursor-pointer ${
              mobileTab === 'form'
                ? 'bg-light-surface-container-lowest text-light-primary border border-light-outline-variant'
                : 'text-light-on-surface-variant'
            }`}
          >
            Biểu mẫu nhập liệu
          </button>
          <button
            id="mobile-tab-preview"
            type="button"
            onClick={() => setMobileTab('preview')}
            className={`py-gutter-sm px-gutter-md rounded-md font-label text-label-lg transition-colors duration-150 cursor-pointer ${
              mobileTab === 'preview'
                ? 'bg-light-surface-container-lowest text-light-primary border border-light-outline-variant'
                : 'text-light-on-surface-variant'
            }`}
          >
            Xem trước CV A4
          </button>
        </div>
      </div>

      {/* Main Workspace: 2-Column Accordion Editor + Sticky Live A4 CV Preview */}
      <main className="max-w-[1440px] mx-auto px-page-margin py-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <div
          className={`lg:col-span-5 ${
            mobileTab === 'form' ? 'block' : 'hidden lg:block'
          }`}
        >
          <CvForm
            data={cvData}
            onChangePersonal={handleChangePersonal}
            onChangeAvatar={handleChangeAvatar}
            onUpdateEducation={handleUpdateEducation}
            onAddEducation={handleAddEducation}
            onRemoveEducation={handleRemoveEducation}
            onUpdateExperience={handleUpdateExperience}
            onAddExperience={handleAddExperience}
            onRemoveExperience={handleRemoveExperience}
            onResetDefault={handleResetDefault}
          />
        </div>

        <section
          id="panel-preview"
          aria-label="Bản xem trước CV trực tiếp"
          className={`lg:col-span-7 lg:sticky lg:top-24 flex-col gap-gutter-md ${
            mobileTab === 'preview' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          <CvPreview
            data={cvData}
            zoomLevel={zoomLevel}
            onZoomIn={() => setZoomLevel((z) => Math.min(110, z + 10))}
            onZoomOut={() => setZoomLevel((z) => Math.max(70, z - 10))}
            sheetRef={sheetRef}
          />
        </section>
      </main>
    </div>
  );
}
