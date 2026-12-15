
import { useEffect, useId, useRef, useState } from 'react';
import { Button } from '../../common/Button/Button';
import { useMotion } from '../../../app/providers/MotionProvider';
import { submitForm } from '../../../lib/submitForm';
import './PageKit.css';
import './FormMedia.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Exactly 10 digits, starting with 6, 7, 8, or 9
const PHONE_RE = /^[6-9]\d{9}$/;

function validateField(f, value) {
  const empty =
    value === undefined ||
    value === null ||
    value === '' ||
    value === false;

  if (f.required && empty) {
    return f.type === 'checkbox'
      ? 'Please tick this box to continue.'
      : 'This field is required.';
  }

  if (empty) return '';

  if (f.type === 'email' && !EMAIL_RE.test(value)) {
    return 'Enter a valid email address.';
  }

  if (f.type === 'tel' && !PHONE_RE.test(value)) {
    return 'Enter a valid 10-digit mobile number starting with 6-9.';
  }

  if (f.type === 'url' && !/^https?:\/\/.+\..+/i.test(value)) {
    return 'Enter a full link starting with https://';
  }

  if (f.maxLength && String(value).length > f.maxLength) {
    return `Keep this under ${f.maxLength} characters.`;
  }

  if (f.type === 'file' && value instanceof File) {
    if (f.accept && !value.name.toLowerCase().endsWith(f.accept)) {
      return `Upload a ${f.accept.replace('.', '').toUpperCase()} file.`;
    }

    if (f.maxMb && value.size > f.maxMb * 1024 * 1024) {
      return `File is too large (max ${f.maxMb} MB).`;
    }
  }

  return '';
}

function Field({ field, value, error, onChange }) {
  const id = useId();
  const errId = `${id}-err`;

  const common = {
    id,
    name: field.name,
    required: field.required,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': error ? errId : undefined,
  };

  // Checkbox field
  if (field.type === 'checkbox') {
    return (
      <div
        className="tanvox-pg-field"
        data-invalid={error ? 'true' : undefined}
      >
        <label className="tanvox-pg-check" htmlFor={id}>
          <input
            {...common}
            type="checkbox"
            checked={!!value}
            onChange={(e) =>
              onChange(field.name, e.target.checked)
            }
          />

          <span>{field.label}</span>
        </label>

        {error && (
          <span
            id={errId}
            className="tanvox-pg-error"
            role="alert"
          >
            {error}
          </span>
        )}
      </div>
    );
  }

  let control;

  // Select field
  if (field.type === 'select') {
    control = (
      <select
        {...common}
        value={value ?? ''}
        onChange={(e) =>
          onChange(field.name, e.target.value)
        }
      >
        <option value="">
          {field.placeholder || 'Select...'}
        </option>

        {field.options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    );

  // Textarea field
  } else if (field.type === 'textarea') {
    control = (
      <textarea
        {...common}
        maxLength={field.maxLength}
        placeholder={field.placeholder}
        value={value ?? ''}
        onChange={(e) =>
          onChange(field.name, e.target.value)
        }
      />
    );

  // File field
  } else if (field.type === 'file') {
    control = (
      <input
        {...common}
        type="file"
        accept={field.accept}
        onChange={(e) =>
          onChange(field.name, e.target.files?.[0] || null)
        }
      />
    );

  // Other input fields
  } else {
    control = (
      <input
        {...common}
        type={field.type || 'text'}
        placeholder={field.placeholder}
        autoComplete={field.autoComplete}

        // Mobile number input restrictions
        inputMode={
          field.type === 'tel' ? 'numeric' : undefined
        }

        maxLength={
          field.type === 'tel'
            ? 10
            : field.maxLength
        }

        value={value ?? ''}

        onChange={(e) => {
          let inputValue = e.target.value;

          if (field.type === 'tel') {
            // Remove everything except digits
            inputValue = inputValue.replace(/\D/g, '');

            // Allow maximum 10 digits
            inputValue = inputValue.slice(0, 10);
          }

          onChange(field.name, inputValue);
        }}
      />
    );
  }

  return (
    <div
      className="tanvox-pg-field"
      data-invalid={error ? 'true' : undefined}
    >
      <label htmlFor={id}>
        {field.label}

        {field.required && (
          <i aria-hidden="true"> *</i>
        )}
      </label>

      {control}

      {field.help && !error && (
        <span className="tanvox-pg-help">
          {field.help}
        </span>
      )}

      {error && (
        <span
          id={errId}
          className="tanvox-pg-error"
          role="alert"
        >
          {error}
        </span>
      )}
    </div>
  );
}

/**
 * Typing-style text animation used for the step label
 * when a step changes.
 *
 * Words stay together so the line can wrap on phones.
 * Each letter fades up in sequence.
 * Full text is rendered once for screen readers.
 */
function TypedText({ text }) {
  const words = String(text).split(' ');
  let n = 0;

  return (
    <>
      <span className="tanvox-pg-sr">
        {text}
      </span>

      <span aria-hidden="true">
        {words.map((word, wi) => (
          <span key={`${word}-${wi}`}>
            <span className="tanvox-pg-word">
              {[...word].map((ch, ci) => {
                const idx = n;
                n += 1;

                return (
                  <span
                    key={ci}
                    className="tanvox-pg-char"
                    style={{ '--ci': idx }}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>

            {wi < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </>
  );
}

/**
 * steps: [
 *   {
 *     title,
 *     image?,
 *     imageAlt?,
 *     imageBg?,
 *     fields: [
 *       { name, label, type, required, options, ... }
 *     ]
 *   }
 * ]
 *
 * Fields with half: true are paired two per row.
 * If a step has an image, it appears beside the form.
 * Image changes when the step changes.
 */

export function FormKit({
  kind,
  steps,
  submitLabel = 'Send message',
  success,
  initial = {},
  onSuccess,
}) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [stepIdx, setStepIdx] = useState(0);
  const [status, setStatus] = useState('idle');

  // idle | sending | done | failed
  const hpRef = useRef(null);
  const formRef = useRef(null);

  const [navigated, setNavigated] = useState(false);

  // next | back
  const [dir, setDir] = useState('next');

  const { lenisRef, reduce } = useMotion();

  const multi = steps.length > 1;
  const step = steps[stepIdx];

  // Update field value
  const setValue = (name, v) => {
    setValues((p) => ({
      ...p,
      [name]: v,
    }));

    if (errors[name]) {
      setErrors((p) => ({
        ...p,
        [name]: '',
      }));
    }
  };

  // Navigate between form steps
  const goToStep = (index, direction) => {
    setDir(direction);
    setNavigated(true);
    setStepIdx(index);
  };

  // Scroll form into view after Next / Back
  useEffect(() => {
    if (!navigated) return;

    const el = formRef.current;

    if (!el) return;

    const top = el.getBoundingClientRect().top;

    if (top >= 90) return;

    const y = top + window.scrollY - 110;

    if (lenisRef?.current) {
      lenisRef.current.scrollTo(y, {
        duration: 0.9,
      });
    } else {
      window.scrollTo({
        top: y,
        behavior: reduce ? 'auto' : 'smooth',
      });
    }
  }, [stepIdx, navigated, lenisRef, reduce]);

  // Validate current step
  const validateStep = (s) => {
    const next = {};

    s.fields.forEach((f) => {
      const msg = validateField(f, values[f.name]);

      if (msg) {
        next[f.name] = msg;
      }
    });

    setErrors((p) => ({
      ...p,
      ...next,
    }));

    // Focus first invalid field
    if (Object.keys(next).length) {
      const first = s.fields.find(
        (f) => next[f.name]
      );

      requestAnimationFrame(() => {
        document
          .querySelector(`[name="${first.name}"]`)
          ?.focus();
      });
    }

    return Object.keys(next).length === 0;
  };

  // Form submission
  const onSubmit = async (e) => {
    e.preventDefault();

    if (!validateStep(step)) return;

    // Go to next step if available
    if (multi && stepIdx < steps.length - 1) {
      goToStep(stepIdx + 1, 'next');
      return;
    }

    // Honeypot: silently drop bots
    if (hpRef.current?.value) return;

    setStatus('sending');

    try {
      await submitForm(kind, values);

      setStatus('done');

      onSuccess?.(values);
    } catch {
      setStatus('failed');
    }
  };

  // Success screen
  if (status === 'done') {
    const name = values.name || values.fullName || '';

    const done = (
      <div
        className="tanvox-pg-success"
        role="status"
      >
        <h3>
          {success?.title?.replace(
            '{name}',
            name.split(' ')[0] || 'there'
          ) || 'Thank you.'}
        </h3>

        <p>
          {success?.text ||
            'We have received your submission and will be in touch.'}
        </p>
      </div>
    );

    if (!success?.image) return done;

    return (
      <div className="tanvox-pg-form-layout">
        <figure
          className="tanvox-pg-form-media"
          key="done"
          style={
            success.imageBg
              ? { '--media-bg': success.imageBg }
              : undefined
          }
        >
          <img
            src={success.image}
            alt={success.imageAlt || ''}
            loading="eager"
            decoding="async"
          />
        </figure>

        <div className="tanvox-pg-form-done">
          {done}
        </div>
      </div>
    );
  }

  // Group fields into rows
  const rows = [];

  for (let i = 0; i < step.fields.length; i += 1) {
    const f = step.fields[i];
    const nxt = step.fields[i + 1];

    if (f.half && nxt?.half) {
      rows.push([f, nxt]);
      i += 1;
    } else {
      rows.push([f]);
    }
  }

  const hasMedia = Boolean(step.image);

  // Main form
  const formEl = (
    <form
      ref={formRef}
      className={`tanvox-pg-form${
        navigated ? ' is-stepping' : ''
      }`}
      data-dir={dir}
      onSubmit={onSubmit}
      noValidate
    >
      {/* Progress and step label */}
      {multi && (
        <>
          <div
            className="tanvox-pg-progress"
            aria-hidden="true"
          >
            {steps.map((s, i) => (
              <i
                key={s.title}
                className={
                  i <= stepIdx ? 'is-done' : ''
                }
              />
            ))}
          </div>

          <div
            className="tanvox-pg-step-label"
            key={`label-${stepIdx}`}
          >
            {navigated ? (
              <TypedText
                text={`STEP ${stepIdx + 1} OF ${
                  steps.length
                } · ${step.title.toUpperCase()}`}
              />
            ) : (
              <>
                STEP {stepIdx + 1} OF {steps.length} ·{' '}
                {step.title.toUpperCase()}
              </>
            )}
          </div>
        </>
      )}

      {/* Form fields */}
      {rows.map((row, rowIndex) => (
        <div
          key={row.map((f) => f.name).join('-')}
          className={
            row.length === 2
              ? 'tanvox-pg-step-row tanvox-pg-form-row'
              : 'tanvox-pg-step-row'
          }
          style={{ '--i': rowIndex }}
        >
          {row.map((f) => (
            <Field
              key={f.name}
              field={f}
              value={values[f.name]}
              error={errors[f.name]}
              onChange={setValue}
            />
          ))}
        </div>
      ))}

      {/* Honeypot field */}
      <div
        className="tanvox-pg-hp"
        aria-hidden="true"
      >
        <label>
          Leave this field empty

          <input
            ref={hpRef}
            type="text"
            name="website_url"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      {/* Submission error */}
      {status === 'failed' && (
        <div
          className="tanvox-pg-submit-error"
          role="alert"
        >
          Something went wrong sending this.
          Please try again or email us directly.
        </div>
      )}

      {/* Navigation buttons */}
      <div className="tanvox-pg-form-nav">
        {multi && stepIdx > 0 && (
          <Button
            variant="ghost"
            magnetic={false}
            onClick={() =>
              goToStep(stepIdx - 1, 'back')
            }
          >
            Back
          </Button>
        )}

        <Button
          type="submit"
          variant="primary"
          arrow
          disabled={status === 'sending'}
        >
          {status === 'sending'
            ? 'Sending...'
            : multi && stepIdx < steps.length - 1
              ? 'Next'
              : submitLabel}
        </Button>
      </div>
    </form>
  );

  // Render form without image
  if (!hasMedia) return formEl;

  // Render form with side image
  return (
    <div className="tanvox-pg-form-layout">
      <figure
        className="tanvox-pg-form-media"
        key={stepIdx}
        style={
          step.imageBg
            ? { '--media-bg': step.imageBg }
            : undefined
        }
      >
        <img
          src={step.image}
          alt={step.imageAlt || ''}
          loading="eager"
          decoding="async"
        />
      </figure>

      {formEl}
    </div>
  );
}
