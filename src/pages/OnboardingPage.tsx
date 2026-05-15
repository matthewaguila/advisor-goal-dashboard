import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Circle, ChevronRight, ChevronLeft, Building2, Target, Users } from 'lucide-react';

const steps = [
  { label: 'Firm Setup', icon: Building2 },
  { label: 'Performance Goals', icon: Target },
  { label: 'Assign Teams', icon: Users },
];

const teamMembers = [
  { id: 1, name: 'Sarah Mitchell', role: 'Advisor' },
  { id: 2, name: 'James O\'Connell', role: 'Advisor' },
  { id: 3, name: 'Priya Sharma', role: 'Advisor' },
  { id: 4, name: 'Michael Torres', role: 'Advisor' },
  { id: 5, name: 'Lisa Chen', role: 'Advisor' },
  { id: 6, name: 'Robert Kim', role: 'Manager' },
  { id: 7, name: 'Angela Davis', role: 'Advisor' },
  { id: 8, name: 'David Park', role: 'Advisor' },
];

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [firmName, setFirmName] = useState('Lakeside Financial Group');
  const [firmSize, setFirmSize] = useState('Large');
  const [fiscalYear, setFiscalYear] = useState('2025');
  const [goals, setGoals] = useState({
    newHH: '80',
    aum: '210',
    meetingsKept: '75',
    fyc: '820000',
    annualRevenue: '4200000',
  });
  const [members, setMembers] = useState(teamMembers);

  function handleRoleChange(id: number, role: string) {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, role } : m)));
  }

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#F5F5F5' }}>
      <div className="w-full max-w-2xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded flex items-center justify-center" style={{ background: '#003366' }}>
              <Target size={16} className="text-white" />
            </div>
            <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Northwestern Mutual</span>
          </div>
          <h1 className="text-2xl font-bold" style={{ color: '#003366' }}>Advisor Goal Dashboard Setup</h1>
          <p className="text-gray-500 mt-1 text-sm">Configure your firm's goals and team structure in 3 steps</p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center mb-8 gap-0">
          {steps.map((s, i) => {
            const done = i < step;
            const active = i === step;
            return (
              <div key={s.label} className="flex items-center">
                <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  active ? 'bg-blue-900 text-white' : done ? 'text-green-700' : 'text-gray-400'
                }`} style={active ? { background: '#003366' } : {}}>
                  {done ? <CheckCircle size={16} className="text-green-500" /> : <Circle size={16} />}
                  <span>{s.label}</span>
                </div>
                {i < steps.length - 1 && <div className={`w-8 h-px mx-1 ${done ? 'bg-green-400' : 'bg-gray-300'}`} />}
              </div>
            );
          })}
        </div>

        {/* Step content */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          {/* Step 1: Firm Setup */}
          {step === 0 && (
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-1">Step 1: Firm Setup</h2>
              <p className="text-sm text-gray-500 mb-6">Enter your firm's basic information</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Firm Name</label>
                  <input
                    type="text"
                    value={firmName}
                    onChange={(e) => setFirmName(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g. Lakeside Financial Group"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Firm Size</label>
                  <div className="flex gap-3">
                    {['Small', 'Medium', 'Large'].map((size) => (
                      <button
                        key={size}
                        onClick={() => setFirmSize(size)}
                        className={`flex-1 py-2.5 text-sm font-medium rounded-md border-2 transition-all ${
                          firmSize === size
                            ? 'border-blue-700 text-blue-800 bg-blue-50'
                            : 'border-gray-200 text-gray-500 hover:border-gray-300'
                        }`}
                        style={firmSize === size ? { borderColor: '#003366', color: '#003366' } : {}}
                      >
                        {size}
                        <div className="text-xs font-normal text-gray-400 mt-0.5">
                          {size === 'Small' ? '1–10 advisors' : size === 'Medium' ? '11–25 advisors' : '26+ advisors'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Fiscal Year</label>
                  <select
                    value={fiscalYear}
                    onChange={(e) => setFiscalYear(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>2025</option>
                    <option>2026</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Performance Goals */}
          {step === 1 && (
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-1">Step 2: Set Performance Goals</h2>
              <p className="text-sm text-gray-500 mb-6">Define annual targets for your firm</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    New Households <span className="text-gray-400 font-normal">(annual target)</span>
                  </label>
                  <input
                    type="number"
                    value={goals.newHH}
                    onChange={(e) => setGoals({ ...goals, newHH: e.target.value })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. 80"
                  />
                  <p className="text-xs text-gray-400 mt-1">Typical range: 60–120 per firm</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    AUM Target <span className="text-gray-400 font-normal">(in $M)</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-gray-400 text-sm">$</span>
                    <input
                      type="number"
                      value={goals.aum}
                      onChange={(e) => setGoals({ ...goals, aum: e.target.value })}
                      className="w-full border border-gray-300 rounded-md pl-7 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g. 210"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Enter in millions (e.g. 210 = $210M)</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Meetings Kept %
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={goals.meetingsKept}
                      onChange={(e) => setGoals({ ...goals, meetingsKept: e.target.value })}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g. 75"
                    />
                    <span className="absolute right-3 top-2 text-gray-400 text-sm">%</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Industry avg: 70–80%</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    FYC Target <span className="text-gray-400 font-normal">(First Year Commission)</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-gray-400 text-sm">$</span>
                    <input
                      type="number"
                      value={goals.fyc}
                      onChange={(e) => setGoals({ ...goals, fyc: e.target.value })}
                      className="w-full border border-gray-300 rounded-md pl-7 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g. 820000"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">= ${(Number(goals.fyc) / 1000).toFixed(0)}K annual FYC</p>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Annual Revenue Target
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-gray-400 text-sm">$</span>
                    <input
                      type="number"
                      value={goals.annualRevenue}
                      onChange={(e) => setGoals({ ...goals, annualRevenue: e.target.value })}
                      className="w-full border border-gray-300 rounded-md pl-7 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g. 4200000"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    = ${(Number(goals.annualRevenue) / 1000000).toFixed(2)}M — approximately ${Math.round(Number(goals.annualRevenue) / 12 / 1000)}K/month
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Assign Teams */}
          {step === 2 && (
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-1">Step 3: Assign Teams & Roles</h2>
              <p className="text-sm text-gray-500 mb-6">Set roles for each team member</p>
              <div className="space-y-2">
                {members.map((m) => (
                  <div key={m.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                        {m.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <span className="text-sm font-medium text-gray-800">{m.name}</span>
                    </div>
                    <div className="flex gap-2">
                      {['Advisor', 'Manager'].map((role) => (
                        <button
                          key={role}
                          onClick={() => handleRoleChange(m.id, role)}
                          className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                            m.role === role
                              ? role === 'Manager'
                                ? 'bg-blue-900 text-white'
                                : 'bg-gray-800 text-white'
                              : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                          }`}
                          style={m.role === role && role === 'Manager' ? { background: '#003366' } : {}}
                        >
                          {role}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer buttons */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft size={15} /> Back
            </button>
            <div className="flex gap-1.5">
              {steps.map((_, i) => (
                <div key={i} className={`w-2 h-2 rounded-full transition-all ${i === step ? 'bg-blue-800' : i < step ? 'bg-green-500' : 'bg-gray-300'}`} style={i === step ? { background: '#003366' } : {}} />
              ))}
            </div>
            {step < steps.length - 1 ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white rounded-md transition-all hover:opacity-90"
                style={{ background: '#003366' }}
              >
                Next <ChevronRight size={15} />
              </button>
            ) : (
              <button
                onClick={() => navigate('/firm')}
                className="flex items-center gap-1.5 px-5 py-2 text-sm font-semibold text-white rounded-md transition-all hover:opacity-90"
                style={{ background: '#16A34A' }}
              >
                <CheckCircle size={15} /> Finish Setup
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
