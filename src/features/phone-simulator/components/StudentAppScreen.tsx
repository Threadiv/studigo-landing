import React, { useEffect, useState } from "react";
import {
  Award,
  Bell,
  BookOpen,
  Calendar,
  ClipboardCheck,
  Clock,
  CreditCard,
  FileText,
  Home,
  MessageSquare,
  User,
  Users,
} from "lucide-react";
import { StudentTab } from "../model/types";
import { StudentChatTab } from "./StudentChatTab";
import { StudentFeesTab } from "./StudentFeesTab";

interface StudentAppScreenProps {
  externalScreen?: string;
  onToast: (msg: string) => void;
}

const QUICK_ACCESS = [
  { label: "Attendance", bg: "bg-blue-50 text-blue-600", icon: Calendar },
  { label: "Calendar", bg: "bg-sky-50 text-sky-600", icon: Clock },
  { label: "Syllabus", bg: "bg-emerald-50 text-emerald-600", icon: BookOpen },
  { label: "Exams", bg: "bg-cyan-50 text-cyan-600", icon: ClipboardCheck },
  { label: "Results", bg: "bg-amber-50 text-amber-600", icon: Award },
  { label: "Leave & Consent", bg: "bg-rose-50 text-rose-500", icon: FileText },
  { label: "Faculty", bg: "bg-teal-50 text-teal-600", icon: Users },
  { label: "Homework", bg: "bg-indigo-50 text-indigo-600", icon: FileText },
];

const NAV_TABS: Array<{
  key: StudentTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { key: "home", label: "Home", icon: Home },
  { key: "fees", label: "Fees", icon: CreditCard },
  { key: "chat", label: "Chat", icon: MessageSquare },
  { key: "profile", label: "Profile", icon: User },
];

export const StudentAppScreen: React.FC<StudentAppScreenProps> = ({
  externalScreen,
  onToast,
}) => {
  const [tab, setTab] = useState<StudentTab>("home");
  const [inAppLang, setInAppLang] = useState<"EN" | "বাং">("EN");
  const [feePaid, setFeePaid] = useState(false);
  const [fontScale, setFontScale] = useState<0 | 1 | 2>(1);

  useEffect(() => {
    if (
      externalScreen &&
      ["home", "fees", "chat", "profile"].includes(externalScreen)
    ) {
      setTab(externalScreen as StudentTab);
    }
  }, [externalScreen]);

  const scaleTextClass =
    fontScale === 0 ? "text-[10px]" : fontScale === 2 ? "text-[13px]" : "text-[11px]";
  const scaleLabel = fontScale === 0 ? "Small" : fontScale === 2 ? "Large" : "Medium";

  return (
    <div className={`flex-1 flex flex-col bg-guardian-bg overflow-hidden ${scaleTextClass}`}>
      <div className="bg-guardian-sky px-3.5 pt-2 pb-2.5 flex items-center justify-between shrink-0 border-b border-blue-100">
        <div className="min-w-0">
          {tab === "home" && (
            <>
              <p className="text-[9px] text-slate-600 truncate">
                Assalamualaikum, Md. Habibur Rahman
              </p>
              <p className="text-[10px] font-bold text-guardian truncate">
                Ward: Ayesha Rahman (8-A)
              </p>
            </>
          )}
          {tab === "fees" && (
            <>
              <p className="text-sm font-bold text-slate-900">Fees</p>
              <p className="text-[9px] text-slate-500">Academic Session 2026-2027</p>
            </>
          )}
          {tab === "chat" && (
            <>
              <p className="text-sm font-bold text-slate-900">Teacher Messages</p>
              <p className="text-[9px] text-slate-500">Ayesha Rahman · Class 8-A</p>
            </>
          )}
          {tab === "profile" && <p className="text-sm font-bold text-slate-900">Profile</p>}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <div className="flex bg-white p-0.5 rounded-md border border-blue-100 text-[9px] font-semibold">
            {(["EN", "বাং"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setInAppLang(code)}
                className={`px-1.5 py-0.5 rounded cursor-pointer ${
                  inAppLang === code ? "bg-guardian text-white" : "text-slate-500"
                }`}
              >
                {code}
              </button>
            ))}
          </div>
          <span className="w-7 h-7 rounded-full bg-white text-guardian flex items-center justify-center">
            <Bell className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3.5 py-3 space-y-3">
        {tab === "home" && (
          <>
            <div className="p-3 rounded-xl bg-white border border-blue-100 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-guardian-sky text-guardian font-bold text-xs flex items-center justify-center">
                  AR
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-xs">
                    {inAppLang === "বাং" ? "আয়েশা রহমান" : "Ayesha Rahman"}
                  </p>
                  <p className="text-[9px] text-slate-500">
                    Class 8 - A · Roll 12 · STD-1024
                  </p>
                  <p className="text-[9px] font-semibold text-guardian">
                    Class Teacher: Prof. Dilip Roy
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-center">
                <div className="bg-guardian-bg rounded-lg py-2 px-1">
                  <p className="font-bold text-slate-900 text-xs">95.5%</p>
                  <p className="text-[8px] text-slate-500">Attendance</p>
                </div>
                <div className="bg-guardian-bg rounded-lg py-2 px-1">
                  <p className="font-bold text-slate-900 text-xs">5.00</p>
                  <p className="text-[8px] text-slate-500">GPA</p>
                </div>
                <div className="bg-guardian-bg rounded-lg py-2 px-1">
                  <p className="font-bold text-slate-900 text-xs">3rd</p>
                  <p className="text-[8px] text-slate-500">Class Rank</p>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-guardian-sky border border-blue-100 flex items-center justify-between">
              <div>
                <p className="text-[9px] text-slate-600">Term 2 Tuition &amp; Lab Due</p>
                <p className="text-sm font-bold text-slate-900">
                  {feePaid ? "BDT 0" : "BDT 4,500"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTab("fees")}
                className="px-3 py-1.5 rounded-lg bg-guardian text-white text-[10px] font-semibold cursor-pointer"
              >
                {feePaid ? "Paid" : "Pay Now"}
              </button>
            </div>

            <div>
              <p className="font-bold text-slate-800 text-xs mb-2">Quick Access</p>
              <div className="grid grid-cols-3 gap-1.5 text-center">
                {QUICK_ACCESS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => onToast(`Viewing ${item.label}`)}
                      className="flex flex-col items-center p-1.5 rounded-lg hover:bg-white transition cursor-pointer"
                    >
                      <span
                        className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center mb-1`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-[9px] font-medium text-slate-700 leading-tight">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {tab === "fees" && (
          <StudentFeesTab
            feePaid={feePaid}
            onPay={() => {
              setFeePaid(true);
              onToast("Payment confirmed. Receipt generated.");
            }}
            onReset={() => setFeePaid(false)}
          />
        )}

        {tab === "chat" && <StudentChatTab />}

        {tab === "profile" && (
          <div className="space-y-2.5">
            <div className="p-3 rounded-xl bg-white border border-blue-100 space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 border border-guardian/40 text-guardian font-bold text-xs flex items-center justify-center">
                  HR
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-xs">
                    Md. Habibur Rahman
                  </p>
                  <p className="text-[9px] text-slate-500">
                    Guardian · Business Professional
                  </p>
                </div>
              </div>
              <div className="space-y-1 pt-1.5 border-t border-slate-100 text-[9px] text-slate-700">
                <p>
                  <span className="text-slate-400">PHONE:</span> +880 1700-123456
                </p>
                <p>
                  <span className="text-slate-400">EMAIL:</span> habibur.rahman@example.com
                </p>
                <p>
                  <span className="text-slate-400">ADDRESS:</span> House 42, Road 9/A, Dhanmondi, Dhaka
                </p>
                <p className="text-rose-600 font-semibold">
                  EMERGENCY: +880 1711-987654
                </p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white border border-blue-100 space-y-2">
              <div className="flex justify-between items-center">
                <label
                  htmlFor="guardian-font-scale"
                  className="font-semibold text-slate-800 text-[10px]"
                >
                  Font &amp; Display Scale
                </label>
                <span className="text-[10px] font-bold text-guardian">
                  {scaleLabel}
                </span>
              </div>
              <input
                id="guardian-font-scale"
                type="range"
                min={0}
                max={2}
                step={1}
                value={fontScale}
                onChange={(e) => setFontScale(Number(e.target.value) as 0 | 1 | 2)}
                className="w-full accent-guardian cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-slate-400">
                <span>Small</span>
                <span className="text-guardian font-medium">Medium</span>
                <span>Large</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="bg-guardian-sky border-t border-blue-100 px-3 py-2 grid grid-cols-4 items-center shrink-0">
        {NAV_TABS.map((nav) => {
          const Icon = nav.icon;
          const active = tab === nav.key;
          return (
            <button
              key={nav.key}
              type="button"
              onClick={() => setTab(nav.key)}
              className="flex flex-col items-center justify-center cursor-pointer"
            >
              <Icon
                className={`w-4 h-4 ${active ? "text-guardian" : "text-slate-500"}`}
              />
              <span
                className={`text-[8px] mt-0.5 ${
                  active ? "font-bold text-guardian" : "text-slate-500"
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
