"use client";

import { useState } from "react";

type Props = {
  appLanguage: "ko" | "en";
  onHome: () => void;
  onExit: () => void;
};

export default function EscapeRoomView({
  appLanguage,
  onHome,
  onExit,
}: Props) {
  const ko = appLanguage === "ko";

  const [mic, setMic] = useState(false);
  const [menu, setMenu] = useState(false);
  const [chatOpen, setChatOpen] = useState(true);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);



  function sendMessage() {
    const value = message.trim();

    if (!value) return;

    setMessages((previous) => [
      ...previous.slice(-19),
      value,
    ]);

    setMessage("");
  }


  const iconButton =
    "flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#202020] shadow-md transition hover:bg-white";

  return (
    <main className="fixed inset-0 flex items-center justify-center overflow-hidden bg-[#201825] font-pretendard">

      <div
        className="relative shrink-0 overflow-hidden"
        style={{
          width: "min(100vw, 177.7778dvh)",
          aspectRatio: "16 / 9",
        }}
      >

        {/* UNITY GAME */}

        <iframe
          
          src="/PlaBla_WebBuild_V3/index.html?v=screen3"
          title="PlaBla Escape Room"
          
          className="absolute inset-0 h-full w-full border-0 outline-none"
          allowFullScreen
        />

        {/* TOP LEFT BUTTONS */}

        <div className="absolute left-3 top-3 z-20 flex gap-2">

          <button
            type="button"
            aria-label={ko ? "홈으로 돌아가기" : "Home"}
            onClick={() => {
              if (
                window.confirm(
                  ko
                    ? "게임에서 나가시겠어요?"
                    : "Leave the game?"
                )
              ) {
                onHome();
              }
            }}
            className={iconButton}
          >
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M4.5 10.5L12 4L19.5 10.5V20H4.5Z"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M9 20V14H15V20"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            aria-label={ko ? "메뉴" : "Menu"}
            onClick={() => setMenu(!menu)}
            className={iconButton}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M5 6H19M5 12H19M5 18H19"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <button
            type="button"
            aria-label={ko ? "채팅 열기" : "Chat"}
            onClick={() => setChatOpen(!chatOpen)}
            className={iconButton}
          >
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M4 5H20V17H10L4 21Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M8 10H16M8 13H13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* ROOM TITLE */}

        <div className="pointer-events-none absolute right-4 top-4 rounded-full bg-black/35 px-4 py-2 text-xs font-semibold text-white">
          {ko ? "방탈출" : "Escape Room"}
        </div>

        {/* CHAT PANEL */}

        {chatOpen && (
          <div className="absolute left-3 top-[64px] z-10 w-[210px] max-w-[42%] rounded-[18px] bg-black/40 p-3 text-white backdrop-blur-sm">

            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold">
                {ko ? "채팅" : "Chat"}
              </span>

              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="text-lg leading-none text-white/70"
              >
                ×
              </button>
            </div>

            <div className="mt-2 max-h-[90px] min-h-[28px] space-y-1 overflow-y-auto text-xs">

              {messages.length === 0 && (
                <p className="text-white/55">
                  {ko
                    ? "대화를 시작해보세요."
                    : "Start a conversation."}
                </p>
              )}

              {messages.map((item, index) => (
                <p
                  key={index}
                  className="break-words"
                >
                  <span className="mr-1 font-bold text-[#BFFF00]">
                    {ko ? "나" : "Me"}:
                  </span>
                  {item}
                </p>
              ))}
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
              className="mt-3 flex gap-1"
            >
              <input
                type="text"
                value={message}
                maxLength={150}
                onChange={(event) =>
                  setMessage(event.target.value)
                }
                placeholder={
                  ko ? "메시지 입력..." : "Message..."
                }
                className="min-w-0 flex-1 rounded-full bg-white/20 px-3 py-2 text-xs text-white outline-none placeholder:text-white/55"
              />

              <button
                type="submit"
                disabled={!message.trim()}
                aria-label={ko ? "전송" : "Send"}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#BFFF00] text-[#202020] disabled:opacity-40"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M3 4L21 12L3 20L7 12Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7 12H21"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </button>
            </form>
          </div>
        )}

        {/* MICROPHONE BUTTON */}

        <div className="absolute bottom-4 right-4 z-20 flex flex-col items-center gap-1">

          <button
            type="button"
            onClick={() => setMic(!mic)}
            aria-label={
              ko
                ? "마이크 상태 전환 (데모)"
                : "Toggle microphone (demo)"
            }
            aria-pressed={mic}
            className={`flex h-[clamp(40px,7vw,72px)] w-[clamp(40px,7vw,72px)] items-center justify-center rounded-full shadow-lg transition ${
              mic
                ? "bg-[#BFFF00] text-[#202020]"
                : "bg-white/85 text-[#202020]"
            }`}
          >
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
            >
              <rect
                x="9"
                y="2"
                width="6"
                height="13"
                rx="3"
                fill="currentColor"
              />

              <path
                d="M5 10V12C5 16 8 19 12 19C16 19 19 16 19 12V10M12 19V22M8 22H16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {!mic && (
                <path
                  d="M3 3L21 21"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>

          <span className="absolute -top-6 whitespace-nowrap rounded-full bg-black/35 px-2 py-1 text-[10px] text-white">
            {mic ? "MIC ON" : "MIC OFF"} · DEMO
          </span>
        </div>

        {/* MENU */}

        {menu && (
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/45 backdrop-blur-sm">

            <div className="w-[270px] max-w-[90%] rounded-[28px] bg-[#F8F8F8] p-5 text-[#202020] shadow-xl">

              <h2 className="text-xl font-bold">
                {ko ? "게임 메뉴" : "Game menu"}
              </h2>

              <button
                type="button"
                onClick={() => setMenu(false)}
                className="mt-5 h-11 w-full rounded-full bg-[#BFFF00] font-semibold"
              >
                {ko ? "계속하기" : "Resume"}
              </button>

              <button
                type="button"
                onClick={onExit}
                className="mt-2 h-11 w-full rounded-full bg-white font-semibold"
              >
                {ko ? "플레이 목록으로" : "Back to Play"}
              </button>

              <button
                type="button"
                onClick={onHome}
                className="mt-2 h-11 w-full rounded-full bg-[#E8E8E8] font-semibold"
              >
                {ko ? "홈으로 돌아가기" : "Back to Home"}
              </button>
            </div>
          </div>
        )}
      </div>

      <p className="pointer-events-none absolute bottom-10 px-4 text-center text-sm text-white/70 landscape:hidden">
        {ko
          ? "기기를 가로로 돌려 플레이해 주세요."
          : "Rotate your device to play."}
      </p>
    </main>
  );
}
