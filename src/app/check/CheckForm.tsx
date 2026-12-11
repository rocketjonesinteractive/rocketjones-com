'use client';

import { useSearchParams } from 'next/navigation';
import { NetlifyForm } from '@/components/ui/organisms/NetlifyForm/NetlifyForm';

const TYPES = ['wordpress', 'php', 'not-sure'];

export const CheckForm = () => {
  const type = useSearchParams().get('type') ?? '';
  return (
    <NetlifyForm
      formName={'freeCheck'}
      submitLabel={'Get My Free Check'}
      successMessage={
        "Thanks. We'll take a look and send you a plain-English summary."
      }
      initialValues={{ siteType: TYPES.includes(type) ? type : '' }}
      fields={[
        { name: 'name', placeholder: 'Your Name:', required: true },
        { name: 'email', placeholder: 'Email:', type: 'email', required: true },
        { name: 'url', placeholder: 'Website or App URL:', required: true },
        {
          name: 'siteType',
          placeholder: 'What are you running?',
          type: 'select',
          options: [
            { value: 'wordpress', label: 'A WordPress website' },
            { value: 'php', label: 'A custom PHP app' },
            { value: 'not-sure', label: 'Not sure' },
          ],
        },
        { name: 'message', placeholder: 'Anything we should know? (optional)', type: 'textarea' },
      ]}
    />
  );
};
