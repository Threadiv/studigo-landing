import React, { useEffect, useState } from "react";
import {
  Bell,
  Briefcase,
  ClipboardCheck,
  Edit3,
  Home,
  Mail,
  MapPin,
  MessageSquare,
  MoreVertical,
  Phone,
  User,
} from "lucide-react";
import { INITIAL_MEGHNA_STUDENTS, TEACHER_NOTICES } from "../data/phoneDemoData";
import { MeghnaStudent, TeacherTab } from "../model/types";
import { TeacherAttendanceTab } from "./TeacherAttendanceTab";
import { TeacherChatTab } from "./TeacherChatTab";
import { TeacherHomeTab } from "./TeacherHomeTab";

interface TeacherAppScreenProps {
  externalScreen?: string;
  onToast: (msg: string) => void;
}

const NAV_TABS: Array<{
  key: TeacherTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}> = [
  { key: "home", label: "Home", icon: Home },
  { key: "attendance", label: "Attendance", icon: ClipboardCheck },
  { key: "leave", label: "Leave", icon: Briefcase },
  { key: "chat", label: "Chat", icon: MessageSquare, badge: 1 },
  { key: "profile", label: "Profile", icon: User },
];

export const TeacherAppScreen: React.FC<TeacherAppScreenProps> = ({
  externalScreen,
  onToast,
}) => {
  const [tab, setTab] = useState<TeacherTab>("home");
  const [noticeIdx, setNoticeIdx] = useState(0);
  const [rollCallOpen, setRollCallOpen] = useState(false);
  const [meghnaSubmitted, setMeghnaSubmitted] = useState(false);
  const [staffCheckedIn, setStaffCheckedIn] = useState(false);
  const [students, setStudents] = useState<MeghnaStudent[]>(
    INITIAL_MEGHNA_STUDENTS
  );

  useEffect(() => {
    if (
      externalScreen &&
      ["home", "attendance", "leave", "chat", "profile"].includes(externalScreen)
    ) {
      setTab(externalScreen as TeacherTab);
      setRollCallOpen(false);
    }
  }, [externalScreen]);

  const toggleStudent = (id: number) => {
    setStudents((prev) =>
      prev.map((st) => (st.id === id ? { ...st, present: !st.present } : st))
    );
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F8FCFA] overflow-hidden">
      <div className="bg-teacher-mint px-4 pt-2 pb-3 rounded-b-2xl shrink-0">
        {tab === "home" && (
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[12px] font-bold text-slate-900 leading-tight">
                Assalamu Alaikum,
              </p>
              <p className="text-[10px] font-medium text-slate-600">
                Farhana Rahman
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-bold">
                850 KPI
              </span>
              <button
                type="button"
                aria-label="Notifications"
                onClick={() => onToast("No new unread alerts")}
                className="w-7 h-7 rounded-full bg-white text-rose-500 flex items-center justify-center shadow-xs cursor-pointer"
              >
                <Bell className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
        {tab === "attendance" && (
          <div>
            <p className="text-sm font-bold text-slate-900">Attendance</p>
            <p className="text-[10px] text-slate-600">Student Roll Call &amp; Registers</p>
          </div>
        )}
        {tab === "leave" && (
          <div>
            <p className="text-sm font-bold text-slate-900">Leave Management</p>
            <p className="text-[10px] text-slate-600">Student &amp; Staff Leave Approvals</p>
          </div>
        )}
        {tab === "chat" && (
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-slate-900">Messages</p>
              <p className="text-[10px] text-slate-600">Faculty &amp; Staff Communication</p>
            </div>
            <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-slate-600">
              <MoreVertical className="w-3.5 h-3.5" />
            </span>
          </div>
        )}
        {tab === "profile" && (
          <div>
            <p className="text-sm font-bold text-slate-900">Profile</p>
            <p className="text-[10px] text-slate-600">Teacher Profile &amp; Preferences</p>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-3.5 py-3 space-y-3">
        {tab === "home" && (
          <TeacherHomeTab
            noticeIdx={noticeIdx}
            meghnaSubmitted={meghnaSubmitted}
            onNextNotice={() => setNoticeIdx((noticeIdx + 1) % TEACHER_NOTICES.length)}
            onOpenAttendance={() => setTab("attendance")}
            onToast={onToast}
          />
        )}

        {tab === "attendance" && (
          <TeacherAttendanceTab
            students={students}
            rollCallOpen={rollCallOpen}
            meghnaSubmitted={meghnaSubmitted}
            staffCheckedIn={staffCheckedIn}
            onToggleStudent={toggleStudent}
            onSetRollCallOpen={setRollCallOpen}
            onSubmitAttendance={() => {
              setMeghnaSubmitted(true);
              setRollCallOpen(false);
              onToast("Class 9-A Submitted. Guardians notified.");
            }}
            onStaffCheckIn={() => {
              setStaffCheckedIn(true);
              onToast("Checked in at 07:55 AM");
            }}
            onOpenLeave={() => setTab("leave")}
            onToast={onToast}
          />
        )}

        {tab === "leave" && (
          <div className="p-3 rounded-xl bg-white border border-amber-200 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-800">
                Ayesha Rahman (8-A)
              </span>
              <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[9px] font-semibold">
                Pending
              </span>
            </div>
            <p className="text-[10px] text-slate-600">
              Medical leave request for 1 day (Fever).
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onToast("Leave Approved & Guardian Notified")}
                className="flex-1 py-1.5 rounded-md bg-teacher text-white text-[10px] font-semibold cursor-pointer"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => onToast("Leave Declined")}
                className="flex-1 py-1.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-semibold cursor-pointer"
              >
                Decline
              </button>
            </div>
          </div>
        )}

        {tab === "chat" && <TeacherChatTab />}

        {tab === "profile" && (
          <div className="space-y-2.5">
            <div className="p-3.5 rounded-xl bg-white border border-emerald-100 text-center relative">
              <span className="absolute top-3 right-3 w-6 h-6 rounded-md bg-[#E8F8F1] text-teacher flex items-center justify-center">
                <Edit3 className="w-3 h-3" />
              </span>
              <div className="w-11 h-11 mx-auto rounded-full bg-[#F0FDF4] text-teacher font-bold text-sm flex items-center justify-center border border-emerald-200">
                FR
              </div>
              <p className="text-xs font-bold text-slate-900 mt-2">Farhana Rahman</p>
              <p className="text-[10px] text-slate-500">
                Faculty Member · ID: EMP-2026-001
              </p>
              <div className="mt-2.5 px-3 py-1.5 rounded-lg bg-[#E8F8F1] flex items-center justify-between text-[10px] font-semibold text-teacher">
                <span>Faculty KPI Points</span>
                <span>850 Points</span>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-2.5 space-y-1.5 text-[10px] text-slate-700">
              <p className="text-[9px] font-bold text-slate-400">CONTACT INFORMATION</p>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-teacher" /> teacher@dhaka001.edu.bd
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-teacher" /> +8801711000101
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-teacher" /> Faculty Room 201
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="bg-[#E8F8F1] border-t border-emerald-100 px-2 py-2 grid grid-cols-5 items-center shrink-0">
        {NAV_TABS.map((nav) => {
          const Icon = nav.icon;
          const active = tab === nav.key;
          return (
            <button
              key={nav.key}
              type="button"
              onClick={() => {
                setTab(nav.key);
                setRollCallOpen(false);
              }}
              className="relative flex flex-col items-center justify-center cursor-pointer"
            >
              <div className="relative">
                <Icon
                  className={`w-4 h-4 ${active ? "text-teacher" : "text-slate-500"}`}
                />
                {nav.badge && (
                  <span className="absolute -top-1.5 -right-2 w-3.5 h-3.5 rounded-full bg-rose-500 text-white text-[8px] font-bold flex items-center justify-center">
                    {nav.badge}
                  </span>
                )}
              </div>
              <span
                className={`text-[8px] mt-0.5 ${
                  active ? "font-bold text-teacher" : "text-slate-500"
                }`}
              >
                {nav.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
