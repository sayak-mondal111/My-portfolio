import { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';

export function AdminEditorModal({ isOpen, onClose, data, onSave }) {
  const [formData, setFormData] = useState(data);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    setFormData(data);
  }, [data]);

  if (!isOpen || !formData) return null;

  const handleHeroChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      hero: { ...prev.hero, [field]: value },
    }));
  };

  const handleAboutChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      about: { ...prev.about, [field]: value },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg('');
    try {
      const res = await fetch('/api/portfolio', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Failed to save');
      onSave(formData);
      setStatusMsg('Saved to backend!');
      setTimeout(() => {
        setStatusMsg('');
        onClose();
      }, 900);
    } catch {
      setStatusMsg('Error: Make sure backend server is running (npm run server).');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080B14]/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Edit Portfolio Content"
    >
      <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-slate-400/20 bg-[#111827] p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-400/15 pb-4">
          <div>
            <h2 className="text-xl font-bold text-[#F8FAFC]">Portfolio CMS Editor</h2>
            <p className="text-xs text-[#94A3B8] mt-1">
              Edit your live portfolio content and save to the backend.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5"
            aria-label="Close editor"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <div className="space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#06B6D4]">
              Hero Section
            </h3>
            <div>
              <label className="block text-xs text-[#94A3B8] mb-1">Status Label</label>
              <input
                type="text"
                value={formData.hero?.statusLabel || ''}
                onChange={(e) => handleHeroChange('statusLabel', e.target.value)}
                className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-3.5 py-2.5 text-sm text-[#F8FAFC]"
              />
            </div>
            <div>
              <label className="block text-xs text-[#94A3B8] mb-1">Subtitle</label>
              <textarea
                rows={2}
                value={formData.hero?.subtitle || ''}
                onChange={(e) => handleHeroChange('subtitle', e.target.value)}
                className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-3.5 py-2.5 text-sm text-[#F8FAFC]"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[#94A3B8] mb-1">Email</label>
                <input
                  type="email"
                  value={formData.hero?.email || ''}
                  onChange={(e) => handleHeroChange('email', e.target.value)}
                  className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-3.5 py-2.5 text-sm text-[#F8FAFC]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#94A3B8] mb-1">LinkedIn URL</label>
                <input
                  type="url"
                  value={formData.hero?.linkedin || ''}
                  onChange={(e) => handleHeroChange('linkedin', e.target.value)}
                  className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-3.5 py-2.5 text-sm text-[#F8FAFC]"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-400/15">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
              About Section
            </h3>
            <div>
              <label className="block text-xs text-[#94A3B8] mb-1">About Paragraph 1</label>
              <textarea
                rows={2}
                value={formData.about?.paragraph1 || ''}
                onChange={(e) => handleAboutChange('paragraph1', e.target.value)}
                className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-3.5 py-2.5 text-sm text-[#F8FAFC]"
              />
            </div>
            <div>
              <label className="block text-xs text-[#94A3B8] mb-1">About Paragraph 2</label>
              <textarea
                rows={3}
                value={formData.about?.paragraph2 || ''}
                onChange={(e) => handleAboutChange('paragraph2', e.target.value)}
                className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-3.5 py-2.5 text-sm text-[#F8FAFC]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-400/15">
            <span className="text-xs text-[#06B6D4]">{statusMsg}</span>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#06B6D4] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Save Changes'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
