import React, { useState } from 'react';
import { X, Save, User, Phone, Droplet, MapPin, Calendar, Building, Shield } from 'lucide-react';
import { useCollege } from '../context/CollegeContext';
import { DEPARTMENTS, DepartmentCode } from '../types';

interface EditPersonalDetailsDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EditPersonalDetailsDialog: React.FC<EditPersonalDetailsDialogProps> = ({
  isOpen,
  onClose
}) => {
  const { currentUser, updatePersonalDetails } = useCollege();

  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    bloodGroup: currentUser?.bloodGroup || 'B+ve',
    emergencyContact: currentUser?.emergencyContact || '',
    address: currentUser?.address || '',
    year: currentUser?.year || '3rd Year',
    section: currentUser?.section || 'A',
    registerNumber: currentUser?.registerNumber || '',
    rollNumber: currentUser?.rollNumber || '',
    department: currentUser?.department || 'CSE'
  });

  if (!isOpen || !currentUser) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updatePersonalDetails(formData as any);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
      <div className="neu-card rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl neu-pill flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <User className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Edit Digital ID Details</h3>
          </div>
          <button
            onClick={onClose}
            className="neu-btn p-2 rounded-2xl text-slate-500 hover:text-slate-800 dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Full Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl neu-input text-xs"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Roll Number</label>
              <input
                type="text"
                value={formData.rollNumber}
                onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl neu-input text-xs font-mono"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Register No.</label>
              <input
                type="text"
                value={formData.registerNumber}
                onChange={(e) => setFormData({ ...formData, registerNumber: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl neu-input text-xs font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Contact Phone</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl neu-input text-xs font-mono"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Blood Group</label>
              <input
                type="text"
                value={formData.bloodGroup}
                onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl neu-input text-xs font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Year / Class</label>
              <input
                type="text"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl neu-input text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Section</label>
              <input
                type="text"
                value={formData.section}
                onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl neu-input text-xs font-mono"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Emergency Contact</label>
            <input
              type="text"
              value={formData.emergencyContact}
              onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl neu-input text-xs font-mono"
              placeholder="+91 Parent / Guardian Phone"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Address</label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl neu-input text-xs"
              placeholder="Hostel / Residential Address"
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
              <Save className="w-4 h-4" />
              <span>Save & Update ID</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
