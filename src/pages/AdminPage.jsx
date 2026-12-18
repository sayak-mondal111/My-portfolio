import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Save, ArrowLeft, Plus, Trash2, CheckCircle2, Lock, LogOut } from 'lucide-react';

const ADMIN_USER = import.meta.env.VITE_ADMIN_USER || 'sayak';
const ADMIN_PASS = import.meta.env.VITE_ADMIN_PASS || 'Sayak@2026';

const tabs = [
  'Hero',
  'About',
  'Expertise',
  'Experience',
  'Projects',
  'Playbook',
  'Workflow',
  'Learning',
  'Media & Links',
];

export function AdminPage({ data, onSave }) {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem('admin_auth') === 'true'
  );
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('Hero');
  const [formData, setFormData] = useState(data);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginUser.trim() === ADMIN_USER && loginPass === ADMIN_PASS) {
      sessionStorage.setItem('admin_auth', 'true');
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Invalid User ID or Password.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_auth');
    setIsAuthenticated(false);
    setLoginUser('');
    setLoginPass('');
  };

  useEffect(() => {
    setFormData(data);
  }, [data]);

  const handleSaveAll = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg('');
    try {
      const res = await fetch('/api/portfolio', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Save failed');
      onSave(formData);
      setStatusMsg('All changes saved to backend!');
    } catch {
      setStatusMsg('Error: Make sure backend server is running (npm run server).');
    } finally {
      setSaving(false);
    }
  };

  const handleFileUpload = (file, onResult) => {
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      setStatusMsg('File too large (max 1.5 MB for direct upload). Use a URL for larger files.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => onResult(reader.result);
    reader.readAsDataURL(file);
  };

  const updateHero = (field, value) => {
    setFormData((prev) => ({ ...prev, hero: { ...prev.hero, [field]: value } }));
  };

  const updateAbout = (field, value) => {
    setFormData((prev) => ({ ...prev, about: { ...prev.about, [field]: value } }));
  };

  const projects = formData.projects || [];
  const updateProject = (idx, field, value) => {
    const next = [...projects];
    next[idx] = { ...next[idx], [field]: value };
    setFormData((prev) => ({ ...prev, projects: next }));
  };

  const addProject = () => {
    setFormData((prev) => ({
      ...prev,
      projects: [
        ...(prev.projects || []),
        {
          id: `project-${Date.now()}`,
          name: 'New Project',
          industry: 'Digital',
          overview: 'Short project overview...',
          mediaUrl: '',
        },
      ],
    }));
  };

  const removeProject = (idx) => {
    const next = projects.filter((_, i) => i !== idx);
    setFormData((prev) => ({ ...prev, projects: next }));
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#080B16] text-[#F5F7FF] flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-400/20 bg-[#121A2B]/90 p-7 sm:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-xl bg-[#725CFF]/15 border border-[#725CFF]/30 p-2.5 text-[#725CFF]">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Admin Login</h1>
              <p className="text-xs text-[#94A3B8]">Sign in to manage your portfolio</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">User ID</label>
              <input
                type="text"
                required
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                placeholder="Enter User ID"
                className="w-full rounded-xl border border-slate-400/15 bg-[#080B16] px-4 py-2.5 text-sm text-[#F5F7FF] focus:border-[#725CFF] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">Password</label>
              <input
                type="password"
                required
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="Enter Password"
                className="w-full rounded-xl border border-slate-400/15 bg-[#080B16] px-4 py-2.5 text-sm text-[#F5F7FF] focus:border-[#725CFF] focus:outline-none"
              />
            </div>

            {loginError && (
              <p className="text-xs text-red-400 font-medium">{loginError}</p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#725CFF] to-[#20D9E8] py-2.5 text-sm font-semibold text-white shadow-lg hover:opacity-95 transition-opacity"
            >
              Sign In
            </button>
          </form>

          <div className="mt-5 text-center">
            <Link to="/" className="text-xs font-mono text-[#94A3B8] hover:text-[#20D9E8]">
              &larr; Back to Portfolio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080B14] text-[#F8FAFC] p-6 sm:p-10">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-400/15 pb-6">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-mono text-[#06B6D4] hover:underline mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Portfolio
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold">Portfolio Admin CMS</h1>
            <p className="text-sm text-[#94A3B8] mt-1">
              Edit all sections, text, images, and video URLs.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-400/20 bg-[#121A2B] px-4 py-2.5 text-xs font-semibold text-[#94A3B8] hover:text-[#F5F7FF] transition-colors"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
            <button
              type="button"
              onClick={handleSaveAll}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#725CFF] to-[#20D9E8] px-5 py-2.5 text-sm font-semibold text-white shadow-lg disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Save All Changes'}</span>
            </button>
          </div>
        </div>

        {statusMsg && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#06B6D4]/30 bg-[#06B6D4]/10 px-4 py-3 text-sm text-[#06B6D4]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}

        {/* Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                activeTab === tab
                  ? 'bg-[#6366F1] text-white'
                  : 'border border-slate-400/15 bg-[#111827] text-[#94A3B8] hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <form onSubmit={handleSaveAll} className="mt-8 rounded-2xl border border-slate-400/15 bg-[#111827]/90 p-6 sm:p-8 space-y-6">
          {activeTab === 'Hero' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">Status Label</label>
                <input
                  type="text"
                  value={formData.hero?.statusLabel || ''}
                  onChange={(e) => updateHero('statusLabel', e.target.value)}
                  className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">Heading Prefix</label>
                  <input
                    type="text"
                    value={formData.hero?.headingPrefix || ''}
                    onChange={(e) => updateHero('headingPrefix', e.target.value)}
                    className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">Heading Highlight</label>
                  <input
                    type="text"
                    value={formData.hero?.headingHighlight || ''}
                    onChange={(e) => updateHero('headingHighlight', e.target.value)}
                    className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">Subtitle</label>
                <textarea
                  rows={3}
                  value={formData.hero?.subtitle || ''}
                  onChange={(e) => updateHero('subtitle', e.target.value)}
                  className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">
                  Hero Portrait Image / Video (URL or Upload File)
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    placeholder="https://example.com/your-photo.jpg (or upload below)"
                    value={formData.hero?.mediaUrl || ''}
                    onChange={(e) => updateHero('mediaUrl', e.target.value)}
                    className="flex-1 rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                  />
                  <label className="inline-flex items-center justify-center rounded-xl border border-[#20D9E8]/40 bg-[#20D9E8]/10 px-4 py-2.5 text-xs font-semibold text-[#20D9E8] cursor-pointer hover:bg-[#20D9E8]/20 transition-colors shrink-0">
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/*,video/*"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e.target.files?.[0], (url) => updateHero('mediaUrl', url))
                      }
                    />
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'About' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">About Heading</label>
                <input
                  type="text"
                  value={formData.about?.heading || ''}
                  onChange={(e) => updateAbout('heading', e.target.value)}
                  className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">Paragraph 1</label>
                <textarea
                  rows={3}
                  value={formData.about?.paragraph1 || ''}
                  onChange={(e) => updateAbout('paragraph1', e.target.value)}
                  className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">Paragraph 2</label>
                <textarea
                  rows={3}
                  value={formData.about?.paragraph2 || ''}
                  onChange={(e) => updateAbout('paragraph2', e.target.value)}
                  className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                />
              </div>
            </div>
          )}

          {activeTab === 'Expertise' && (
            <div className="space-y-4">
              <p className="text-sm text-[#94A3B8]">
                Manage your skill categories (comma-separated skills).
              </p>
              {['Project Management', 'Digital Marketing', 'Technical Knowledge', 'Tools & Platforms'].map((cat) => (
                <div key={cat}>
                  <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">{cat}</label>
                  <input
                    type="text"
                    placeholder="Skill 1, Skill 2, Skill 3..."
                    value={formData.expertise?.[cat] || ''}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        expertise: { ...(prev.expertise || {}), [cat]: e.target.value },
                      }))
                    }
                    className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Experience' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">Company</label>
                  <input
                    type="text"
                    value={formData.experience?.company ?? 'Digital Piloto'}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        experience: { ...(prev.experience || {}), company: e.target.value },
                      }))
                    }
                    className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">Role</label>
                  <input
                    type="text"
                    value={formData.experience?.role ?? 'Project Coordinator'}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        experience: { ...(prev.experience || {}), role: e.target.value },
                      }))
                    }
                    className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">Experience Summary</label>
                <textarea
                  rows={3}
                  value={formData.experience?.summary ?? ''}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      experience: { ...(prev.experience || {}), summary: e.target.value },
                    }))
                  }
                  placeholder="Role summary..."
                  className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                />
              </div>
            </div>
          )}

          {activeTab === 'Playbook' && (
            <div className="space-y-4">
              <p className="text-sm text-[#94A3B8]">
                Customize your Operational Playbook section title and subtitle.
              </p>
              <div>
                <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">Section Title</label>
                <input
                  type="text"
                  value={formData.playbook?.title ?? 'Artifacts I Deliver.'}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      playbook: { ...(prev.playbook || {}), title: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">Subtitle</label>
                <textarea
                  rows={2}
                  value={formData.playbook?.subtitle ?? ''}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      playbook: { ...(prev.playbook || {}), subtitle: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                />
              </div>
            </div>
          )}

          {activeTab === 'Workflow' && (
            <div className="space-y-4">
              <p className="text-sm text-[#94A3B8]">
                Customize your Workflow section heading.
              </p>
              <div>
                <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">Workflow Title</label>
                <input
                  type="text"
                  value={formData.workflow?.title ?? 'How I Approach Every Project.'}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      workflow: { ...(prev.workflow || {}), title: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                />
              </div>
            </div>
          )}

          {activeTab === 'Learning' && (
            <div className="space-y-4">
              <p className="text-sm text-[#94A3B8]">
                Customize your Career Growth &amp; Learning topics (comma-separated).
              </p>
              <div>
                <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">Learning Topics</label>
                <textarea
                  rows={3}
                  placeholder="Agile & Scrum, Jira, PMO Operations, API Integration..."
                  value={formData.learning?.topics ?? ''}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      learning: { ...(prev.learning || {}), topics: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                />
              </div>
            </div>
          )}

          {activeTab === 'Projects' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#94A3B8]">Manage custom project overrides, thumbnails &amp; videos.</p>
                <button
                  type="button"
                  onClick={addProject}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#06B6D4]/40 bg-[#06B6D4]/10 px-3.5 py-2 text-xs font-semibold text-[#06B6D4]"
                >
                  <Plus className="w-4 h-4" /> Add Project
                </button>
              </div>

              {projects.map((proj, idx) => (
                <div key={proj.id || idx} className="rounded-xl border border-slate-400/15 bg-[#0D1220] p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-[#A78BFA]">Project #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => removeProject(idx)}
                      className="text-xs text-red-400 hover:text-red-300 inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Project Name"
                      value={proj.name || ''}
                      onChange={(e) => updateProject(idx, 'name', e.target.value)}
                      className="rounded-lg border border-slate-400/15 bg-[#111827] px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Industry"
                      value={proj.industry || ''}
                      onChange={(e) => updateProject(idx, 'industry', e.target.value)}
                      className="rounded-lg border border-slate-400/15 bg-[#111827] px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      placeholder="Project Logo URL (https://... or upload)"
                      value={proj.mediaUrl || ''}
                      onChange={(e) => updateProject(idx, 'mediaUrl', e.target.value)}
                      className="flex-1 rounded-lg border border-slate-400/15 bg-[#111827] px-3 py-2 text-sm"
                    />
                    <label className="inline-flex items-center justify-center rounded-lg border border-[#20D9E8]/40 bg-[#20D9E8]/10 px-3 py-2 text-xs font-semibold text-[#20D9E8] cursor-pointer hover:bg-[#20D9E8]/20 transition-colors shrink-0">
                      <span>Upload Logo</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(e.target.files?.[0], (url) => updateProject(idx, 'mediaUrl', url))
                        }
                      />
                    </label>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Overview"
                    value={proj.overview || ''}
                    onChange={(e) => updateProject(idx, 'overview', e.target.value)}
                    className="w-full rounded-lg border border-slate-400/15 bg-[#111827] px-3 py-2 text-sm"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Media & Links' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">
                  Resume / Document (PDF/DOC Upload or URL)
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    placeholder="https://example.com/resume.pdf (or upload)"
                    value={formData.hero?.resumeUrl || ''}
                    onChange={(e) => updateHero('resumeUrl', e.target.value)}
                    className="flex-1 rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                  />
                  <label className="inline-flex items-center justify-center rounded-xl border border-[#725CFF]/40 bg-[#725CFF]/10 px-4 py-2.5 text-xs font-semibold text-[#725CFF] cursor-pointer hover:bg-[#725CFF]/20 transition-colors shrink-0">
                    <span>Upload Doc / PDF</span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e.target.files?.[0], (url) => updateHero('resumeUrl', url))
                      }
                    />
                  </label>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">Email</label>
                  <input
                    type="email"
                    value={formData.hero?.email || ''}
                    onChange={(e) => updateHero('email', e.target.value)}
                    className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">LinkedIn URL</label>
                  <input
                    type="url"
                    value={formData.hero?.linkedin || ''}
                    onChange={(e) => updateHero('linkedin', e.target.value)}
                    className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#94A3B8] mb-1.5">GitHub URL</label>
                  <input
                    type="url"
                    value={formData.hero?.github || ''}
                    onChange={(e) => updateHero('github', e.target.value)}
                    className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
