import React from "react";
import {
  AlertTriangle,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  FolderOpen,
  GraduationCap,
  Megaphone,
  Monitor,
  ShieldCheck,
} from "lucide-react";
import { TEACHER_NOTICES } from "../data/phoneDemoData";

interface TeacherHomeTabProps {
  noticeIdx: number;
  meghnaSubmitted: boolean;
  onNextNotice: () => void;
  onOpenAttendance: () => void;
  onToast: (msg: string) => void;
}

const QUICK_ACTIONS = [
  { label: "Announcements", bg: "bg-blue-50 text-blue-600", icon: Megaphone },
  { label: "Homework", bg: "bg-amber-50 text-amber-600", icon: BookOpen },
  { label: "Marks", bg: "bg-emerald-50 text-teacher", icon: Award },
  { label: "Students", bg: "bg-indigo-50 text-indigo-600", icon: GraduationCap },
  { label: "Materials", bg: "bg-orange-50 text-orange-600", icon: FolderOpen },
  { label: "Syllabus", bg: "bg-teal-50 text-teal-600", icon: FileText },
  { label: "Calendar", bg: "bg-sky-50 text-sky-600", icon: Calendar },
  { label: "Results Gate", bg: "bg-purple-50 text-purple-600", icon: ShieldCheck },
  { label: "Exam Halls", bg: "bg-blue-50 text-blue-700", icon: Monitor },
];

export const TeacherHomeTab: React.FC<TeacherHomeTabProps> = React.memo(
  ({
    noticeIdx,
    meghnaSubmitted,
    onNextNotice,
    onOpenAttendance,
    onToast,
  }) => {
    const notice = TEACHER_NOTICES[noticeIdx];

    return (
      <>
        <div className="grid grid-cols-3 gap-2">
          <div className="p-2.5 rounded-xl bg-[#EEF4FF] border border-blue-100">
            <p className="text-[9px] font-semibold text-blue-700">Classes today</p>
            <p className="text-lg font-bold text-blue-700 mt-1">5</p>
          </div>
          <div className="p-2.5 rounded-xl bg-[#E8F8F1] border border-emerald-100">
            <p className="text-[9px] font-semibold text-teacher">My Classes</p>
            <p className="text-lg font-bold text-teacher mt-1">3</p>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F5F0FF] border border-purple-100">
            <p className="text-[9px] font-semibold text-purple-700">Homework</p>
            <p className="text-lg font-bold text-purple-700 mt-1">3</p>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-bold tracking-wider text-slate-600">
              NOTICE BOARD
            </span>
            <button
              type="button"
              onClick={onNextNotice}
              className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-700 text-[9px] font-semibold cursor-pointer"
            >
              Next
            </button>
          </div>
          <button
            type="button"
            onClick={onNextNotice}
            className="w-full text-left p-3 rounded-xl bg-guardian-sky border border-blue-100 cursor-pointer"
          >
            <div className="flex justify-between items-start gap-2">
              <div>
                <p className="text-[11px] font-bold text-slate-900 leading-snug">
                  {notice.title}
                </p>
                <p className="text-[9px] text-slate-500 mt-0.5">{notice.org}</p>
              </div>
              <span className="px-2 py-1 rounded-md bg-white text-blue-700 text-[9px] font-bold shrink-0">
                {notice.date}
              </span>
            </div>
            <div className="flex items-center justify-between mt-2.5">
              <span className="text-[9px] font-medium text-slate-500">
                Notice {noticeIdx + 1} of {TEACHER_NOTICES.length}
              </span>
              <span className="text-[9px] font-bold text-blue-500 tracking-wider">
                {notice.tag}
              </span>
            </div>
          </button>
        </div>

        <div className="space-y-1.5">
          <span className="text-[10px] font-bold tracking-wider text-slate-600">
            PENDING TASKS
          </span>
          <button
            type="button"
            onClick={onOpenAttendance}
            className="w-full p-2.5 rounded-xl bg-[#FEF9E7] border border-amber-200/80 flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span className="w-7 h-7 rounded-lg bg-amber-200/70 text-amber-800 flex items-center justify-center shrink-0">
              <Clock className="w-3.5 h-3.5" />
            </span>
            <div>
              <p className="text-[11px] font-bold text-amber-950">
                Attendance pending
              </p>
              <p className="text-[9px] font-medium text-amber-700">
                {meghnaSubmitted ? "All Completed" : "3 Pending · Tap to open"}
              </p>
            </div>
          </button>
          <div className="w-full p-2.5 rounded-xl bg-[#FEF2F2] border border-rose-200/80 flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-rose-200/60 text-rose-700 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-3.5 h-3.5" />
            </span>
            <div>
              <p className="text-[11px] font-bold text-rose-950">
                Students needing attention
              </p>
              <p className="text-[9px] font-medium text-rose-600">25 At Risk</p>
            </div>
          </div>
        </div>

        <div>
          <span className="text-[10px] font-bold tracking-wider text-slate-600 block mb-2">
            QUICK ACTIONS
          </span>
          <div className="grid grid-cols-3 gap-1.5 text-center">
            {QUICK_ACTIONS.map((qa) => {
              const Icon = qa.icon;
              return (
                <button
                  key={qa.label}
                  type="button"
                  onClick={() => onToast(`Opened ${qa.label}`)}
                  className="flex flex-col items-center p-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
                >
                  <span
                    className={`w-8 h-8 rounded-lg ${qa.bg} flex items-center justify-center mb-1`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[9px] font-medium text-slate-700 leading-tight">
                    {qa.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5 pb-1">
          <span className="text-[10px] font-bold tracking-wider text-slate-600">
            TODAY&apos;S CLASSES
          </span>
          <div className="p-2.5 rounded-xl bg-[#E8F8F1] border border-emerald-100 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-slate-800">
                08:00 AM · Class 8 - A (Padma)
              </p>
              <p className="text-[9px] text-teacher">Mathematics · Room 101</p>
            </div>
            <CheckCircle2 className="w-4 h-4 text-teacher" />
          </div>
          <div className="p-2.5 rounded-xl bg-[#E8F8F1] border border-emerald-100 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-slate-800">
                08:50 AM · Class 9 - A (Meghna)
              </p>
              <p className="text-[9px] text-teacher">Physics · Classroom</p>
            </div>
            <CheckCircle2 className="w-4 h-4 text-teacher" />
          </div>
        </div>
      </>
    );
  }
);

TeacherHomeTab.displayName = "TeacherHomeTab";
