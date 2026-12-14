import React from 'react';
import { Plus } from 'lucide-react';
import type{ NewJobApplication } from '../types/application';
import { useApplicationForm } from '../hooks/useApplicationForm';
import { Modal } from './Modal';

interface AddApplicationModalProps {
  onClose: () => void;
  onAdd: (newApp: NewJobApplication) => Promise<void>;
}

export const AddApplicationModal: React.FC<AddApplicationModalProps> = ({
  onClose,
  onAdd,
}) => {
  const { values, errors, isSubmitting, handleChange, handleSubmit } =
    useApplicationForm(onAdd, onClose);

  return (
    <Modal title="Add New Application" onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="company" className="block text-xs font-semibold text-slate-700 mb-1">
              Company *
            </label>
            <input
              id="company"
              name="company"
              autoFocus
              type="text"
              placeholder="e.g. Qonto, Doctolib"
              value={values.company}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 ${
                errors.company
                  ? 'border-red-400 focus:ring-red-500'
                  : 'border-slate-300 focus:ring-indigo-500'
              }`}
            />
            {errors.company && <p className="text-xs text-red-500 mt-1">{errors.company}</p>}
          </div>

          <div>
            <label htmlFor="position" className="block text-xs font-semibold text-slate-700 mb-1">
              Position *
            </label>
            <input
              id="position"
              name="position"
              type="text"
              placeholder="Frontend Developer"
              value={values.position}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 ${
                errors.position
                  ? 'border-red-400 focus:ring-red-500'
                  : 'border-slate-300 focus:ring-indigo-500'
              }`}
            />
            {errors.position && <p className="text-xs text-red-500 mt-1">{errors.position}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="location" className="block text-xs font-semibold text-slate-700 mb-1">
              Location / Mode
            </label>
            <input
              id="location"
              name="location"
              type="text"
              placeholder="Paris / Hybrid or Remote"
              value={values.location}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="salary" className="block text-xs font-semibold text-slate-700 mb-1">
              Salary Range
            </label>
            <input
              id="salary"
              name="salary"
              type="text"
              placeholder="45k - 55k €"
              value={values.salary}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="status" className="block text-xs font-semibold text-slate-700 mb-1">
              Stage (Status)
            </label>
            <select
              id="status"
              name="status"
              value={values.status}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="wishlist">Wishlist</option>
              <option value="applied">Applied</option>
              <option value="interview">Interview</option>
              <option value="offer">Offer</option>
            </select>
          </div>

          <div>
            <label htmlFor="appliedDate" className="block text-xs font-semibold text-slate-700 mb-1">
              Applied Date
            </label>
            <input
              id="appliedDate"
              name="appliedDate"
              type="date"
              value={values.appliedDate}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div>
          <label htmlFor="jobUrl" className="block text-xs font-semibold text-slate-700 mb-1">
            Job Link (URL)
          </label>
          <input
            id="jobUrl"
            name="jobUrl"
            type="url"
            placeholder="https://welcometothejungle.com..."
            value={values.jobUrl}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 ${
              errors.jobUrl
                ? 'border-red-400 focus:ring-red-500'
                : 'border-slate-300 focus:ring-indigo-500'
            }`}
          />
          {errors.jobUrl && <p className="text-xs text-red-500 mt-1">{errors.jobUrl}</p>}
        </div>

        <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            {isSubmitting ? 'Saving...' : 'Add Application'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
