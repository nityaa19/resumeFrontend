import { useState, useRef } from 'react';
import ResumePreview from '../components/ResumePreview';
import {
  Download, ZoomIn, ZoomOut, Plus, Trash2,
  Sparkles, User, Briefcase, GraduationCap, Wrench,
  Camera, Loader2, Copy, Check, Star, Bot,
} from 'lucide-react';

// ── Constants ────────────────────────────────────────────────────────────────
const TABS = [
  { id: 0, label: 'Personal',   icon: User },
  { id: 1, label: 'Experience', icon: Briefcase },
  { id: 2, label: 'Education',  icon: GraduationCap },
  { id: 3, label: 'Skills',     icon: Wrench },
  { id: 4, label: 'AI Tools',   icon: Sparkles },
];

const TEMPLATES = [
  { id: 'modern',     name: 'Modern' },
  { id: 'classic',    name: 'Classic' },
  { id: 'minimalist', name: 'Minimal' },
  { id: 'executive',  name: 'Executive' },
];

const API = 'http://localhost:5000/api/resume';

// ── Initial data ─────────────────────────────────────────────────────────────
const INITIAL = {
  fullName:   'Jane Doe',
  email:      'jane.doe@example.com',
  phone:      '+1 234 567 8900',
  address:    'New York, NY',
  linkedIn:   'linkedin.com/in/janedoe',
  github:     '',
  portfolio:  '',
  summary:    'Passionate software engineer with 5+ years of experience building scalable full-stack applications. Proven track record of delivering high-quality solutions that improve user engagement and drive business outcomes.',
  photo:      '',
  experiences: [
    {
      id: 1,
      jobTitle:    'Senior Frontend Developer',
      company:     'Tech Corp',
      startDate:   '2020',
      endDate:     'Present',
      description: 'Developed scalable web applications using React and Node.js. Led a team of 4 engineers to deliver a redesigned dashboard that improved user engagement by 35%.',
    },
  ],
  education: [
    {
      id: 1,
      degree:      'B.S. in Computer Science',
      institution: 'University of Technology',
      year:        '2018',
    },
  ],
  skills: ['React', 'Node.js', 'MongoDB', 'TypeScript', 'JavaScript', 'CSS', 'Express'],
};

// ── Component ────────────────────────────────────────────────────────────────
export default function Editor() {
  const [formData,             setFormData]             = useState(INITIAL);
  const [activeTab,            setActiveTab]            = useState(0);
  const [activeTemplate,       setActiveTemplate]       = useState('modern');
  const [zoom,                 setZoom]                 = useState(0.65);
  const [isGenerating,         setIsGenerating]         = useState(false);
  const [aiLoading,            setAiLoading]            = useState({});
  const [coverLetter,          setCoverLetter]          = useState('');
  const [isCoverLetterLoading, setIsCoverLetterLoading] = useState(false);
  const [skillInput,           setSkillInput]           = useState('');
  const [copied,               setCopied]               = useState(false);

  const photoRef = useRef(null);

  // ── Shared styles ──────────────────────────────────────────────────────────
  const inputCls = 'w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all';
  const labelCls = 'block text-xs font-semibold mb-1.5 text-slate-500 uppercase tracking-wide';

  // ── Generic field handler ──────────────────────────────────────────────────
  const handleChange = (e) =>
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  // ── Photo ──────────────────────────────────────────────────────────────────
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setFormData(prev => ({ ...prev, photo: ev.target.result }));
    reader.readAsDataURL(file);
  };

  // ── Experience CRUD ────────────────────────────────────────────────────────
  const addExperience = () =>
    setFormData(prev => ({
      ...prev,
      experiences: [
        ...prev.experiences,
        { id: Date.now(), jobTitle: '', company: '', startDate: '', endDate: '', description: '' },
      ],
    }));

  const removeExperience = (id) =>
    setFormData(prev => ({ ...prev, experiences: prev.experiences.filter(e => e.id !== id) }));

  const updateExperience = (id, field, value) =>
    setFormData(prev => ({
      ...prev,
      experiences: prev.experiences.map(e => (e.id === id ? { ...e, [field]: value } : e)),
    }));

  // ── Education CRUD ─────────────────────────────────────────────────────────
  const addEducation = () =>
    setFormData(prev => ({
      ...prev,
      education: [
        ...prev.education,
        { id: Date.now(), degree: '', institution: '', year: '' },
      ],
    }));

  const removeEducation = (id) =>
    setFormData(prev => ({ ...prev, education: prev.education.filter(e => e.id !== id) }));

  const updateEducation = (id, field, value) =>
    setFormData(prev => ({
      ...prev,
      education: prev.education.map(e => (e.id === id ? { ...e, [field]: value } : e)),
    }));

  // ── Skills ─────────────────────────────────────────────────────────────────
  const addSkill = (skill) => {
    const s = skill.trim();
    if (s && !formData.skills.includes(s))
      setFormData(prev => ({ ...prev, skills: [...prev.skills, s] }));
  };

  const removeSkill = (skill) =>
    setFormData(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }));

  // ── ATS Score (client-side) ────────────────────────────────────────────────
  const atsScore = (() => {
    let s = 0;
    if (formData.fullName) s += 10;
    if (formData.email)    s += 10;
    if (formData.phone)    s += 10;
    if ((formData.summary?.length || 0) > 50)                                  s += 15;
    if (formData.experiences.length > 0 && formData.experiences[0].jobTitle)  s += 20;
    if (formData.education.length   > 0 && formData.education[0].degree)      s += 15;
    if (formData.skills.length >= 3)                                           s += 20;
    return s;
  })();
  const atsColor = atsScore >= 80 ? '#10b981' : atsScore >= 50 ? '#f59e0b' : '#ef4444';

  // ── AI: Summary ────────────────────────────────────────────────────────────
  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    try {
      const exp = formData.experiences[0] || {};
      const res = await fetch(`${API}/generate-summary`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          details: `Name: ${formData.fullName}. Role: ${exp.jobTitle}. Skills: ${formData.skills.join(', ')}. Experience: ${exp.description}`,
        }),
      });
      const data = await res.json();
      if (data.success) setFormData(prev => ({ ...prev, summary: data.summary }));
      else alert(data.message || 'Error generating summary.');
    } catch {
      alert('Network error. Is the backend running on port 5000?');
    } finally {
      setIsGenerating(false);
    }
  };

  // ── AI: Improve Bullet ─────────────────────────────────────────────────────
  const handleImproveBullet = async (expId) => {
    const exp = formData.experiences.find(e => e.id === expId);
    if (!exp?.description) return;
    setAiLoading(prev => ({ ...prev, [expId]: true }));
    try {
      const res = await fetch(`${API}/improve-bullet`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bullet: exp.description, jobTitle: exp.jobTitle }),
      });
      const data = await res.json();
      if (data.success) updateExperience(expId, 'description', data.improved);
      else alert(data.message);
    } catch {
      alert('Network error.');
    } finally {
      setAiLoading(prev => ({ ...prev, [expId]: false }));
    }
  };

  // ── AI: Suggest Skills ─────────────────────────────────────────────────────
  const handleSuggestSkills = async () => {
    setAiLoading(prev => ({ ...prev, skills: true }));
    try {
      const exp = formData.experiences[0] || {};
      const res = await fetch(`${API}/suggest-skills`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobTitle: exp.jobTitle || 'Professional',
          existingSkills: formData.skills.join(', '),
        }),
      });
      const data = await res.json();
      if (data.success) {
        const fresh = data.skills.filter(s => !formData.skills.includes(s));
        setFormData(prev => ({ ...prev, skills: [...prev.skills, ...fresh] }));
      } else {
        alert(data.message);
      }
    } catch {
      alert('Network error.');
    } finally {
      setAiLoading(prev => ({ ...prev, skills: false }));
    }
  };

  // ── AI: Cover Letter ───────────────────────────────────────────────────────
  const handleGenerateCoverLetter = async () => {
    setIsCoverLetterLoading(true);
    try {
      const exp = formData.experiences[0] || {};
      const res = await fetch(`${API}/generate-cover-letter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name:     formData.fullName,
          jobTitle: exp.jobTitle || 'Professional',
          company:  exp.company  || 'the company',
          summary:  formData.summary,
          skills:   formData.skills,
        }),
      });
      const data = await res.json();
      if (data.success) setCoverLetter(data.coverLetter);
      else alert(data.message);
    } catch {
      alert('Network error.');
    } finally {
      setIsCoverLetterLoading(false);
    }
  };

  const copyCoverLetter = () => {
    navigator.clipboard.writeText(coverLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <>
      {/* ===== MAIN LAYOUT ===== */}
      <div className="flex flex-col lg:flex-row gap-5" style={{ minHeight: 'calc(100vh - 100px)' }}>

        {/* ════════════ LEFT: EDITOR PANEL ════════════ */}
        <div className="flex-1 flex flex-col min-w-0 rounded-3xl shadow-xl border border-white/60 overflow-hidden" style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(20px)' }}>

          {/* Tab Navigation */}
          <div className="flex border-b border-slate-100 bg-white/60 px-2 pt-2 gap-1 flex-wrap">
            {TABS.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-white text-emerald-600 shadow-sm border border-b-0 border-slate-100'
                      : 'text-slate-400 hover:text-slate-600 hover:bg-white/60'
                  }`}
                >
                  <Icon size={14} />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content Area */}
          <div className="flex-1 overflow-y-auto p-6">

            {/* ━━━━━━ TAB 0: PERSONAL ━━━━━━ */}
            {activeTab === 0 && (
              <div className="space-y-5">
                <h3 className="text-base font-extrabold text-slate-800">Personal Information</h3>

                {/* Photo Upload */}
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div
                    onClick={() => photoRef.current?.click()}
                    className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-200 flex items-center justify-center cursor-pointer border-2 border-dashed border-slate-300 hover:border-emerald-400 transition-colors flex-shrink-0"
                  >
                    {formData.photo
                      ? <img src={formData.photo} alt="Profile" className="w-full h-full object-cover" />
                      : <Camera size={22} className="text-slate-400" />
                    }
                  </div>
                  <input ref={photoRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                  <div>
                    <p className="text-sm font-bold text-slate-700">Profile Photo</p>
                    <p className="text-xs text-slate-400 mt-0.5">Optional. Appears on templates that support it.</p>
                    <button
                      onClick={() => photoRef.current?.click()}
                      className="mt-2 text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
                    >
                      {formData.photo ? '📷 Change photo' : '📷 Upload photo'}
                    </button>
                  </div>
                </div>

                {/* Full Name */}
                <div>
                  <label className={labelCls}>Full Name</label>
                  <input className={inputCls} name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Jane Doe" />
                </div>

                {/* Email + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Email</label>
                    <input className={inputCls} name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" />
                  </div>
                  <div>
                    <label className={labelCls}>Phone</label>
                    <input className={inputCls} name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 234 567 8900" />
                  </div>
                </div>

                {/* Address + LinkedIn */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Address / Location</label>
                    <input className={inputCls} name="address" value={formData.address} onChange={handleChange} placeholder="New York, NY" />
                  </div>
                  <div>
                    <label className={labelCls}>LinkedIn URL</label>
                    <input className={inputCls} name="linkedIn" value={formData.linkedIn} onChange={handleChange} placeholder="linkedin.com/in/you" />
                  </div>
                </div>

                {/* GitHub + Portfolio */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>GitHub <span className="text-slate-300 normal-case font-normal">(optional)</span></label>
                    <input className={inputCls} name="github" value={formData.github} onChange={handleChange} placeholder="github.com/you" />
                  </div>
                  <div>
                    <label className={labelCls}>Portfolio <span className="text-slate-300 normal-case font-normal">(optional)</span></label>
                    <input className={inputCls} name="portfolio" value={formData.portfolio} onChange={handleChange} placeholder="yoursite.com" />
                  </div>
                </div>

                {/* Summary */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className={labelCls} style={{ marginBottom: 0 }}>Professional Summary</label>
                    <span className="text-xs text-slate-400">{formData.summary?.length || 0} chars</span>
                  </div>
                  <textarea
                    className={`${inputCls} resize-none`}
                    name="summary"
                    rows={4}
                    value={formData.summary}
                    onChange={handleChange}
                    placeholder="Write a compelling 3-4 sentence professional summary..."
                  />
                  <button
                    onClick={handleGenerateSummary}
                    disabled={isGenerating}
                    className="mt-3 w-full flex items-center justify-center gap-2 px-5 py-3 font-bold rounded-xl text-sm text-white shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    style={{ background: 'linear-gradient(135deg, #10b981, #0d9488)' }}
                  >
                    {isGenerating
                      ? <Loader2 size={15} className="animate-spin" />
                      : <Bot size={15} />
                    }
                    {isGenerating ? 'Generating AI Summary...' : '✨ AI Enhance Summary'}
                  </button>
                </div>
              </div>
            )}

            {/* ━━━━━━ TAB 1: EXPERIENCE ━━━━━━ */}
            {activeTab === 1 && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-base font-extrabold text-slate-800">Work Experience</h3>
                  <button
                    onClick={addExperience}
                    className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors border border-emerald-100"
                  >
                    <Plus size={13} /> Add Entry
                  </button>
                </div>

                {formData.experiences.length === 0 && (
                  <div className="text-center py-12 text-slate-400">
                    <Briefcase size={36} className="mx-auto mb-3 opacity-25" />
                    <p className="text-sm">No experience added yet.</p>
                    <button onClick={addExperience} className="mt-3 text-sm font-bold text-emerald-600 hover:underline">
                      + Add your first experience
                    </button>
                  </div>
                )}

                {formData.experiences.map((exp, idx) => (
                  <div key={exp.id} className="bg-slate-50 rounded-2xl border border-slate-100 p-5 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Experience {idx + 1}</span>
                      <button
                        onClick={() => removeExperience(exp.id)}
                        className="p-1.5 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 transition-colors"
                        title="Remove this entry"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className={labelCls}>Job Title</label>
                        <input
                          className={inputCls}
                          value={exp.jobTitle}
                          onChange={e => updateExperience(exp.id, 'jobTitle', e.target.value)}
                          placeholder="e.g. Senior Developer"
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Company</label>
                        <input
                          className={inputCls}
                          value={exp.company}
                          onChange={e => updateExperience(exp.id, 'company', e.target.value)}
                          placeholder="e.g. Tech Corp"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={labelCls}>Start Date</label>
                        <input
                          className={inputCls}
                          value={exp.startDate}
                          onChange={e => updateExperience(exp.id, 'startDate', e.target.value)}
                          placeholder="e.g. Jan 2020"
                        />
                      </div>
                      <div>
                        <label className={labelCls}>End Date</label>
                        <input
                          className={inputCls}
                          value={exp.endDate}
                          onChange={e => updateExperience(exp.id, 'endDate', e.target.value)}
                          placeholder="e.g. Present"
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelCls}>Description / Achievements</label>
                      <textarea
                        className={`${inputCls} resize-none`}
                        rows={3}
                        value={exp.description}
                        onChange={e => updateExperience(exp.id, 'description', e.target.value)}
                        placeholder="Describe key achievements and responsibilities..."
                      />
                      <button
                        onClick={() => handleImproveBullet(exp.id)}
                        disabled={aiLoading[exp.id] || !exp.description}
                        className="mt-2 flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg text-white hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                        style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)' }}
                      >
                        {aiLoading[exp.id]
                          ? <Loader2 size={12} className="animate-spin" />
                          : <Sparkles size={12} />
                        }
                        {aiLoading[exp.id] ? 'Improving...' : 'AI Improve Bullet'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ━━━━━━ TAB 2: EDUCATION ━━━━━━ */}
            {activeTab === 2 && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-base font-extrabold text-slate-800">Education</h3>
                  <button
                    onClick={addEducation}
                    className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors border border-emerald-100"
                  >
                    <Plus size={13} /> Add Entry
                  </button>
                </div>

                {formData.education.length === 0 && (
                  <div className="text-center py-12 text-slate-400">
                    <GraduationCap size={36} className="mx-auto mb-3 opacity-25" />
                    <p className="text-sm">No education added yet.</p>
                    <button onClick={addEducation} className="mt-3 text-sm font-bold text-emerald-600 hover:underline">
                      + Add your education
                    </button>
                  </div>
                )}

                {formData.education.map((edu, idx) => (
                  <div key={edu.id} className="bg-slate-50 rounded-2xl border border-slate-100 p-5 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Education {idx + 1}</span>
                      <button
                        onClick={() => removeEducation(edu.id)}
                        className="p-1.5 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 transition-colors"
                        title="Remove this entry"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div>
                      <label className={labelCls}>Degree / Qualification</label>
                      <input
                        className={inputCls}
                        value={edu.degree}
                        onChange={e => updateEducation(edu.id, 'degree', e.target.value)}
                        placeholder="e.g. B.S. in Computer Science"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className={labelCls}>Institution</label>
                        <input
                          className={inputCls}
                          value={edu.institution}
                          onChange={e => updateEducation(edu.id, 'institution', e.target.value)}
                          placeholder="University / College name"
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Year / Period</label>
                        <input
                          className={inputCls}
                          value={edu.year}
                          onChange={e => updateEducation(edu.id, 'year', e.target.value)}
                          placeholder="e.g. 2018 or 2016–2020"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ━━━━━━ TAB 3: SKILLS ━━━━━━ */}
            {activeTab === 3 && (
              <div className="space-y-5">
                <h3 className="text-base font-extrabold text-slate-800">Skills</h3>

                {/* Add skill input */}
                <div className="flex gap-2">
                  <input
                    className={`${inputCls} flex-1`}
                    value={skillInput}
                    onChange={e => setSkillInput(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addSkill(skillInput);
                        setSkillInput('');
                      }
                    }}
                    placeholder="Type a skill and press Enter…"
                  />
                  <button
                    onClick={() => { addSkill(skillInput); setSkillInput(''); }}
                    className="px-4 py-3 bg-emerald-500 text-white rounded-xl font-bold text-sm hover:bg-emerald-600 transition-colors flex-shrink-0"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                {/* Skill chips */}
                <div className="flex flex-wrap gap-2 min-h-[64px] p-3 bg-slate-50 rounded-xl border border-slate-100">
                  {formData.skills.length === 0 && (
                    <span className="text-sm text-slate-400 m-auto">No skills yet — add some above or use AI</span>
                  )}
                  {formData.skills.map(skill => (
                    <span
                      key={skill}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold border border-emerald-200"
                    >
                      {skill}
                      <button
                        onClick={() => removeSkill(skill)}
                        className="text-emerald-500 hover:text-red-500 transition-colors leading-none"
                        aria-label={`Remove ${skill}`}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>

                {/* AI Suggest */}
                <button
                  onClick={handleSuggestSkills}
                  disabled={aiLoading.skills}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3.5 font-bold rounded-xl text-sm text-white shadow-lg hover:shadow-purple-500/30 hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                  style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)' }}
                >
                  {aiLoading.skills
                    ? <Loader2 size={15} className="animate-spin" />
                    : <Sparkles size={15} />
                  }
                  {aiLoading.skills ? 'Fetching suggestions...' : '✨ AI Suggest Skills for Your Role'}
                </button>
                <p className="text-xs text-slate-400 text-center -mt-2">
                  Based on your job title in the Experience tab.
                </p>
              </div>
            )}

            {/* ━━━━━━ TAB 4: AI TOOLS ━━━━━━ */}
            {activeTab === 4 && (
              <div className="space-y-6">
                <h3 className="text-base font-extrabold text-slate-800">AI Tools</h3>

                {/* ATS Score Card */}
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">ATS Readiness Score</h4>
                      <p className="text-xs text-slate-400 mt-0.5">Based on resume completeness</p>
                    </div>
                    <div className="text-3xl font-extrabold" style={{ color: atsColor }}>{atsScore}%</div>
                  </div>
                  <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden mb-4">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${atsScore}%`, backgroundColor: atsColor }}
                    />
                  </div>
                  <div className="space-y-2">
                    {[
                      { label: 'Full Name',            done: !!formData.fullName },
                      { label: 'Email Address',        done: !!formData.email },
                      { label: 'Phone Number',         done: !!formData.phone },
                      { label: 'Summary (50+ chars)',  done: (formData.summary?.length || 0) > 50 },
                      { label: 'Work Experience',      done: formData.experiences.length > 0 && !!formData.experiences[0].jobTitle },
                      { label: 'Education',            done: formData.education.length > 0 && !!formData.education[0].degree },
                      { label: 'At least 3 Skills',   done: formData.skills.length >= 3 },
                    ].map(item => (
                      <div key={item.label} className="flex items-center gap-2">
                        <span
                          className="w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold flex-shrink-0"
                          style={{ backgroundColor: item.done ? '#d1fae5' : '#fee2e2', color: item.done ? '#059669' : '#ef4444' }}
                        >
                          {item.done ? '✓' : '✗'}
                        </span>
                        <span className={`text-xs ${item.done ? 'text-slate-700' : 'text-slate-400'}`}>{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Cover Letter Generator */}
                <div className="p-5 rounded-2xl border border-violet-100" style={{ background: 'linear-gradient(135deg, #f5f3ff, #ede9fe)' }}>
                  <h4 className="font-bold text-slate-800 text-sm mb-1">AI Cover Letter</h4>
                  <p className="text-xs text-slate-500 mb-4">Generates a personalized cover letter from your resume data.</p>
                  <button
                    onClick={handleGenerateCoverLetter}
                    disabled={isCoverLetterLoading}
                    className="w-full flex items-center justify-center gap-2 px-5 py-3.5 font-bold rounded-xl text-sm text-white shadow-lg hover:shadow-purple-500/30 hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)' }}
                  >
                    {isCoverLetterLoading
                      ? <Loader2 size={15} className="animate-spin" />
                      : <Sparkles size={15} />
                    }
                    {isCoverLetterLoading ? 'Writing Cover Letter...' : '✨ Generate Cover Letter'}
                  </button>

                  {coverLetter && (
                    <div className="mt-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-slate-600">Generated Cover Letter</span>
                        <button
                          onClick={copyCoverLetter}
                          className="flex items-center gap-1 text-xs font-bold text-violet-600 hover:text-violet-800 transition-colors"
                        >
                          {copied ? <Check size={11} /> : <Copy size={11} />}
                          {copied ? 'Copied!' : 'Copy all'}
                        </button>
                      </div>
                      <textarea
                        value={coverLetter}
                        onChange={e => setCoverLetter(e.target.value)}
                        rows={12}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-violet-200 text-slate-700 text-xs leading-relaxed focus:outline-none focus:border-violet-400 resize-none"
                      />
                    </div>
                  )}
                </div>

                {/* Pro Tips */}
                <div className="p-5 bg-amber-50 rounded-2xl border border-amber-100">
                  <h4 className="font-bold text-amber-800 text-sm mb-3 flex items-center gap-2">
                    <Star size={14} className="text-amber-500" /> Resume Pro Tips
                  </h4>
                  <ul className="space-y-2 text-xs text-amber-700">
                    <li>• Use strong action verbs: "Led", "Built", "Increased", "Delivered"</li>
                    <li>• Quantify achievements — e.g. "reduced load time by 40%"</li>
                    <li>• Tailor your summary to each job description</li>
                    <li>• Keep resume to 1-2 pages maximum</li>
                    <li>• Mirror keywords from the job posting for ATS</li>
                    <li>• Use consistent formatting and bullet style throughout</li>
                  </ul>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* ════════════ RIGHT: PREVIEW PANEL ════════════ */}
        <div
          className="lg:w-[490px] flex flex-col rounded-3xl shadow-xl border border-white/60 overflow-hidden flex-shrink-0"
          style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(20px)' }}
        >
          {/* Preview Controls */}
          <div className="p-4 border-b border-slate-100 bg-white/50 flex items-center justify-between gap-3 flex-wrap">
            {/* Template Selector */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              {TEMPLATES.map(t => (
                <button
                  key={t.id}
                  onClick={() => setActiveTemplate(t.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeTemplate === t.id
                      ? 'bg-white text-emerald-600 shadow-sm'
                      : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>

            {/* Zoom + Export */}
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-slate-100 rounded-xl p-1 gap-0.5">
                <button
                  onClick={() => setZoom(z => Math.max(0.3, parseFloat((z - 0.1).toFixed(1))))}
                  className="p-1.5 rounded-lg hover:bg-white transition-all text-slate-500"
                  title="Zoom out"
                >
                  <ZoomOut size={13} />
                </button>
                <span className="text-xs font-bold text-slate-600 min-w-[38px] text-center">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  onClick={() => setZoom(z => Math.min(1.5, parseFloat((z + 0.1).toFixed(1))))}
                  className="p-1.5 rounded-lg hover:bg-white transition-all text-slate-500"
                  title="Zoom in"
                >
                  <ZoomIn size={13} />
                </button>
              </div>
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1.5 px-4 py-2 font-bold rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                <Download size={13} /> Export PDF
              </button>
            </div>
          </div>

          {/* Preview Canvas */}
          <div className="flex-1 overflow-auto p-5 flex justify-center" style={{ backgroundColor: 'rgba(148,163,184,0.15)' }}>
            <div
              style={{
                transform:    `scale(${zoom})`,
                transformOrigin: 'top center',
                width:        '595px',
                minHeight:    '842px',
                marginBottom: `${(zoom - 1) * 842}px`,
              }}
              className="bg-white shadow-2xl"
            >
              <ResumePreview data={formData} template={activeTemplate} />
            </div>
          </div>
        </div>

      </div>

      {/* ── Print-only layer (hidden on screen, shown on Ctrl+P) ── */}
      <div id="print-only-resume">
        <ResumePreview data={formData} template={activeTemplate} />
      </div>
    </>
  );
}
