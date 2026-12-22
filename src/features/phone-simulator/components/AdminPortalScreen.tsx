import React, { useState } from "react";
import { Radio } from "lucide-react";
import { useTranslation } from "react-i18next";
import { ADMIN_ATTENDANCE_BY_INST } from "../data/phoneDemoData";
import { AdminInstKey } from "../model/types";

interface AdminPortalScreenProps {
  onToast: (msg: string) => void;
}

const FEE_BARS = [65, 78, 84, 72, 91];
const INST_KEYS: AdminInstKey[] = ["school", "college", "kg", "madrasa"];

export const AdminPortalScreen: React.FC<AdminPortalScreenProps> = ({
  onToast,
}) => {
  const { t } = useTranslation("common");
  const [adminInst, setAdminInst] = useState<AdminInstKey>("school");

  return (
    <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
      <div className="bg-slate-900 text-white px-4 py-3 shrink-0">
        <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">
          Studigo Admin Portal
        </p>
        <p className="text-sm font-bold">{t("adminDemo.title")}</p>
      </div>

      <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
        <div className="grid grid-cols-4 gap-1 bg-slate-200/70 p-1 rounded-lg text-[9px] font-semibold">
          {INST_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setAdminInst(key)}
              className={`py-1 rounded-md cursor-pointer ${
                adminInst === key ? "bg-brand text-white" : "text-slate-600"
              }`}
            >
              {t(`adminDemo.${key}`)}
            </button>
          ))}
        </div>

        <div className="p-3.5 rounded-xl bg-brand text-white">
          <p className="text-[10px] text-indigo-200">
            {t("adminDemo.attendance")}
          </p>
          <p className="text-2xl font-bold mt-0.5">
            {ADMIN_ATTENDANCE_BY_INST[adminInst]}
          </p>
          <div className="w-full h-1.5 bg-white/20 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-white rounded-full" style={{ width: "95%" }} />
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white border border-slate-200">
          <div className="flex justify-between text-[10px] font-semibold text-slate-800 mb-2">
            <span>{t("adminDemo.feeCollection")}</span>
            <span className="text-teacher">91%</span>
          </div>
          <div className="flex items-end gap-2 h-16 px-1">
            {FEE_BARS.map((height, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className={`w-full rounded-t ${
                    i === 4 ? "bg-brand" : "bg-slate-300"
                  }`}
                  style={{ height: `${height}%` }}
                />
                <span className="text-[8px] text-slate-400">M{i + 1}</span>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onToast(t("adminDemo.broadcastToast"))}
          className="w-full py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-[11px] flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Radio className="w-3.5 h-3.5" />
          {t("adminDemo.broadcast")}
        </button>
      </div>
    </div>
  );
};
