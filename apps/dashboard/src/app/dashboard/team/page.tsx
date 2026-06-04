"use client";

import { useState } from "react";
import {
  Users, UserPlus, Mail, Shield, Check,
  MoreHorizontal, Crown, X, Trash2
} from "lucide-react";

const teamMembers = [
  { id: "1", name: "Alex Chen", email: "alex@uxaudit.ai", role: "Owner", avatar: "AC", status: "Active", joined: "Jan 1, 2026" },
  { id: "2", name: "Sarah Malik", email: "sarah@uxaudit.ai", role: "Admin", avatar: "SM", status: "Active", joined: "Jan 15, 2026" },
  { id: "3", name: "James Park", email: "james@uxaudit.ai", role: "Member", avatar: "JP", status: "Active", joined: "Feb 3, 2026" },
  { id: "4", name: "Elena Torres", email: "elena@uxaudit.ai", role: "Viewer", avatar: "ET", status: "Pending", joined: "Sent 2 days ago" },
];

export default function TeamPage() {
  const [inviteModalOpen, setInviteModalOpen] = useState(false);

  return (
    <div className="p-8 max-w-[1000px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-bold mb-1">Team Settings</h1>
          <p className="text-sm text-muted-foreground">Manage workspace members and roles. (4/5 seats used)</p>
        </div>
        <button
          onClick={() => setInviteModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl shadow-[0_0_16px_rgba(108,71,255,0.3)] transition-all duration-200 hover:-translate-y-0.5"
        >
          <UserPlus className="w-4 h-4" /> Invite Member
        </button>
      </div>

      {/* Usage Stats Row */}
      <div className="grid sm:grid-cols-3 gap-5 mb-8">
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-violet-600/10 flex items-center justify-center">
              <Users className="w-4 h-4 text-violet-600" />
            </div>
            <div className="font-medium text-sm text-muted-foreground">Seats Used</div>
          </div>
          <div className="flex items-end gap-1.5">
            <span className="font-display text-3xl font-bold">4</span>
            <span className="text-muted-foreground mb-1">/ 5</span>
          </div>
          <div className="mt-3 h-1.5 rounded-full bg-secondary overflow-hidden">
            <div className="h-full bg-violet-600 rounded-full" style={{ width: "80%" }} />
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center">
              <Check className="w-4 h-4 text-green-500" />
            </div>
            <div className="font-medium text-sm text-muted-foreground">Active</div>
          </div>
          <div className="flex items-end gap-1.5">
            <span className="font-display text-3xl font-bold">3</span>
            <span className="text-muted-foreground mb-1">members</span>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <Mail className="w-4 h-4 text-amber-500" />
            </div>
            <div className="font-medium text-sm text-muted-foreground">Pending</div>
          </div>
          <div className="flex items-end gap-1.5">
            <span className="font-display text-3xl font-bold">1</span>
            <span className="text-muted-foreground mb-1">invites</span>
          </div>
        </div>
      </div>

      {/* Members List */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between">
          <h2 className="font-display font-bold text-base">Workspace Members</h2>
        </div>
        <div className="divide-y divide-border">
          {teamMembers.map((member) => (
            <div key={member.id} className="flex items-center justify-between px-6 py-4 hover:bg-secondary/30 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                  {member.avatar}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-foreground">{member.name}</span>
                    {member.status === "Pending" && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 uppercase tracking-wider">Pending</span>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">{member.email}</div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="hidden md:block text-xs text-muted-foreground">
                  {member.status === "Pending" ? member.joined : `Joined ${member.joined}`}
                </div>
                
                <div className="flex items-center gap-2 w-28">
                  {member.role === "Owner" ? (
                    <span className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg bg-violet-600/10 text-violet-600 border border-violet-600/20">
                      <Crown className="w-3.5 h-3.5" /> Owner
                    </span>
                  ) : (
                    <select
                      className="w-full bg-transparent text-sm text-foreground font-medium focus:outline-none cursor-pointer"
                      defaultValue={member.role}
                    >
                      <option value="Admin">Admin</option>
                      <option value="Member">Member</option>
                      <option value="Viewer">Viewer</option>
                    </select>
                  )}
                </div>

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {member.role !== "Owner" && (
                    <button className="p-2 rounded-lg hover:bg-red-500/10 text-muted-foreground hover:text-red-500 transition-colors" title="Remove member">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                  <button className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Invite Modal (Simulated) */}
      {inviteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-border bg-card shadow-2xl p-6 relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setInviteModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-xl hover:bg-secondary text-muted-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <h2 className="font-display font-bold text-xl mb-1">Invite Team Members</h2>
            <p className="text-sm text-muted-foreground mb-6">Send email invitations to join your workspace.</p>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Email Addresses</label>
                <textarea
                  rows={3}
                  placeholder="name@company.com, name2@company.com"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Role</label>
                <div className="relative">
                  <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <select className="w-full pl-9 pr-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 transition-all appearance-none">
                    <option value="Admin">Admin — Can manage team & billing</option>
                    <option value="Member">Member — Can create & edit audits</option>
                    <option value="Viewer">Viewer — Can only view reports</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setInviteModalOpen(false)}
                className="flex-1 py-3 rounded-xl text-sm font-semibold border border-border text-foreground hover:bg-secondary transition-colors"
              >
                Cancel
              </button>
              <button
                className="flex-1 py-3 rounded-xl text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 shadow-glow transition-all hover:-translate-y-0.5"
              >
                Send Invites
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
