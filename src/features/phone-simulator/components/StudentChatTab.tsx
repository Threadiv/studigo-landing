import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";
import {
  GUARDIAN_TEACHERS,
  INITIAL_GUARDIAN_MESSAGES,
} from "../data/phoneDemoData";
import { ChatMessage, GuardianTeacherContact } from "../model/types";

export const StudentChatTab: React.FC = () => {
  const [filter, setFilter] = useState<"all" | "class" | "subject">("all");
  const [activeTeacher, setActiveTeacher] =
    useState<GuardianTeacherContact | null>(null);
  const [reply, setReply] = useState("");
  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>(
    INITIAL_GUARDIAN_MESSAGES
  );

  const sendMessage = () => {
    if (!activeTeacher || !reply.trim()) return;
    setMessages((prev) => ({
      ...prev,
      [activeTeacher.id]: [
        ...(prev[activeTeacher.id] || [
          {
            from: "them",
            text: activeTeacher.sub,
            time: activeTeacher.time,
          },
        ]),
        { from: "me", text: reply, time: "Now" },
      ],
    }));
    setReply("");
  };

  if (activeTeacher) {
    const thread = messages[activeTeacher.id] || [
      { from: "them", text: activeTeacher.sub, time: activeTeacher.time },
    ];
    return (
      <div className="space-y-2">
        <button
          type="button"
          onClick={() => setActiveTeacher(null)}
          className="text-[10px] font-semibold text-guardian flex items-center gap-1 cursor-pointer"
        >
          <ArrowLeft className="w-3 h-3" /> Back to Teachers
        </button>
        <p className="text-[11px] font-bold text-slate-900">
          {activeTeacher.name}
        </p>
        <div className="p-2.5 rounded-xl bg-white border border-blue-100 space-y-2 min-h-[190px]">
          {thread.map((msg, i) => (
            <div
              key={`${msg.time}-${i}`}
              className={`p-2 rounded-lg text-[10px] max-w-[85%] ${
                msg.from === "me"
                  ? "ml-auto bg-guardian text-white"
                  : "bg-slate-100 text-slate-800"
              }`}
            >
              <p>{msg.text}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-1.5">
          <input
            type="text"
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Message teacher..."
            className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-[10px] outline-none"
          />
          <button
            type="button"
            onClick={sendMessage}
            className="px-3 py-1.5 rounded-lg bg-guardian text-white text-[10px] font-semibold cursor-pointer"
          >
            Send
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex gap-1 bg-white p-1 rounded-lg text-[9px] font-medium border border-blue-100">
        {[
          { key: "all", label: "All Teachers" },
          { key: "class", label: "Class Teacher" },
          { key: "subject", label: "Subject" },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setFilter(item.key as "all" | "class" | "subject")}
            className={`flex-1 py-1 rounded cursor-pointer ${
              filter === item.key
                ? "bg-guardian-sky text-guardian font-semibold"
                : "text-slate-500"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="space-y-1.5">
        {GUARDIAN_TEACHERS.filter(
          (teacher) => filter === "all" || teacher.role === filter
        ).map((teacher) => (
          <button
            key={teacher.id}
            type="button"
            onClick={() => setActiveTeacher(teacher)}
            className="w-full p-2 rounded-xl bg-white border border-blue-50 flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span
              className={`w-8 h-8 rounded-full ${teacher.bg} text-white font-bold text-[10px] flex items-center justify-center shrink-0`}
            >
              {teacher.id}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between gap-1">
                <p className="text-[10px] font-bold text-slate-900 truncate">
                  {teacher.name}
                </p>
                <span className="text-[8px] text-guardian shrink-0">
                  {teacher.time}
                </span>
              </div>
              <p className="text-[9px] text-slate-500 truncate">{teacher.sub}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
