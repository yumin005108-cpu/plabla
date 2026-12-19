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
}: Props) {
  const ko = appLanguage === "ko";

  const [mic, setMic] = useState(false);
  const [menu, setMenu] = useState(false);
  const [chatOpen, setChatOpen] = useState(true);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);

  const speakerName = "Milo";

  const waveHeights = [
    7, 16, 11, 22, 13, 5, 19, 28,
    16, 9, 25, 17, 7, 21, 12, 5,
  ];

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
    "flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-[#F8F8F8] text-[#482F2F] shadow-[0_4px_0_#D8D8D8,0_7px_12px_rgba(0,0,0,0.16)] transition-all duration-150 hover:bg-white active:translate-y-[2px] active:shadow-sm";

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
          src="/PlaBla_WebBuild_V5/index.html?v=npc1"
          title="PlaBla Escape Room"
          className="absolute inset-0 h-full w-full border-0 outline-none"
          allowFullScreen
        />

        {/* TOP LEFT BUTTONS */}
        <div className="absolute left-[4%] top-[4%] z-20 flex gap-2">
          {/* MENU BUTTON */}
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
              aria-hidden="true"
            >
              <path
                d="M6 7H18M6 12H18M6 17H18"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
          </button>

          {/* CHAT BUTTON */}
          <button
            type="button"
            aria-label={ko ? "채팅 열기" : "Chat"}
            aria-expanded={chatOpen}
            onClick={() => setChatOpen(!chatOpen)}
            className={iconButton}
          >
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6.5 4.5H17.5C19 4.5 20 5.5 20 7V14.5C20 16 19 17 17.5 17H10L6 20V17H6.5C5 17 4 16 4 14.5V7C4 5.5 5 4.5 6.5 4.5Z"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="M8 9.5H16M8 13H13"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* ACTIVE SPEAKER */}
        <div
          className="pointer-events-none absolute right-[4%] top-[4%] z-20 flex items-center gap-3 rounded-[22px] border border-white/15 bg-black/45 px-3 py-2.5 text-white shadow-lg backdrop-blur-md"
          aria-label={
            ko
              ? `${speakerName} 말하는 중 (가상 사용자)`
              : `${speakerName} speaking (simulated user)`
          }
        >
          {/* SPEAKER PROFILE */}
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#9CDAD3] ring-2 ring-[#BFFF00]">
            <span className="font-fredoka text-[18px] font-semibold tracking-[-0.08em] text-[#482F2F]">
              PB
            </span>

            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#393333] bg-[#BFFF00]" />
          </div>

          {/* SPEAKER NAME */}
          <div className="flex flex-col">
            <span className="font-fredoka text-[15px] font-medium leading-tight">
              {speakerName}
            </span>

            <span className="mt-0.5 whitespace-nowrap text-[10px] font-semibold text-[#BFFF00]">
              {ko ? "말하는 중" : "Speaking"}
            </span>
          </div>

          {/* ANIMATED VOICE WAVE */}
          <div
            aria-hidden="true"
            className="flex h-8 items-center justify-center gap-[3px]"
          >
            {waveHeights.map((height, index) => (
              <span
                key={index}
                className="plabla-voice-wave block w-[2.5px] shrink-0 rounded-full bg-[#BFFF00]"
                style={{
                  height: `${height}px`,
                  animationDuration: `${0.45 + (index % 5) * 0.12}s`,
                  animationDelay: `${index * -0.085}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* VOICE WAVE ANIMATION */}
        <style>{`
          @keyframes plablaSpeaking {
            0%, 100% {
              transform: scaleY(0.25);
              opacity: 0.55;
            }
            35% {
              transform: scaleY(1);
              opacity: 1;
            }
            65% {
              transform: scaleY(0.48);
              opacity: 0.8;
            }
          }

          .plabla-voice-wave {
            transform-origin: center;
            animation-name: plablaSpeaking;
            animation-timing-function: ease-in-out;
            animation-iteration-count: infinite;
          }

          @media (prefers-reduced-motion: reduce) {
            .plabla-voice-wave {
              animation: none;
            }
          }
        `}</style>

        {/* CHAT PANEL: 메시지 버튼 오른쪽 */}
        {chatOpen && (
          <div className="absolute left-[calc(4%+112px)] top-[4%] z-10 w-[170px] max-w-[30%] rounded-[18px] bg-black/40 p-2 text-white backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold">
                {ko ? "채팅" : "Chat"}
              </span>

              <button
                type="button"
                aria-label={ko ? "채팅 닫기" : "Close chat"}
                onClick={() => setChatOpen(false)}
                className="text-lg leading-none text-white/70"
              >
                ×
              </button>
            </div>

            <div className="mt-1 max-h-[60px] min-h-[20px] space-y-1 overflow-y-auto text-xs">
              {messages.length === 0 && (
                <p className="text-white/55">
                  {ko
                    ? "대화를 시작해보세요."
                    : "Start a conversation."}
                </p>
              )}

              {messages.map((item, index) => (
                <p key={index} className="break-words">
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
              className="mt-2 flex gap-1"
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
                className="min-w-0 flex-1 rounded-full bg-white/20 px-2 py-1 text-xs text-white outline-none placeholder:text-white/55"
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
                  aria-hidden="true"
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
        <div className="absolute bottom-[8%] right-[7%] z-20 flex flex-col items-center gap-1">
          <button
            type="button"
            onClick={() => setMic(!mic)}
            aria-label={
              ko
                ? "마이크 상태 전환"
                : "Toggle microphone"
            }
            aria-pressed={mic}
            className={`flex h-[clamp(52px,9vw,94px)] w-[clamp(52px,9vw,94px)] items-center justify-center rounded-full shadow-lg transition ${
              mic
                ? "bg-[#BFFF00] text-[#202020]"
                : "bg-white/85 text-[#202020]"
            }`}
          >
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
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
        </div>

        {/* GAME MENU */}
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
                {ko
                  ? "계속 플레이하기"
                  : "Continue Playing"}
              </button>

              <button
                type="button"
                onClick={onHome}
                className="mt-2 h-11 w-full rounded-full bg-[#E8E8E8] font-semibold"
              >
                {ko
                  ? "홈으로 돌아가기"
                  : "Back to Home"}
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