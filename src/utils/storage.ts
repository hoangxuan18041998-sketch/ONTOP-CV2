import { CvData, DEFAULT_CV_DATA } from '../types/cv';

const LEGACY_DRAFT_KEY = 'ontop_cv_guest_draft_v1';
const LEGACY_SAVED_AT_KEY = 'ontop_cv_saved_at_v1';
const STORAGE_DRAFT_KEY = 'ontop_cv_guest_draft_v2';
const STORAGE_SAVED_AT_KEY = 'ontop_cv_saved_at_v2';

export function cloneCvData(data: CvData): CvData {
  return JSON.parse(JSON.stringify(data)) as CvData;
}

export function loadCvDraft(): { data: CvData; savedAt: string | null } {
  try {
    // Clear legacy draft key that may have contained pre-filled sample data
    window.localStorage.removeItem(LEGACY_DRAFT_KEY);
    window.localStorage.removeItem(LEGACY_SAVED_AT_KEY);

    const raw = window.localStorage.getItem(STORAGE_DRAFT_KEY);
    const savedAt = window.localStorage.getItem(STORAGE_SAVED_AT_KEY);
    if (!raw) {
      return { data: cloneCvData(DEFAULT_CV_DATA), savedAt: null };
    }
    const parsed = JSON.parse(raw) as Partial<CvData>;
    if (!parsed || !parsed.personal) {
      return { data: cloneCvData(DEFAULT_CV_DATA), savedAt: null };
    }

    const experience =
      Array.isArray(parsed.experience) && parsed.experience.length > 0
        ? parsed.experience
        : cloneCvData(DEFAULT_CV_DATA).experience;

    const education =
      Array.isArray(parsed.education) && parsed.education.length > 0
        ? parsed.education
        : cloneCvData(DEFAULT_CV_DATA).education;

    const avatar =
      typeof parsed.avatar === 'string' && parsed.avatar.trim().length > 0
        ? parsed.avatar
        : '';

    return {
      data: {
        avatar,
        personal: {
          ...DEFAULT_CV_DATA.personal,
          ...parsed.personal,
        },
        education,
        experience,
      },
      savedAt,
    };
  } catch {
    return { data: cloneCvData(DEFAULT_CV_DATA), savedAt: null };
  }
}

export function saveCvDraft(data: CvData): { ok: boolean; savedAt: string } {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const savedAt = `${hh}:${mm}`;
  try {
    window.localStorage.setItem(STORAGE_DRAFT_KEY, JSON.stringify(data));
    window.localStorage.setItem(STORAGE_SAVED_AT_KEY, savedAt);
    return { ok: true, savedAt };
  } catch {
    return { ok: false, savedAt };
  }
}

export function resetCvDraft(): CvData {
  const fresh = cloneCvData(DEFAULT_CV_DATA);
  try {
    window.localStorage.removeItem(STORAGE_DRAFT_KEY);
    window.localStorage.removeItem(STORAGE_SAVED_AT_KEY);
  } catch {
    // ignore storage errors
  }
  return fresh;
}

export function readImageFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không thể đọc tệp ảnh.'));
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== 'string') {
        reject(new Error('Định dạng ảnh không hợp lệ.'));
        return;
      }

      const img = new Image();
      img.onload = () => {
        const maxDim = 900;
        let { width, height } = img;
        if (width <= maxDim && height <= maxDim && result.length < 450_000) {
          resolve(result);
          return;
        }
        const ratio = Math.min(maxDim / width, maxDim / height, 1);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.92));
      };
      img.onerror = () => resolve(result);
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}
