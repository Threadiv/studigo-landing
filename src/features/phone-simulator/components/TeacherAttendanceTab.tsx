import React, { useState } from "react";
import { ArrowLeft, BarChart3 } from "lucide-react";
import { MeghnaStudent } from "../model/types";

interface TeacherAttendanceTabProps {
  students: MeghnaStudent[];
  rollCallOpen: boolean;
  meghnaSubmitted: boolean;
  staffCheckedIn: boolean;
  onToggleStudent: (id: number) => void;
  onSetRollCallOpen: (open: boolean) => void;
  onSubmitAttendance: () => void;
  onStaffCheckIn: () => void;
  onOpenLeave: () => void;
  onToast: (msg: string) => void;
}

export const TeacherAttendanceTab: React.FC<TeacherAttendanceTabProps> = ({
  students,
  rollCallOpen,
  meghnaSubmitted,
  staffCheckedIn,
  onToggleStudent,
  onSetRollCallOpen,
  onSubmitAttendance,
  onStaffCheckIn,
  onOpenLeave,
  onToast,
}) => {
  const [subTab, setSubTab] = useState<"registers" | "checkin">("registers");

  return (
    <>
      <div className="flex bg-slate-100 p-1 rounded-lg">
        <button
          type="button"
          onClick={() => setSubTab("registers")}
          className={`flex-1 py-1.5 rounded-md text-[10px] font-semibold transition cursor-pointer ${
            subTab === "registers"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-500"
          }`}
        >
          Class Registers
        </button>
        <button
          type="button"
          onClick={() => setSubTab("checkin")}
          className={`flex-1 py-1.5 rounded-md text-[10px] font-semibold transition cursor-pointer ${
            subTab === "checkin"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-500"
          }`}
        >
          My Staff Check-In
        </button>
      </div>

      {subTab === "checkin" ? (
        <div className="p-4 rounded-xl bg-[#E8F8F1] border border-emerald-200 text-center space-y-2.5">
          <p className="text-xs font-bold text-slate-800">Faculty Daily Check-In</p>
          <p className="text-[10px] text-slate-600">
            Farhana Rahman · ID: EMP-2026-001
          </p>
          <button
            type="button"
            onClick={onStaffCheckIn}
            className="w-full py-2 rounded-lg font-semibold text-xs text-white bg-teacher hover:bg-emerald-700 cursor-pointer"
          >
            {staffCheckedIn ? "Checked In · 07:55 AM" : "Tap to Staff Check-In"}
          </button>
        </div>
      ) : rollCallOpen ? (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => onSetRollCallOpen(false)}
              className="text-[10px] font-semibold text-teacher flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3 h-3" /> Back
            </button>
            <span className="text-[10px] font-bold text-slate-800">
              Class 9-A (Meghna) · Physics
            </span>
          </div>

          {students.map((student) => (
            <button
              key={student.id}
              type="button"
              onClick={() => onToggleStudent(student.id)}
              className="w-full p-2 rounded-lg bg-white border border-emerald-100 flex items-center justify-between cursor-pointer"
            >
              <span className="text-[11px] font-medium text-slate-800">
                <span className="text-teacher font-bold mr-1.5">
                  #{student.roll}
                </span>
                {student.name}
              </span>
              <span
                className={`px-2 py-0.5 rounded text-[9px] font-semibold ${
                  student.present
                    ? "bg-emerald-100 text-teacher"
                    : "bg-rose-100 text-rose-700"
                }`}
              >
                {student.present ? "Present" : "Absent"}
              </span>
            </button>
          ))}

          <button
            type="button"
            onClick={onSubmitAttendance}
            className="w-full py-2 rounded-lg bg-teacher text-white font-semibold text-xs cursor-pointer"
          >
            Submit Attendance
          </button>
        </div>
      ) : (
        <>
          <div className="p-2.5 rounded-xl bg-[#FEF3C7] flex items-center justify-between">
            <span className="text-[11px] font-semibold text-amber-950">
              Student Leave Requests
            </span>
            <button
              type="button"
              onClick={onOpenLeave}
              className="px-2.5 py-1 rounded-md bg-amber-600 text-white text-[9px] font-semibold cursor-pointer"
            >
              Review
            </button>
          </div>

          <div className="p-3 rounded-xl bg-[#E8F8F1] border border-emerald-200/70 space-y-2">
            <div className="flex justify-between text-[9px] font-bold text-teacher">
              <span>TODAY&apos;S REGISTERS</span>
              <span>
                {meghnaSubmitted ? "2 of 2 Completed" : "1 of 2 Completed"}
              </span>
            </div>
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-xl font-bold text-slate-900">
                  {meghnaSubmitted ? "100%" : "50%"}
                </span>
                <span className="text-[9px] text-slate-600 ml-1">
                  Daily Progress
                </span>
              </div>
              <span className="text-[9px] font-semibold text-teacher">
                {meghnaSubmitted ? "All Registers Done" : "Class 9-A is Next"}
              </span>
            </div>
            <div className="w-full h-1.5 bg-emerald-200/80 rounded-full overflow-hidden">
              <div
                className="h-full bg-teacher rounded-full transition-all duration-500"
                style={{ width: meghnaSubmitted ? "100%" : "50%" }}
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[11px] font-bold text-slate-800">
                Today&apos;s Scheduled Registers
              </span>
              <span className="text-[9px] text-slate-500">2 Classes</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#E8F8F1]/80 border border-emerald-100 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-slate-900">
                  08:00 · Class 8-A (Padma)
                </p>
                <p className="text-[9px] text-slate-500">Mathematics · Classroom</p>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-teacher text-[9px] font-semibold">
                Submitted
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#E8F8F1]/80 border border-emerald-100 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-slate-900">
                  08:50 · Class 9-A (Meghna)
                </p>
                <p className="text-[9px] text-slate-500">Physics · Classroom</p>
              </div>
              <button
                type="button"
                onClick={() => onSetRollCallOpen(true)}
                className={`px-2.5 py-1 rounded-md text-[9px] font-semibold cursor-pointer ${
                  meghnaSubmitted
                    ? "bg-emerald-100 text-teacher"
                    : "bg-teacher text-white"
                }`}
              >
                {meghnaSubmitted ? "Submitted" : "Attendance"}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onToast("Monthly Attendance: 94.6% average")}
            className="w-full py-2 rounded-lg bg-[#E8F8F1] text-teacher text-[10px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <BarChart3 className="w-3.5 h-3.5" />
            View Monthly Attendance Trends
          </button>
        </>
      )}
    </>
  );
};
