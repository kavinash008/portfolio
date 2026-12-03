import React, { useState } from 'react';
import {
  FileText,
  Cpu,
  FolderTree,
  AlertTriangle,
  Clock,
  ArrowRight,
  Info,
  CheckCircle,
  Play,
  ShieldAlert,
  Sliders,
  Share2,
} from 'lucide-react';
import { SilkWaterSurface } from './SilkWaterSurface';

interface Scenario {
  id: string;
  label: string;
  complaint: string;
  category: string;
  severity: number; // 0-100
  urgency: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  department: string;
  sla: string;
  escalation: string;
  reasoning: string;
}

const PRESET_SCENARIOS: Scenario[] = [
  {
    id: 'water-pipe',
    label: 'Flooding Water Main (High Danger)',
    complaint:
      'Burst primary municipal water pipeline at 5th Cross Road. Water is flooding the intersection toward a hospital backup generator vault.',
    category: 'Municipal Water & Critical Infrastructure',
    severity: 92,
    urgency: 'CRITICAL',
    department: 'Water Supply Board & Emergency Response',
    sla: 'Within 90 Minutes',
    escalation: 'Flagged for immediate Superintendent Engineer review',
    reasoning:
      'Proximity to medical backup equipment and electrical hazard raises baseline hydraulic failure to critical priority.',
  },
  {
    id: 'pothole',
    label: 'Residential Pothole (Standard)',
    complaint:
      'Pothole forming near the corner on 4th Residential Lane after monsoon rains. Vehicles are slowing down to pass.',
    category: 'Roads & Civil Maintenance',
    severity: 28,
    urgency: 'LOW',
    department: 'Urban Road Maintenance Division',
    sla: 'Within 5 Working Days',
    escalation: 'Queued for scheduled regional asphalt repair',
    reasoning:
      'Low-speed residential street with no immediate safety threat to pedestrians or utilities.',
  },
  {
    id: 'chemical-dumping',
    label: 'Toxic Waste Dumping (Hazardous)',
    complaint:
      'Commercial tanker observed discharging chemical effluent into a rainwater canal adjacent to a neighborhood school ground.',
    category: 'Environmental Protection & Public Health',
    severity: 89,
    urgency: 'CRITICAL',
    department: 'Pollution Control Board & Municipal Vigilance',
    sla: 'Within 2 Hours',
    escalation: 'Immediate inspection and water sampling team dispatch',
    reasoning:
      'Hazardous substance indicator adjacent to an educational facility requires urgent containment.',
  },
  {
    id: 'street-light',
    label: 'Flickering Street Lamp (Moderate)',
    complaint:
      'Two street lights are out on the main market crossroad, reducing visibility after 8 PM.',
    category: 'Electrical & Public Lighting',
    severity: 45,
    urgency: 'MEDIUM',
    department: 'Municipal Electrical Board',
    sla: 'Within 24 Hours',
    escalation: 'Assigned to Ward Electrical Maintenance Unit',
    reasoning:
      'Commercial pedestrian crossing requiring fixture service before the next evening.',
  },
];

export const CivicAiShowcase: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<Scenario>(PRESET_SCENARIOS[0]);
  const [customText, setCustomText] = useState('');
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [interactiveSeverity, setInteractiveSeverity] = useState<number>(selectedScenario.severity);
  const [ticketCopied, setTicketCopied] = useState(false);

  const flowSteps = [
    { title: 'Complaint Input', icon: FileText },
    { title: 'Text Analysis', icon: Cpu },
    { title: 'Category Match', icon: FolderTree },
    { title: 'Severity Check', icon: AlertTriangle },
    { title: 'Priority Score', icon: ShieldAlert },
    { title: 'Department Route', icon: ArrowRight },
    { title: 'Response Target', icon: Clock },
  ];

  const evaluateCustomComplaint = (text: string, manualSeverity?: number): Scenario => {
    const lower = text.toLowerCase();
    let severity = manualSeverity !== undefined ? manualSeverity : 40;
    let category = 'General Public Works & Sanitation';
    let department = 'Municipal Operations Desk';
    let urgency: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' = 'MEDIUM';
    let sla = 'Within 48 Hours';
    let escalation = 'Logged in standard municipal maintenance queue';

    const highDangerTokens = [
      'fire', 'electric', 'voltage', 'spark', 'explosion', 'wire', 'hospital',
      'school', 'flood', 'chemical', 'toxic', 'collapse', 'death', 'casualty',
      'child', 'emergency', 'gas leak',
    ];

    const matchedTokens = highDangerTokens.filter((token) => lower.includes(token));

    if (manualSeverity === undefined) {
      if (matchedTokens.length > 0) {
        severity = Math.min(65 + matchedTokens.length * 12, 98);
      } else {
        severity = Math.max(25, Math.min(55, Math.floor(text.length / 5)));
      }
    }

    if (severity >= 80) {
      urgency = 'CRITICAL';
      sla = 'Within 60–90 Minutes';
      escalation = 'Urgent Priority Flag: Immediate response team dispatch';
    } else if (severity >= 55) {
      urgency = 'HIGH';
      sla = 'Within 4 Hours';
      escalation = 'High Priority Ticket: Assigned to primary field unit';
    } else if (severity >= 35) {
      urgency = 'MEDIUM';
      sla = 'Within 24–48 Hours';
      escalation = 'Standard maintenance queue';
    } else {
      urgency = 'LOW';
      sla = 'Within 5 Working Days';
      escalation = 'Scheduled with routine regional maintenance';
    }

    if (lower.includes('water') || lower.includes('pipe') || lower.includes('drain') || lower.includes('flood')) {
      category = 'Water Supply & Underground Drainage';
      department = 'Public Works Hydraulic Department';
    } else if (lower.includes('light') || lower.includes('wire') || lower.includes('power') || lower.includes('electric')) {
      category = 'Electrical Grid & Street Illumination';
      department = 'Municipal Energy & Lighting Board';
    } else if (lower.includes('road') || lower.includes('pothole') || lower.includes('traffic') || lower.includes('bridge')) {
      category = 'Highways & Pavement Engineering';
      department = 'Urban Infrastructure Division';
    } else if (lower.includes('waste') || lower.includes('garbage') || lower.includes('chemical') || lower.includes('pollution')) {
      category = 'Environmental Protection & Sanitation';
      department = 'Public Health & Pollution Board';
    }

    return {
      id: 'custom',
      label: 'Custom Grievance Evaluation',
      complaint: text,
      category,
      severity,
      urgency,
      department,
      sla,
      escalation,
      reasoning: `Calculated ${sla} target window from ${matchedTokens.length} detected hazard indicators and a ${severity}/100 severity rating.`,
    };
  };

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setActiveStepIndex(0);

    let step = 0;
    const interval = setInterval(() => {
      step++;
      setActiveStepIndex(step);
      if (step >= flowSteps.length - 1) {
        clearInterval(interval);
        setIsSimulating(false);
      }
    }, 220);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customText.trim()) return;
    const result = evaluateCustomComplaint(customText);
    setSelectedScenario(result);
    setInteractiveSeverity(result.severity);
    handleRunSimulation();
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSeverity = parseInt(e.target.value, 10);
    setInteractiveSeverity(newSeverity);
    const updated = evaluateCustomComplaint(selectedScenario.complaint, newSeverity);
    setSelectedScenario(updated);
  };

  const handleCopyTicket = () => {
    const ticketSummary =
      `CIVICAI TRIAGE SUMMARY\n` +
      `Category: ${selectedScenario.category}\n` +
      `Severity: ${selectedScenario.severity}/100 (${selectedScenario.urgency})\n` +
      `Department: ${selectedScenario.department}\n` +
      `Response Target: ${selectedScenario.sla}\n` +
      `Routing: ${selectedScenario.escalation}\n` +
      `Complaint: "${selectedScenario.complaint}"`;
    navigator.clipboard.writeText(ticketSummary);
    setTicketCopied(true);
    setTimeout(() => setTicketCopied(false), 2500);
  };

  return (
    <section
      id="civicai"
      className="py-24 px-6 lg:px-12 relative z-10 bg-[#080F20] text-[#E8EDF4] overflow-hidden border-t border-[#243F75]/60"
    >
      {/* Liquid Water & Silk Background */}
      <SilkWaterSurface variant="showcase" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-left reveal">
          <div>
            <span className="text-[11px] font-label font-semibold uppercase tracking-[0.2em] text-[#C6A15B] block mb-2">
              Interactive Concept · Prototype
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#E8EDF4] font-serif">
              CIVICAI — Complaint Triage Workflow
            </h2>
            <p className="text-sm sm:text-base text-[#AEBBCB] mt-2 max-w-2xl leading-relaxed">
              An interactive prototype demonstrating how citizen complaints can be categorized, scored for safety urgency, and routed to the appropriate municipal department.
            </p>
          </div>

          <span className="px-3 py-1.5 rounded-sm bg-[#101F46] border border-[#243F75] text-[#C6A15B] text-[11px] font-label uppercase tracking-wider self-start md:self-auto">
            Prototype Simulation
          </span>
        </div>

        {/* 7-Step Pipeline Bar */}
        <div className="mb-10 p-4 rounded-sm bg-[#101F46]/90 border border-[#243F75] overflow-x-auto no-scrollbar reveal delay-75">
          <div className="flex items-center justify-between min-w-[700px] gap-2">
            {flowSteps.map((step, idx) => {
              const Icon = step.icon;
              const isCurrent = activeStepIndex === idx;
              const isPassed = activeStepIndex > idx;

              return (
                <div key={step.title} className="flex items-center gap-2 flex-1">
                  <div
                    className={`flex items-center gap-2 p-2.5 rounded-sm transition-colors duration-200 w-full ${
                      isCurrent
                        ? 'bg-[#C6A15B] text-[#080F20] font-semibold'
                        : isPassed
                        ? 'bg-[#243F75] text-[#E8EDF4]'
                        : 'bg-[#080F20]/70 text-[#AEBBCB]/70'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="text-[11px] font-label leading-none whitespace-nowrap">
                      0{idx + 1}. {step.title}
                    </span>
                  </div>
                  {idx < flowSteps.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-[#526985] shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
          {/* Left Column: Presets & Custom Input (Col 5) */}
          <div className="lg:col-span-5 reveal delay-150">
            <div className="p-6 rounded-sm bg-[#101F46]/92 border border-[#243F75]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-label font-semibold uppercase tracking-[0.16em] text-[#C6A15B]">
                  Preset Scenarios
                </span>
                <span className="text-[11px] font-label text-[#AEBBCB]">
                  Select to test
                </span>
              </div>

              <div className="space-y-2.5">
                {PRESET_SCENARIOS.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setSelectedScenario(s);
                      setInteractiveSeverity(s.severity);
                      handleRunSimulation();
                    }}
                    className={`w-full text-left p-3.5 rounded-sm border text-xs transition-colors duration-200 flex items-center justify-between cursor-pointer ${
                      selectedScenario.id === s.id
                        ? 'bg-[#243F75] border-[#C6A15B] text-[#E8EDF4]'
                        : 'bg-[#080F20]/70 border-[#243F75] text-[#AEBBCB] hover:border-[#526985] hover:text-[#E8EDF4]'
                    }`}
                  >
                    <span className="font-medium truncate pr-2">{s.label}</span>
                    <span
                      className={`font-label text-[10px] px-2 py-0.5 rounded-sm font-semibold tracking-wider ${
                        s.urgency === 'CRITICAL'
                          ? 'bg-rose-950/60 text-rose-200 border border-rose-500/40'
                          : s.urgency === 'HIGH'
                          ? 'bg-amber-950/60 text-amber-200 border border-amber-500/40'
                          : 'bg-[#080F20] text-[#C6A15B] border border-[#C6A15B]/35'
                      }`}
                    >
                      {s.urgency}
                    </span>
                  </button>
                ))}
              </div>

              {/* Severity Slider */}
              <div className="mt-6 pt-5 border-t border-[#243F75]">
                <div className="flex items-center justify-between text-xs font-label mb-2">
                  <span className="text-[#C6A15B] uppercase tracking-wider font-semibold flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Adjust Severity Score</span>
                  </span>
                  <span className="font-semibold text-[#E8EDF4]">
                    {interactiveSeverity} / 100
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  value={interactiveSeverity}
                  onChange={handleSliderChange}
                  aria-label="Adjust severity score"
                  className="w-full accent-[#C6A15B] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-label text-[#AEBBCB]/75 mt-1">
                  <span>Low</span>
                  <span>Medium</span>
                  <span>High</span>
                  <span>Critical</span>
                </div>
              </div>

              {/* Custom Grievance Input */}
              <form onSubmit={handleCustomSubmit} className="mt-6 pt-5 border-t border-[#243F75]">
                <label
                  htmlFor="civic-custom-input"
                  className="block text-[11px] font-label uppercase tracking-[0.16em] text-[#C6A15B] mb-2 font-semibold"
                >
                  Test Custom Complaint Text
                </label>
                <div className="space-y-3">
                  <textarea
                    id="civic-custom-input"
                    rows={3}
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder="Example: Exposed electrical cable sparking near school entrance during rain..."
                    className="w-full px-3.5 py-2.5 rounded-sm bg-[#080F20] border border-[#243F75] text-[#E8EDF4] text-xs focus:outline-none focus:border-[#C6A15B] placeholder-[#526985] resize-none"
                  />
                  <button
                    type="submit"
                    disabled={isSimulating || !customText.trim()}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm bg-[#C6A15B] hover:bg-[#E8EDF4] text-[#080F20] text-xs font-label font-semibold uppercase tracking-[0.14em] transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Run Triage Analysis</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right Column: Classification Output (Col 7) */}
          <div className="lg:col-span-7 reveal delay-225">
            <div className="p-6 sm:p-8 rounded-sm bg-[#101F46]/92 border border-[#243F75]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#243F75]">
                <div>
                  <span className="text-[10px] font-label uppercase tracking-[0.18em] text-[#C6A15B] font-semibold">
                    Classification Output
                  </span>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#E8EDF4] font-serif mt-0.5">
                    {selectedScenario.category}
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-[10px] font-label text-[#AEBBCB] uppercase tracking-wider">
                      Severity
                    </p>
                    <p className="text-2xl font-semibold font-serif text-[#C6A15B]">
                      {selectedScenario.severity}/100
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1.5 rounded-sm text-[11px] font-label font-semibold uppercase tracking-wider ${
                      selectedScenario.urgency === 'CRITICAL'
                        ? 'bg-rose-950/60 text-rose-200 border border-rose-500/40'
                        : selectedScenario.urgency === 'HIGH'
                        ? 'bg-amber-950/60 text-amber-200 border border-amber-500/40'
                        : 'bg-[#080F20] text-[#C6A15B] border border-[#C6A15B]/40'
                    }`}
                  >
                    {selectedScenario.urgency}
                  </span>
                </div>
              </div>

              <div className="mt-5 p-4 rounded-sm bg-[#080F20]/85 border border-[#243F75]">
                <span className="text-[10px] font-label uppercase tracking-wider text-[#C6A15B] block mb-1 font-semibold">
                  Input Complaint
                </span>
                <p className="text-xs sm:text-sm text-[#E8EDF4]/90 italic leading-relaxed">
                  &ldquo;{selectedScenario.complaint}&rdquo;
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-label">
                <div className="p-4 rounded-sm bg-[#080F20]/70 border border-[#243F75]">
                  <span className="text-[#C6A15B] text-[10px] uppercase tracking-wider block mb-1 font-semibold">
                    Assigned Department
                  </span>
                  <p className="text-[#E8EDF4] font-medium text-sm">
                    {selectedScenario.department}
                  </p>
                </div>

                <div className="p-4 rounded-sm bg-[#080F20]/70 border border-[#243F75]">
                  <span className="text-[#C6A15B] text-[10px] uppercase tracking-wider block mb-1 font-semibold">
                    Target Response Window
                  </span>
                  <p className="text-[#C6A15B] font-semibold text-sm">
                    {selectedScenario.sla}
                  </p>
                </div>
              </div>

              <div className="mt-4 p-4 rounded-sm bg-[#080F20]/70 border border-[#243F75] text-xs font-label">
                <span className="text-[#C6A15B] text-[10px] uppercase tracking-wider block mb-1 font-semibold">
                  Routing Action
                </span>
                <p className="text-[#AEBBCB]">{selectedScenario.escalation}</p>
              </div>

              <div className="mt-4 pt-4 border-t border-[#243F75] flex items-start gap-2.5 text-xs text-[#AEBBCB]">
                <Info className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong className="text-[#E8EDF4]">Rule Basis: </strong>
                  {selectedScenario.reasoning}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#243F75] flex items-center justify-between">
                <span className="text-[11px] font-label text-[#526985]">
                  Prototype Output · Ticket #{selectedScenario.severity}
                </span>
                <button
                  onClick={handleCopyTicket}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#243F75] hover:bg-[#C6A15B] hover:text-[#080F20] text-[#E8EDF4] text-xs font-label font-medium transition-colors cursor-pointer"
                >
                  {ticketCopied ? (
                    <>
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Summary Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Copy Summary</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
