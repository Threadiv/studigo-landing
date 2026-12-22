import React, { useState } from "react";
import { ArrowLeft, Plus, Search } from "lucide-react";
import { INITIAL_TEACHER_MESSAGES } from "../data/phoneDemoData";
import { ChatMessage } from "../model/types";

export const TeacherChatTab: React.FC = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_TEACHER_MESSAGES);
  const [reply, setReply] = useState("");

  const sendMessage = () => {
    if (!reply.trim()) return;
    setMessages((prev) => [...prev, { from: "me", text: reply, time: "Now" }]);
    setReply("");
  };

  if (chatOpen) {
    return (
      <div className="space-y-2">
        <button
          type="button"
          onClick={() => setChatOpen(false)}
          className="text-[10px] font-semibold text-teacher flex items-center gap-1 cursor-pointer"
        >
          <ArrowLeft className="w-3 h-3" /> Back to Messages
        </button>
        <div className="p-2.5 rounded-xl bg-white border border-slate-100 space-y-2 min-h-[200px]">
          {messages.map((msg, i) => (
            <div
              key={`${msg.time}-${i}`}
              className={`p-2 rounded-lg text-[10px] max-w-[85%] ${
                msg.from === "me"
                  ? "ml-auto bg-teacher text-white"
                  : "bg-slate-100 text-slate-800"
              }`}
            >
              <p>{msg.text}</p>
              <p className="text-[8px] opacity-75 mt-0.5 text-right">{msg.time}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-1.5">
          <input
            type="text"
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Type reply..."
            className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-[10px] outline-none"
          />
          <button
            type="button"
            onClick={sendMessage}
            className="px-3 py-1.5 rounded-lg bg-teacher text-white text-[10px] font-semibold cursor-pointer"
          >
            Send
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2">
        <div className="flex-1 flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-lg text-[10px] text-slate-400">
          <Search className="w-3.5 h-3.5" />
          <span>Search messages or faculty...</span>
        </div>
        <span className="w-7 h-7 rounded-lg bg-teacher text-white flex items-center justify-center">
          <Plus className="w-4 h-4" />
        </span>
      </div>
      <div className="flex gap-1 bg-slate-100 p-1 rounded-lg text-[9px] font-medium">
        <span className="px-2 py-0.5 rounded bg-white text-slate-900">All (1)</span>
        <span className="px-2 py-0.5 text-slate-500">Department</span>
        <span className="px-2 py-0.5 text-slate-500">Mentors</span>
        <span className="px-2 py-0.5 text-slate-500">Unread (1)</span>
      </div>
      <button
        type="button"
        onClick={() => setChatOpen(true)}
        className="w-full p-2.5 rounded-xl bg-guardian-sky flex items-center gap-2.5 text-left cursor-pointer"
      >
        <span className="w-8 h-8 rounded-full bg-amber-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
          RI
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between">
            <p className="text-[11px] font-bold text-slate-900">Rafiqul Islam</p>
            <span className="text-[9px] text-blue-600">3:51 PM</span>
          </div>
          <p className="text-[10px] text-slate-600 truncate">1 unread message(s)</p>
        </div>
      </button>
    </div>
  );
};
