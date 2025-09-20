import {type FormEvent, useEffect, useRef, useState} from "react";
import ReactDOM from 'react-dom/client';

type FormValues = {
  name: string;
  email: string;
  years: string;
  github?: string;
};

type Props = {
  onResolve: (result: FormValues | null) => void;
};

const ModalFormPage = ({ onResolve }:Props) => {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    years: "",
    github: "",
  });
  const [errors, setErrors] = useState<{ [k in keyof FormValues]?: string }>(
      {}
  );

  const dialogRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const yearsRef = useRef<HTMLSelectElement>(null);
  const githubRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    triggerRef.current = document.activeElement as HTMLElement;
    titleRef.current?.focus()
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        close(null);
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
      triggerRef.current?.focus();
    };
  }, []);

  const validate = () => {
    const errs: typeof errors = {};

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email)) {
      errs.email = "유효한 이메일 주소를 입력해주세요.";
    }
    if (!values.name.trim()) {
      errs.name = "이름은 필수 입력 항목입니다.";
    }
    if (!values.years) {
      errs.years = "FE 경력 연차를 선택해주세요.";
    }

    return errs;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const { [field]: _, ...rest } = prev;
        return rest;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);

    if (Object.keys(errs).length === 0) {
      close(values);
    } else {
      if (errs.name) nameRef.current?.focus();
      else if (errs.email) emailRef.current?.focus();
      else if (errs.years) yearsRef.current?.focus();
      else if (errs.github) githubRef.current?.focus();
    }
  };

  const close = (result: FormValues | null) => {
    onResolve(result);
  };


  return <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="form-modal-title"
      aria-describedby="form-modal-desc"
      className="fixed inset-0 flex items-center justify-center bg-black/30"
      onClick={() => close(null)}
  >
    <div
        ref={dialogRef}
        className="bg-white rounded-2xl max-w-sm w-full max-h-[80vh] overflow-y-auto p-6 motion-safe:animate-fadeIn motion-reduce:transition-none"
        onClick={(e) => e.stopPropagation()}
    >
      <h2
          id="form-modal-title"
          ref={titleRef}
          tabIndex={-1}
          className="text-2xl font-bold mb-1"
      >
        신청 폼
      </h2>
      <p id="form-modal-desc" className="mb-4 text-sm text-gray-500">
        이메일과 FE 경력 연차 등 간단한 정보를 입력해주세요.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className={styles.label}>
          이름 / 닉네임
          <input
              ref={nameRef}
              type="text"
              className={styles.input}
              value={values.name}
              onChange={(e) => handleChange("name", e.target.value)}
          />
          {errors.name && (
              <span role="alert" className="text-red-600" aria-live="assertive">
                {errors.name}
              </span>
          )}
        </label>
        <label className={styles.label}>
          이메일
          <input
              ref={emailRef}
              type="email"
              className={styles.input}
              value={values.email}
              onChange={(e) => handleChange("email", e.target.value)}
          />
          {errors.email && (
              <span role="alert" className="text-red-600" aria-live="assertive">
                {errors.email}
              </span>
          )}
        </label>
        <label className={styles.label}>
          FE 경력 연차
          <select
              ref={yearsRef}
              className={styles.input}
              value={values.years}
              onChange={(e) => handleChange("years", e.target.value)}
          >
            <option value="">선택해주세요</option>
            <option value="1">0-3년</option>
            <option value="2">4-7년</option>
            <option value="3+">8년 이상</option>
          </select>
          {errors.years && (
              <span role="alert" className="text-red-600" aria-live="assertive">
                {errors.years}
              </span>
          )}
        </label>
        <label className={styles.label}>
          GitHub 링크 (선택)
          <input
              ref={githubRef}
              type="url"
              placeholder='https://github.com/username'
              className={styles.input}
              value={values.github}
              onChange={(e) => handleChange("github", e.target.value)}
          />
        </label>
        <div className="flex justify-end gap-2 pt-2">
          <button
              type="button"
              className="px-4 py-2.5 bg-gray-300 rounded cursor-pointer"
              onClick={() => close(null)}
          >
            취소
          </button>
          <button
              type="submit"
              className="px-4 py-2.5 bg-blue-600 text-white rounded cursor-pointer"
          >
            제출하기
          </button>
        </div>
      </form>
    </div>
  </div>;
};

const styles = {
  label:"block text-sm font-medium",
  input :"border border-gray-200 w-full p-2 rounded-sm",
}

export default ModalFormPage;

export function openFormModal(): Promise<FormValues | null> {
  return new Promise((resolve) => {
    const container = document.createElement('div');
    document.body.appendChild(container);

    const root = ReactDOM.createRoot(container);

    const handleResolve = (result: FormValues | null) => {
      root.unmount();
      container.remove();
      resolve(result);
    };

    root.render(<ModalFormPage onResolve={handleResolve} />);
  });
}
