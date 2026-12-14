import { useState } from 'react';
import type{ NewJobApplication } from '../types/application';

type FormErrors = Partial<Record<keyof NewJobApplication, string>>;

const createInitialState = (): NewJobApplication => ({
  company: '',
  position: '',
  location: 'Remote (EU)',
  salary: '',
  jobUrl: '',
  appliedDate: new Date().toISOString().split('T')[0],
  status: 'wishlist',
});

export const useApplicationForm = (
  onSubmitSuccess: (data: NewJobApplication) => Promise<void>,
  onClose: () => void
) => {
  const [values, setValues] = useState<NewJobApplication>(createInitialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof NewJobApplication]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!values.company.trim()) {
      nextErrors.company = 'Please specify the company name';
    }
    if (!values.position.trim()) {
      nextErrors.position = 'Please specify the job position';
    }
    if (values.jobUrl && values.jobUrl.trim()) {
      try {
        new URL(values.jobUrl.trim());
      } catch {
        nextErrors.jobUrl = 'Please enter a valid URL (starting with http:// or https://)';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await onSubmitSuccess({
        ...values,
        company: values.company.trim(),
        position: values.position.trim(),
        location: values.location.trim() || 'Remote',
        salary: values.salary?.trim() || undefined,
        jobUrl: values.jobUrl?.trim() || undefined,
      });
      onClose();
    } catch {
      // Мережеву помилку показує глобальний ErrorToast
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
  };
};
