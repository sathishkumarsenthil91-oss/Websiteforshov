import React, { useState } from 'react';
import { X, Send, Bell, Tag, Users } from 'lucide-react';
import { useCollege } from '../context/CollegeContext';
import { CircularEntity, UserRole } from '../types';

interface CreateCircularDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateCircularDialog: React.FC<CreateCircularDialogProps> = ({
  isOpen,
  onClose
}) => {
  const { currentUser, createCircular } = useCollege();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<CircularEntity['priority']>('NORMAL');
  const [targetDept, setTargetDept] = useState('ALL');
  const [targetRole, setTargetRole] = useState('ALL');

  if (!isOpen || !currentUser) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    createCircular({
      title: title.trim(),
      description: description.trim(),
      priority,
      senderRole: currentUser.role,
      senderName: `${currentUser.name} (${currentUser.role})`,
      senderDepartment: currentUser.department,
      targetDepartment: targetDept,
      targetRole: targetRole
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
      <div className="neu-card rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl neu-pill flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Bell className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Publish Official Notice / Circular</h3>
          </div>
          <button
            onClick={onClose}
            className="neu-btn p-2 rounded-2xl text-slate-500 hover:text-slate-800 dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Circular Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. End Semester Exam Instructions or Lab Viva Timetable"
              className="w-full px-4 py-2.5 rounded-2xl neu-input text-xs"
              required
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Notice Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide detailed instructions or notice points..."
              rows={4}
              className="w-full px-4 py-2.5 rounded-2xl neu-input text-xs"
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as any)}
                className="w-full px-3 py-2.5 rounded-2xl neu-input text-xs"
              >
                <option value="NORMAL">Normal</option>
                <option value="ACADEMIC">Academic</option>
                <option value="EXAM">Exam</option>
                <option value="URGENT">Urgent</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Target Dept</label>
              <select
                value={targetDept}
                onChange={(e) => setTargetDept(e.target.value)}
                className="w-full px-3 py-2.5 rounded-2xl neu-input text-xs"
              >
                <option value="ALL">All Depts</option>
                <option value="CSE">CSE</option>
                <option value="ECE">ECE</option>
                <option value="EEE">EEE</option>
                <option value="MECH">MECH</option>
                <option value="CIVIL">CIVIL</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Target Audience</label>
              <select
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full px-3 py-2.5 rounded-2xl neu-input text-xs"
              >
                <option value="ALL">Everyone</option>
                <option value="STUDENT">Students</option>
                <option value="STAFF">Faculty / Staff</option>
                <option value="HOD">HODs Only</option>
              </select>
            </div>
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
              <Send className="w-4 h-4" />
              <span>Broadcast Notice</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
