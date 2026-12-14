// client/src/components/ProjectsModal.jsx
import React, { useState, useEffect } from 'react';
import { X, Folder, Calendar, Trash2, ArrowRight, Download, Sparkles, RefreshCw } from 'lucide-react';

export default function ProjectsModal({ isOpen, onClose, onLoadProject }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProjects = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/projects');
      const data = await res.json();
      if (data.success) {
        setProjects(data.projects || []);
      }
    } catch (err) {
      setError('Failed to load projects from server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchProjects();
    }
  }, [isOpen]);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      setProjects(prev => prev.filter(p => p.id !== id));
    } catch (e) {
      console.error('Delete project failed:', e);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Folder size={17} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Saved Projects & Workspaces</h3>
              <p className="text-[10px] text-slate-500">Persistent storage on Veyqora Engine</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={fetchProjects}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Refresh"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-3">
          {loading ? (
            <div className="py-12 text-center text-xs text-slate-500 flex flex-col items-center gap-2">
              <RefreshCw size={20} className="animate-spin text-indigo-600" />
              <span>Loading saved projects...</span>
            </div>
          ) : projects.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center text-xl">
                📂
              </div>
              <p className="text-xs font-bold text-slate-700">No saved projects yet</p>
              <p className="text-[11px] text-slate-400 max-w-xs mx-auto">
                Generate an app using the prompt builder and click "Save Project" in the studio toolbar to persist it here.
              </p>
            </div>
          ) : (
            projects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => {
                  onLoadProject(proj);
                  onClose();
                }}
                className="p-3.5 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/30 transition-all cursor-pointer group flex items-center justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span 
                      className="w-2.5 h-2.5 rounded-full shrink-0" 
                      style={{ backgroundColor: proj.theme?.primary || '#4F46E5' }} 
                    />
                    <h4 className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {proj.name}
                    </h4>
                    <span className="text-[9px] px-1.5 py-0.2 rounded-md bg-slate-100 text-slate-600 font-mono">
                      {proj.items?.length || 0} items
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 line-clamp-1">{proj.tagline || 'Custom Android Solution'}</p>
                  <div className="flex items-center gap-2 text-[9px] text-slate-400 font-mono">
                    <Calendar size={10} />
                    <span>{new Date(proj.updatedAt || proj.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={(e) => handleDelete(proj.id, e)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    title="Delete project"
                  >
                    <Trash2 size={13} />
                  </button>
                  <button
                    className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[10px] flex items-center gap-1 shadow-2xs transition-all"
                  >
                    Load <ArrowRight size={10} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
