import React, { useCallback, useEffect, useRef, useState } from "react";
import { Bell, CheckCircle2, RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import { PhoneAppMode } from "../../../shared/types/content";
import { Button, Tabs, TabsList, TabsTrigger } from "../../../shared/ui";
import { usePhoneTilt } from "../hooks/usePhoneTilt";
import { AdminPortalScreen } from "./AdminPortalScreen";
import { PhoneToast } from "./PhoneToast";
import { StudentAppScreen } from "./StudentAppScreen";
import { TeacherAppScreen } from "./TeacherAppScreen";

interface StudigoPhoneProps {
  externalApp?: PhoneAppMode;
  externalScreen?: string;
  onSyncExternal?: (app: PhoneAppMode) => void;
}

const APP_MODES: PhoneAppMode[] = ["teacher", "student", "admin"];

export const StudigoPhone: React.FC<StudigoPhoneProps> = ({
  externalApp,
  externalScreen,
  onSyncExternal,
}) => {
  const { t } = useTranslation("common");
  const [appMode, setAppMode] = useState<PhoneAppMode>(externalApp || "teacher");
  const [tiltEnabled, setTiltEnabled] = useState(true);
  const [toastMsg, setToastMsg] = useState("");
  const toastTimerRef = useRef<number | null>(null);
  const { transform, onMouseMove, onMouseLeave } = usePhoneTilt(tiltEnabled);

  useEffect(() => {
    if (externalApp) setAppMode(externalApp);
  }, [externalApp]);

  useEffect(
    () => () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    },
    []
  );

  const fireToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToastMsg(""), 2400);
  }, []);

  const handleModeChange = (mode: string) => {
    const next = mode as PhoneAppMode;
    setAppMode(next);
    onSyncExternal?.(next);
  };

  const glowColor =
    appMode === "teacher"
      ? "bg-teacher"
      : appMode === "student"
      ? "bg-guardian"
      : "bg-brand";

  const statusBarColor =
    appMode === "teacher"
      ? "bg-teacher-mint text-slate-800"
      : appMode === "student"
      ? "bg-guardian-sky text-slate-800"
      : "bg-slate-900 text-white";

  const topChipLabel =
    appMode === "teacher"
      ? t("phoneSwitcher.chipTeacher")
      : appMode === "student"
      ? t("phoneSwitcher.chipStudent")
      : t("phoneSwitcher.chipAdmin");

  return (
    <div className="phone-isolated flex flex-col items-center w-full max-w-full">
      <Tabs
        value={appMode}
        onValueChange={handleModeChange}
        className="mb-5 sm:mb-6 max-w-full"
      >
        <TabsList className="flex-wrap h-auto bg-transparent p-0 gap-1.5 sm:gap-2">
          {APP_MODES.map((mode) => (
            <TabsTrigger
              key={mode}
              value={mode}
              className="text-[11px] sm:text-xs font-semibold px-3 py-1.5 rounded-full bg-transparent shadow-none text-muted-foreground hover:text-foreground hover:bg-white/45 data-[state=active]:bg-white/75 data-[state=active]:backdrop-blur-md data-[state=active]:text-brand data-[state=active]:shadow-none transition-colors"
            >
              {t(`phoneSwitcher.${mode}`)}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div
        className="relative flex justify-center items-center py-2 px-1 sm:px-2 w-full max-w-[360px]"
        style={{ perspective: "1300px" }}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
      >
        <div
          aria-hidden="true"
          className={`absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full blur-3xl opacity-25 pointer-events-none transition-colors duration-500 ${glowColor}`}
        />

        <div
          className="relative w-full max-w-[292px] sm:max-w-[314px] md:max-w-[324px] rounded-[2.5rem] sm:rounded-[2.8rem] p-[7px] sm:p-[9px] bg-gradient-to-b from-slate-700 via-slate-900 to-slate-800 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.22)] border border-slate-500/50 transition-transform duration-300 ease-out"
          style={{ transform, transformStyle: "preserve-3d" }}
        >
          <div
            className="hidden sm:flex items-center gap-2 absolute sm:-left-6 lg:-left-4 xl:-left-10 top-20 z-30 bg-white/95 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-200/90 shadow-lg"
            style={{ transform: "translateZ(42px)" }}
          >
            <CheckCircle2 className="w-4 h-4 text-teacher shrink-0" />
            <span className="text-[11px] font-bold text-slate-900 whitespace-nowrap">
              {topChipLabel}
            </span>
          </div>

          <div
            className="hidden sm:flex items-center gap-2 absolute sm:-right-6 lg:-right-4 xl:-right-9 bottom-24 z-30 bg-white/95 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-200/90 shadow-lg"
            style={{ transform: "translateZ(48px)" }}
          >
            <Bell className="w-4 h-4 text-accent-orange shrink-0" />
            <span className="text-[11px] font-bold text-slate-900 whitespace-nowrap">
              {t("phoneSwitcher.chipAlert")}
            </span>
          </div>

          <div className="absolute -left-[3px] top-24 w-[3px] h-7 bg-slate-500 rounded-l" />
          <div className="absolute -left-[3px] top-36 w-[3px] h-12 bg-slate-500 rounded-l" />
          <div className="absolute -right-[3px] top-32 w-[3px] h-14 bg-slate-500 rounded-r" />

          <div className="absolute inset-[7px] sm:inset-[9px] rounded-[2.1rem] sm:rounded-[2.3rem] pointer-events-none z-20 bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.09]" />

          <div className="relative bg-white rounded-[2.1rem] sm:rounded-[2.3rem] overflow-hidden h-[520px] sm:h-[565px] flex flex-col border border-black/15">
            <div
              className={`px-5 pt-2 pb-1.5 flex items-center justify-between text-[10px] font-semibold relative z-20 ${statusBarColor}`}
            >
              <span>18:50</span>
              <div className="w-20 h-4 bg-black rounded-full flex items-center justify-end px-2">
                <span className="w-2 h-2 rounded-full bg-slate-800 border border-slate-600" />
              </div>
              <span>93%</span>
            </div>

            <PhoneToast message={toastMsg} />

            {appMode === "teacher" && (
              <TeacherAppScreen
                externalScreen={externalApp === "teacher" ? externalScreen : undefined}
                onToast={fireToast}
              />
            )}

            {appMode === "student" && (
              <StudentAppScreen
                externalScreen={externalApp === "student" ? externalScreen : undefined}
                onToast={fireToast}
              />
            )}

            {appMode === "admin" && <AdminPortalScreen onToast={fireToast} />}

            <div className="bg-white py-1.5 flex justify-center shrink-0">
              <div className="w-24 h-1 bg-slate-300 rounded-full" />
            </div>
          </div>
        </div>

        <div className="absolute -bottom-4 w-52 h-6 bg-slate-900/[0.07] blur-2xl rounded-full pointer-events-none" />
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setTiltEnabled((prev) => !prev)}
        className="mt-6 hidden sm:inline-flex text-muted-foreground"
      >
        <RotateCcw data-icon="inline-start" aria-hidden="true" />
        {tiltEnabled ? "3D Tilt: ON" : "3D Tilt: OFF"}
      </Button>
    </div>
  );
};
