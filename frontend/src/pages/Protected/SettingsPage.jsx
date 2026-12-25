
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Settings,
  UserRound,
  Bell,
  ShieldCheck,
  BriefcaseBusiness,
  Globe,
  Eye,
  EyeOff,
  Mail,
  Smartphone,
  Save,
  RotateCcw,
  CheckCircle2,
  LockKeyhole,
  Sparkles,
  Info,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const STORAGE_KEY = "careerSakhaSettings";

const defaultSettings = {
  language: "English",
  careerGoal: "Software Developer",
  preferredWorkMode: "Any",
  profileVisibility: true,
  showSkills: true,
  showEducation: true,
  emailNotifications: true,
  jobAlerts: true,
  internshipAlerts: true,
  interviewReminders: true,
  learningReminders: false,
  productUpdates: false,
  personalizedRecommendations: true,
};

const sections = [
  { id: "account", label: "Account", icon: UserRound },
  { id: "career", label: "Career preferences", icon: BriefcaseBusiness },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "privacy", label: "Privacy", icon: ShieldCheck },
];

function SettingToggle({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div className="min-w-0">
        <p className="text-sm font-semibold">{label}</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? "bg-primary" : "bg-muted-foreground/30"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon size={19} />
      </div>
      <div>
        <h2 className="font-bold">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved
        ? { ...defaultSettings, ...JSON.parse(saved) }
        : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [activeSection, setActiveSection] = useState("account");
  const [savedMessage, setSavedMessage] = useState(false);
  const [resetDialog, setResetDialog] = useState(false);

  useEffect(() => {
    if (!savedMessage) return;

    const timeout = setTimeout(() => setSavedMessage(false), 2500);
    return () => clearTimeout(timeout);
  }, [savedMessage]);

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
    setSavedMessage(false);
  };

  const saveSettings = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      setSavedMessage(true);
    } catch {
      alert("Unable to save settings in this browser.");
    }
  };

  const resetSettings = () => {
    setSettings({ ...defaultSettings });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultSettings));
    setResetDialog(false);
    setSavedMessage(true);
  };

  const scrollToSection = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 pb-10">
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Settings size={23} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Customize your CareerSakha experience.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setResetDialog(true)}
            className="gap-2 rounded-xl"
          >
            <RotateCcw size={15} />
            Reset
          </Button>

          <Button
            size="sm"
            onClick={saveSettings}
            className="gap-2 rounded-xl"
          >
            <Save size={15} />
            Save changes
          </Button>
        </div>
      </div>

      {/* SAVE MESSAGE */}
      {savedMessage && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-400"
        >
          <CheckCircle2 size={17} />
          Settings saved successfully in this browser.
        </motion.div>
      )}

      {/* INTRO CARD */}
      <Card className="overflow-hidden rounded-3xl border-0 bg-gradient-to-br from-primary/15 via-primary/5 to-transparent">
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background/80 text-primary">
              <Sparkles size={21} />
            </div>
            <div>
              <h2 className="text-lg font-bold">
                Make CareerSakha work your way
              </h2>
              <p className="mt-1 max-w-xl text-sm leading-6 text-muted-foreground">
                Manage your career preferences, notifications and privacy
                controls from one place.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-primary">
            <CheckCircle2 size={15} />
            Personalize your journey
          </div>
        </CardContent>
      </Card>

      <div className="grid items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        {/* NAVIGATION */}
        <Card className="rounded-2xl lg:sticky lg:top-6">
          <CardContent className="p-3">
            <p className="px-3 pb-3 pt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Settings menu
            </p>

            <div className="space-y-1">
              {sections.map((section) => {
                const Icon = section.icon;
                const active = activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => scrollToSection(section.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm transition ${
                      active
                        ? "bg-primary/10 font-semibold text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={17} />
                      {section.label}
                    </span>
                    <ChevronRight size={15} />
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* SETTINGS CONTENT */}
        <div className="min-w-0 space-y-6">
          {/* ACCOUNT */}
          <Card id="account" className="scroll-mt-6 rounded-2xl">
            <CardContent className="p-5 sm:p-6">
              <SectionHeading
                icon={UserRound}
                title="Account preferences"
                description="Choose how you want to use CareerSakha."
              />

              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Preferred language
                  </label>
                  <select
                    value={settings.language}
                    onChange={(e) =>
                      updateSetting("language", e.target.value)
                    }
                    className="h-11 w-full rounded-xl border bg-background px-3 text-sm outline-none focus:border-primary sm:max-w-md"
                  >
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Hinglish">Hinglish</option>
                  </select>
                  <p className="mt-2 text-xs text-muted-foreground">
                    This preference is saved for future personalization.
                  </p>
                </div>

                <div className="border-t pt-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Email preferences</p>
                      <p className="text-xs text-muted-foreground">
                        Manage email communication preferences below.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CAREER */}
          <Card id="career" className="scroll-mt-6 rounded-2xl">
            <CardContent className="p-5 sm:p-6">
              <SectionHeading
                icon={BriefcaseBusiness}
                title="Career preferences"
                description="Tell CareerSakha what kind of opportunities interest you."
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Target career role
                  </label>
                  <select
                    value={settings.careerGoal}
                    onChange={(e) =>
                      updateSetting("careerGoal", e.target.value)
                    }
                    className="h-11 w-full rounded-xl border bg-background px-3 text-sm outline-none focus:border-primary"
                  >
                    <option>Software Developer</option>
                    <option>Frontend Developer</option>
                    <option>Backend Developer</option>
                    <option>Full Stack Developer</option>
                    <option>Data Analyst</option>
                    <option>AI / ML Engineer</option>
                    <option>Cybersecurity Analyst</option>
                    <option>IT Officer</option>
                    <option>Not decided yet</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Preferred work mode
                  </label>
                  <select
                    value={settings.preferredWorkMode}
                    onChange={(e) =>
                      updateSetting("preferredWorkMode", e.target.value)
                    }
                    className="h-11 w-full rounded-xl border bg-background px-3 text-sm outline-none focus:border-primary"
                  >
                    <option>Any</option>
                    <option>Remote</option>
                    <option>Hybrid</option>
                    <option>On-site</option>
                  </select>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-xl bg-muted/50 p-4">
                <Globe size={18} className="mt-0.5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold">
                    Opportunity recommendations
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Your selected preferences can be used by the opportunity
                    matching feature once it is connected to the backend.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* NOTIFICATIONS */}
          <Card id="notifications" className="scroll-mt-6 rounded-2xl">
            <CardContent className="p-5 sm:p-6">
              <SectionHeading
                icon={Bell}
                title="Notification preferences"
                description="Choose which updates you want to receive."
              />

              <div className="divide-y">
                <SettingToggle
                  label="Email notifications"
                  description="Receive important account and platform updates by email."
                  checked={settings.emailNotifications}
                  onChange={(value) =>
                    updateSetting("emailNotifications", value)
                  }
                />

                <SettingToggle
                  label="Job alerts"
                  description="Updates about relevant job opportunities."
                  checked={settings.jobAlerts}
                  onChange={(value) => updateSetting("jobAlerts", value)}
                />

                <SettingToggle
                  label="Internship alerts"
                  description="Get updates about internship opportunities."
                  checked={settings.internshipAlerts}
                  onChange={(value) =>
                    updateSetting("internshipAlerts", value)
                  }
                />

                <SettingToggle
                  label="Interview reminders"
                  description="Reminders for scheduled interview activities."
                  checked={settings.interviewReminders}
                  onChange={(value) =>
                    updateSetting("interviewReminders", value)
                  }
                />

                <SettingToggle
                  label="Learning reminders"
                  description="Reminders to continue your learning roadmap."
                  checked={settings.learningReminders}
                  onChange={(value) =>
                    updateSetting("learningReminders", value)
                  }
                />

                <SettingToggle
                  label="Product updates"
                  description="News about new CareerSakha features and improvements."
                  checked={settings.productUpdates}
                  onChange={(value) =>
                    updateSetting("productUpdates", value)
                  }
                />
              </div>
            </CardContent>
          </Card>

          {/* PRIVACY */}
          <Card id="privacy" className="scroll-mt-6 rounded-2xl">
            <CardContent className="p-5 sm:p-6">
              <SectionHeading
                icon={ShieldCheck}
                title="Privacy & visibility"
                description="Control how your profile preferences are stored and displayed."
              />

              <div className="divide-y">
                <SettingToggle
                  label="Profile visibility"
                  description="Allow your profile to be visible in platform discovery features."
                  checked={settings.profileVisibility}
                  onChange={(value) =>
                    updateSetting("profileVisibility", value)
                  }
                />

                <SettingToggle
                  label="Show skills on profile"
                  description="Display your skills in your public-facing profile."
                  checked={settings.showSkills}
                  onChange={(value) => updateSetting("showSkills", value)}
                />

                <SettingToggle
                  label="Show education on profile"
                  description="Display your educational details on your profile."
                  checked={settings.showEducation}
                  onChange={(value) =>
                    updateSetting("showEducation", value)
                  }
                />

                <SettingToggle
                  label="Personalized recommendations"
                  description="Use your selected career preferences for relevant suggestions."
                  checked={settings.personalizedRecommendations}
                  onChange={(value) =>
                    updateSetting("personalizedRecommendations", value)
                  }
                />
              </div>

              <div className="mt-5 rounded-xl border bg-muted/30 p-4">
                <div className="flex items-start gap-3">
                  <LockKeyhole
                    size={19}
                    className="mt-0.5 shrink-0 text-primary"
                  />
                  <div>
                    <p className="text-sm font-semibold">
                      Your data and privacy
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      These controls currently save preferences in this
                      browser only. They do not yet change server-side profile
                      visibility, email delivery or data permissions.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* SAVE FOOTER */}
          <div className="flex flex-col gap-3 rounded-2xl border bg-muted/20 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Info size={16} />
              Remember to save your changes.
            </div>
            <Button onClick={saveSettings} className="gap-2 rounded-xl">
              <Save size={16} />
              Save all settings
            </Button>
          </div>
        </div>
      </div>

      {/* RESET CONFIRMATION */}
      {resetDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl border bg-background p-6 shadow-2xl">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
              <RotateCcw size={20} />
            </div>

            <h3 className="mt-4 text-lg font-bold">
              Reset all settings?
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Your preferences will return to their default values. This
              action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setResetDialog(false)}
              >
                Cancel
              </Button>
              <Button variant="destructive" onClick={resetSettings}>
                Reset settings
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
