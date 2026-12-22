import React, { useState } from "react";

interface StudentFeesTabProps {
  feePaid: boolean;
  onPay: () => void;
  onReset: () => void;
}

export const StudentFeesTab: React.FC<StudentFeesTabProps> = ({
  feePaid,
  onPay,
  onReset,
}) => {
  const [showBreakdown, setShowBreakdown] = useState(false);

  return (
    <>
      <div className="p-3.5 rounded-xl bg-white border border-blue-100 space-y-2.5">
        <div className="flex justify-between text-[9px]">
          <span className="text-slate-500">ACADEMIC SESSION 2026-2027</span>
          <span className="text-guardian font-semibold">Due 15 Nov 2026</span>
        </div>
        <div>
          <p className="text-[9px] text-slate-500">Total Due</p>
          <p className="text-xl font-bold text-slate-900">
            {feePaid ? "BDT 0" : "BDT 4,500"}
          </p>
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-center">
          <div className="bg-guardian-bg rounded-lg py-1.5 px-1">
            <p className="font-bold text-slate-900 text-[10px]">
              {feePaid ? "0" : "2"}
            </p>
            <p className="text-[8px] text-slate-500">Pending</p>
          </div>
          <div className="bg-guardian-bg rounded-lg py-1.5 px-1">
            <p className="font-bold text-slate-900 text-[10px]">
              {feePaid ? "BDT 27,000" : "BDT 22,500"}
            </p>
            <p className="text-[8px] text-slate-500">Paid</p>
          </div>
          <div className="bg-guardian-bg rounded-lg py-1.5 px-1">
            <p className="font-bold text-slate-900 text-[10px]">
              {feePaid ? "Today" : "12 Oct 2026"}
            </p>
            <p className="text-[8px] text-slate-500">Last Paid</p>
          </div>
        </div>
        {feePaid ? (
          <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 p-2 rounded-lg">
            <span className="text-[10px] font-semibold text-emerald-700">
              Receipt #STG-9921 Confirmed
            </span>
            <button
              type="button"
              onClick={onReset}
              className="text-[9px] text-slate-500 underline cursor-pointer"
            >
              Reset
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onPay}
            className="w-full py-2 rounded-lg bg-guardian hover:bg-blue-700 text-white font-semibold text-[10px] cursor-pointer"
          >
            Pay Minimum Fee · BDT 4,500
          </button>
        )}
      </div>

      {!feePaid && (
        <div className="space-y-2">
          <div className="p-2.5 rounded-xl bg-white border border-slate-100 space-y-1">
            <div className="flex justify-between font-bold text-[10px] text-slate-900">
              <span>November Tuition Fee</span>
              <span>BDT 3,500</span>
            </div>
            <p className="text-[8px] text-slate-500">
              INV-2026-1101 · Due 15 Nov 2026
            </p>
            <button
              type="button"
              onClick={() => setShowBreakdown((prev) => !prev)}
              className="text-[9px] font-semibold text-guardian cursor-pointer"
            >
              {showBreakdown ? "Hide Breakdown" : "View Breakdown"}
            </button>
            {showBreakdown && (
              <div className="p-2 rounded bg-blue-50/70 text-[9px] text-slate-700 space-y-0.5">
                <div className="flex justify-between">
                  <span>Monthly Tuition</span>
                  <span>BDT 3,200</span>
                </div>
                <div className="flex justify-between">
                  <span>Portal Fee</span>
                  <span>BDT 300</span>
                </div>
              </div>
            )}
          </div>
          <div className="p-2.5 rounded-xl bg-white border border-slate-100">
            <div className="flex justify-between font-bold text-[10px] text-slate-900">
              <span>Science Lab &amp; Club Fee</span>
              <span>BDT 1,000</span>
            </div>
            <p className="text-[8px] text-slate-500">INV-2026-1102</p>
          </div>
        </div>
      )}
    </>
  );
};
