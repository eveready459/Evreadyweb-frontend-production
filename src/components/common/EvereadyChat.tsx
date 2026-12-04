"use client";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type EvereadyChatProps = {
  open: boolean;
  onClose: () => void;
};

type Message = {
  sender: "bot" | "user";
  text?: string;
  buttons?: {
    text: string;
    link: string;
  }[];
};

export default function EvereadyChat({ open, onClose }: EvereadyChatProps) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    { sender: "bot", text: "Good day! What can I do for you today?" },
  ]);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  // 🔹 Extract buttons from Dialogflow payload
  const extractButtons = (payloads: any[]): { text: string; link: string }[] => {
    const buttons: { text: string; link: string }[] = [];

    payloads?.forEach((payload: any) => {
      payload?.fields?.richContent?.listValue?.values?.forEach((group: any) => {
        group?.listValue?.values?.forEach((item: any) => {
          const fields = item?.structValue?.fields;

          if (fields?.type?.stringValue === "button") {
            buttons.push({
              text: fields?.text?.stringValue,
              link: fields?.link?.stringValue,
            });
          }
        });
      });
    });

    return buttons;
  };

  // 🔹 CALL DIALOGFLOW API
  const send = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input;

    setMessages((p) => [...p, { sender: "user", text: userMessage }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/dialogflow", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      const data = await res.json();

      const fulfillmentText =
        data?.data?.fulfillmentText ||
        "Sorry, I couldn't understand that.";

      const buttons = extractButtons(data?.data?.customPayloads || []);

      setMessages((p) => [
        ...p,
        {
          sender: "bot",
          text: fulfillmentText,
          buttons,
        },
      ]);
    } catch (err) {
      console.error("Chat error:", err);

      setMessages((p) => [
        ...p,
        { sender: "bot", text: "Server error. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 bottom-[85px] max-md:bottom-0 z-[9998] flex items-end justify-end p-4 max-md:p-0">
          <motion.div
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bottom-[-85px] max-md:bottom-0 bg-black/30"
          />

          <motion.div
            initial={{ y: 80, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 80, opacity: 0, scale: 0.9 }}
            className="relative w-[360px] h-[520px] bg-[#e9e9e9] rounded-md shadow-xl flex flex-col overflow-hidden max-md:w-full max-md:h-[85vh]"
          >
            {/* Header */}
            <div className="bg-[#dcdcdc] px-4 py-3 text-red-600 font-semibold flex items-center justify-between">
              BOT
              <button onClick={onClose} className="cursor-pointer">
                <Image src="/images/minimizeIcon.png" alt="minimize" width={25} height={25} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3">
              {messages.map((m, i) => (
                <motion.div
                  key={`${m.sender}-${i}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[75%] px-4 py-3 rounded-xl text-sm ${m.sender === "bot"
                    ? "bg-red-600 text-white rounded-bl-none"
                    : "bg-white ml-auto border"
                    }`}
                >
                  {m.text}

                  {/* 🔹 Render buttons */}
                  {m.buttons && m.buttons.length > 0 && (
                    <div className="flex flex-col gap-2 mt-3">
                      {m.buttons.map((btn, idx) => (
                        <a
                          key={idx}
                          href={btn.link}
                          target="_blank"
                          className="bg-white text-red-600 px-3 py-2 rounded-md text-xs font-medium"
                        >
                          {btn.text}
                        </a>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}

              {loading && (
                <div className="text-sm text-gray-500">Bot is typing...</div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="bg-[#dcdcdc] p-3 flex items-center gap-2">
              <input
                className="flex-1 bg-transparent outline-none text-sm"
                placeholder="Ask something..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
              />
              <button onClick={send} disabled={loading}>
                <Image src="/images/send-btn-new.png" alt="send" width={25} height={25} />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
