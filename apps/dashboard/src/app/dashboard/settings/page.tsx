"use client";

import { useState } from "react";
import {
  User, Lock, Bell, Palette, Plug, Globe,
  ChevronRight, Moon, Sun, Monitor, Check, Save
} from "lucide-react";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "security", label: "Security", icon: Lock },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "integrations", label: "Integrations", icon: Plug },
];

function ProfileTab() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-display font-bold text-base mb-4">Personal Information</h3>
        <div className="flex items-center gap-5 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-bold text-xl">U</div>
          <div>
            <button className="text-sm font-semibold text-violet-600 hover:text-violet-700 transition-colors mb-1 block">Change Avatar</button>
            <p className="text-xs text-muted-foreground">JPG, PNG or GIF · Max 2MB</p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { label: "First Name", placeholder: "John", value: "John" },
            { label: "Last Name", placeholder: "Doe", value: "Doe" },
          ].map((f) => (
            <div key={f.label}>
              <label className="block text-sm font-medium text-foreground mb-1.5">{f.label}</label>
              <input type="text" defaultValue={f.value} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all" />
            </div>
          ))}
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-foreground mb-1.5">Email Address</label>
            <input type="email" defaultValue="john.doe@example.com" className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-foreground mb-1.5">Bio</label>
            <textarea rows={3} placeholder="Tell your team something about yourself..." className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all resize-none" />
          </div>
        </div>
      </div>
      <div className="pt-4 border-t border-border flex justify-end">
        <button className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl transition-colors">
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </div>
    </div>
  );
}

function SecurityTab() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-display font-bold text-base mb-4">Change Password</h3>
        <div className="space-y-4 max-w-sm">
          {["Current Password", "New Password", "Confirm New Password"].map((label) => (
            <div key={label}>
              <label className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
              <input type="password" placeholder="••••••••" className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all" />
            </div>
          ))}
          <button className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl transition-colors">
            <Save className="w-4 h-4" /> Update Password
          </button>
        </div>
      </div>
      <div className="pt-6 border-t border-border">
        <h3 className="font-display font-bold text-base mb-4">Two-Factor Authentication</h3>
        <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-secondary/30">
          <div>
            <p className="text-sm font-medium text-foreground mb-0.5">Authenticator App</p>
            <p className="text-xs text-muted-foreground">Secure your account with TOTP-based 2FA</p>
          </div>
          <button className="px-4 py-2 text-xs font-semibold text-violet-600 border border-violet-600/30 rounded-lg hover:bg-violet-600/10 transition-colors">
            Enable
          </button>
        </div>
      </div>
      <div className="pt-6 border-t border-border">
        <h3 className="font-display font-bold text-base mb-2 text-destructive">Danger Zone</h3>
        <p className="text-sm text-muted-foreground mb-4">Permanently delete your account and all data. This action cannot be undone.</p>
        <button className="px-4 py-2 text-sm font-semibold text-red-500 border border-red-500/30 rounded-xl hover:bg-red-500/10 transition-colors">
          Delete Account
        </button>
      </div>
    </div>
  );
}

function NotificationsTab() {
  const [prefs, setPrefs] = useState({
    auditComplete: true, weeklyReport: true, billing: true,
    teamActivity: false, productUpdates: true, marketing: false,
  });
  return (
    <div>
      <h3 className="font-display font-bold text-base mb-4">Email Notifications</h3>
      <div className="space-y-3">
        {[
          { key: "auditComplete", label: "Audit Complete", desc: "Get notified when an audit finishes processing" },
          { key: "weeklyReport", label: "Weekly Report", desc: "A weekly summary of your UX scores and improvements" },
          { key: "billing", label: "Billing & Usage", desc: "Receipts, usage alerts, and plan changes" },
          { key: "teamActivity", label: "Team Activity", desc: "When a team member runs an audit or leaves a comment" },
          { key: "productUpdates", label: "Product Updates", desc: "New features and improvements to UXAudit AI" },
          { key: "marketing", label: "Tips & Content", desc: "UX best practices and design resources" },
        ].map((item) => (
          <div key={item.key} className="flex items-center justify-between p-4 rounded-xl border border-border hover:bg-secondary/30 transition-colors">
            <div>
              <p className="text-sm font-medium text-foreground">{item.label}</p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
            <button
              onClick={() => setPrefs((p) => ({ ...p, [item.key]: !p[item.key as keyof typeof p] }))}
              className={`relative w-11 h-6 rounded-full transition-all duration-300 flex-shrink-0 ${prefs[item.key as keyof typeof prefs] ? "bg-violet-600" : "bg-secondary border border-border"}`}
            >
              <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300 ${prefs[item.key as keyof typeof prefs] ? "left-6" : "left-1"}`} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function AppearanceTab() {
  const [theme, setTheme] = useState("system");
  return (
    <div>
      <h3 className="font-display font-bold text-base mb-4">Theme</h3>
      <div className="grid grid-cols-3 gap-3 max-w-sm">
        {[
          { id: "light", label: "Light", icon: Sun },
          { id: "dark", label: "Dark", icon: Moon },
          { id: "system", label: "System", icon: Monitor },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTheme(t.id)}
            className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-200 ${
              theme === t.id ? "border-violet-600 bg-violet-600/10" : "border-border hover:border-violet-600/30 hover:bg-secondary/50"
            }`}
          >
            <t.icon className={`w-5 h-5 ${theme === t.id ? "text-violet-600" : "text-muted-foreground"}`} />
            <span className={`text-xs font-medium ${theme === t.id ? "text-violet-600" : "text-foreground"}`}>{t.label}</span>
            {theme === t.id && (
              <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-violet-600 flex items-center justify-center">
                <Check className="w-2.5 h-2.5 text-white" />
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  const tabContent = {
    profile: <ProfileTab />,
    security: <SecurityTab />,
    notifications: <NotificationsTab />,
    appearance: <AppearanceTab />,
    integrations: (
      <div className="text-center py-16">
        <Plug className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
        <p className="text-sm font-medium text-foreground mb-1">Integrations coming soon</p>
        <p className="text-xs text-muted-foreground">Slack, Jira, Figma, and more</p>
      </div>
    ),
  };

  return (
    <div className="p-8 max-w-[900px]">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold mb-1">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your account preferences and settings.</p>
      </div>
      <div className="flex gap-6">
        {/* Sidebar */}
        <div className="w-48 flex-shrink-0">
          <nav className="space-y-0.5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-violet-600/10 text-violet-600"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                <tab.icon className="w-4 h-4 flex-shrink-0" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
        {/* Content */}
        <div className="flex-1 rounded-2xl border border-border bg-card p-6">
          {tabContent[activeTab as keyof typeof tabContent]}
        </div>
      </div>
    </div>
  );
}
