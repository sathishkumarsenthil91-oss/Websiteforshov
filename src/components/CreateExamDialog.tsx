import React, { useState } from 'react';
import { X, Calendar, Plus, BookOpen, Clock, MapPin } from 'lucide-react';
import { useCollege } from '../context/CollegeContext';
import { DepartmentCode } from '../types';

interface CreateExamDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateExamDialog: React.FC<CreateExamDialogProps> = ({ isOpen, onClose }) => {
  const { currentUser, createExamTimetable } = useCollege();

  const [formData, setFormData] = useState({
    department: (currentUser?.department || 'CSE') as DepartmentCode,
    year: '3rd Year',
    semester: 'Sem 6',
    section: 'A',
    subjectCode: '',
    subjectName: '',
    examDate: '',
    examTime: '10:00 AM - 01:00 PM',
    examVenue: 'SHOV Central Examination Complex - Block A'
  });

  if (!isOpen || !currentUser) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.subjectCode || !formData.subjectName || !formData.examDate) return;

    createExamTimetable({
      ...formData,
      createdByRole: currentUser.role
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
      <div className="neu-card rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl neu-pill flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Calendar className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Schedule University Examination</h3>
          </div>
          <button
            onClick={onClose}
            className="neu-btn p-2 rounded-2xl text-slate-500 hover:text-slate-800 dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Subject Code</label>
              <input
                type="text"
                value={formData.subjectCode}
                onChange={(e) => setFormData({ ...formData, subjectCode: e.target.value })}
                placeholder="e.g. CS3501"
                className="w-full px-4 py-2.5 rounded-2xl neu-input text-xs font-mono"
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Department</label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value as any })}
                className="w-full px-3 py-2.5 rounded-2xl neu-input text-xs"
              >
                <option value="CSE">CSE</option>
                <option value="ECE">ECE</option>
                <option value="EEE">EEE</option>
                <option value="MECH">MECH</option>
                <option value="CIVIL">CIVIL</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Subject Name</label>
            <input
              type="text"
              value={formData.subjectName}
              onChange={(e) => setFormData({ ...formData, subjectName: e.target.value })}
              placeholder="e.g. Distributed Operating Systems"
              className="w-full px-4 py-2.5 rounded-2xl neu-input text-xs"
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Year</label>
              <input
                type="text"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl neu-input text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Semester</label>
              <input
                type="text"
                value={formData.semester}
                onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl neu-input text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Section</label>
              <input
                type="text"
                value={formData.section}
                onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl neu-input text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Exam Date</label>
              <input
                type="text"
                value={formData.examDate}
                onChange={(e) => setFormData({ ...formData, examDate: e.target.value })}
                placeholder="e.g. Sep 25, 2026"
                className="w-full px-4 py-2.5 rounded-2xl neu-input text-xs"
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Exam Time Slot</label>
              <input
                type="text"
                value={formData.examTime}
                onChange={(e) => setFormData({ ...formData, examTime: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl neu-input text-xs"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Exam Venue</label>
            <input
              type="text"
              value={formData.examVenue}
              onChange={(e) => setFormData({ ...formData, examVenue: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl neu-input text-xs"
              required
            />
          </div>

          <div className="flex items-center space-x-3 pt-3 border-t border-slate-200 dark:border-slate-800/80">
            <button
              type="button"
              onClick={onClose}
              className="neu-btn flex-1 py-2.5 rounded-2xl text-slate-700 dark:text-slate-300 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="neu-btn-primary flex-1 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-center space-x-1.5 shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Publish Exam</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
