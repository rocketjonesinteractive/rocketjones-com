'use client';

import { ChangeEvent, FormEvent, useState } from 'react';
import { TextInput } from '@/components/ui/atoms/TextInput/TextInput';
import { TextArea } from '@/components/ui/atoms/TextArea/TextArea';
import { Button } from '@/components/ui/atoms/Button/Button';
import { Loading } from '@/components/ui/atoms/Loading/Loading';
import { fetchWithTimeout } from '@/utils/fetch';

// Every form name and field used here must also be declared in /public/netlify-form.html,
// otherwise Netlify won't accept the submission.

export type NetlifyField = {
  name: string;
  placeholder: string;
  type?: 'text' | 'email' | 'textarea' | 'select';
  options?: { value: string; label: string }[];
  required?: boolean;
};

const EMAIL_RE = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

export const NetlifyForm = ({
  formName,
  fields,
  submitLabel,
  successMessage,
  initialValues = {},
  className = '',
}: {
  formName: string;
  fields: NetlifyField[];
  submitLabel: string;
  successMessage: string;
  initialValues?: Record<string, string>;
  className?: string;
}) => {
  const empty = Object.fromEntries(fields.map((f) => [f.name, initialValues[f.name] ?? '']));
  const [values, setValues] = useState<Record<string, string>>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const next: Record<string, string> = {};
    for (const f of fields) {
      const v = values[f.name]?.trim();
      if (f.required && !v) next[f.name] = 'This field is required.';
      else if (f.type === 'email' && v && !EMAIL_RE.test(v))
        next[f.name] = 'That email address is invalid.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    const formData: any = new FormData(e.currentTarget);
    fetchWithTimeout('/favicon.ico', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData).toString(),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status}). Please try again.`);
        setStatus('success');
        window.dataLayer?.push({ event: 'form_submission', form_name: formName });
      })
      .catch((error) => {
        setSubmitError(
          error.name === 'AbortError'
            ? 'Request timed out. Please try again.'
            : error.message || String(error),
        );
        setStatus('error');
      });
  };

  if (status === 'success') {
    return (
      <div className={`flex animate-fadeIn flex-col items-center justify-center ${className}`}>
        <div className={'font-heading text-xl font-bold uppercase text-black'}>Thank You</div>
        <p className={'text-center text-sm [text-wrap:balance]'}>{successMessage}</p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className={`flex flex-col items-center justify-center ${className}`}>
        <div className={'font-heading text-xl font-bold uppercase text-black'}>Error</div>
        <p className={'mt-2 text-center text-sm text-red [text-wrap:balance]'}>{submitError}</p>
        <Button variant={'tertiary'} className={'mt-8'} onClick={() => setStatus('idle')}>
          Back to Form
        </Button>
      </div>
    );
  }

  return (
    <form
      data-netlify="true"
      name={formName}
      method="post"
      onSubmit={handleSubmit}
      noValidate
      className={`flex animate-fadeIn flex-col gap-4 ${className}`}
    >
      <input type="hidden" name="form-name" value={formName} />
      {fields.map((f) => {
        if (f.type === 'textarea') {
          return (
            <TextArea
              key={f.name}
              name={f.name}
              placeholder={f.placeholder}
              value={values[f.name]}
              error={errors[f.name]}
              onChange={handleChange}
            />
          );
        }
        if (f.type === 'select') {
          return (
            <div key={f.name}>
              <select
                name={f.name}
                value={values[f.name]}
                onChange={handleChange}
                aria-label={f.placeholder}
                className={`w-full border border-greyBorder bg-white px-4 py-3 text-sm text-grey focus:border-zinc-500 focus-visible:outline-none ${
                  errors[f.name] ? 'border-red' : ''
                }`}
              >
                <option value="">{f.placeholder}</option>
                {f.options?.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              {errors[f.name] && <div className={'mt-1 text-sm text-red'}>{errors[f.name]}</div>}
            </div>
          );
        }
        return (
          <TextInput
            key={f.name}
            name={f.name}
            type={f.type === 'email' ? 'email' : 'text'}
            placeholder={f.placeholder}
            value={values[f.name]}
            error={errors[f.name]}
            onChange={handleChange}
          />
        );
      })}
      <div className={'mt-4 flex justify-center'}>
        <Button
          variant={'tertiary'}
          type={'submit'}
          disabled={status === 'submitting'}
          className={'max-h-[42px]'}
        >
          {status === 'submitting' ? (
            <div className={'flex items-center'}>
              Sending <Loading />
            </div>
          ) : (
            submitLabel
          )}
        </Button>
      </div>
    </form>
  );
};
