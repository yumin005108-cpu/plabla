"use client";

import Image from "next/image";
import EscapeRoomView from "./components/EscapeRoomView";
import {
  ReactNode,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  useAnimations,
  useGLTF,
} from "@react-three/drei";

import * as SkeletonUtils from "three/examples/jsm/utils/SkeletonUtils.js";

/* =========================================================
   TYPES
========================================================= */

type Step =
  | "start"
  | "language"
  | "info"
  | "character"
  | "home"
  | "space"
  | "landscape"
  | "profile"
  | "settings";

type AppTab =
  | "home"
  | "space"
  | "profile"
  | "settings";

type AppLanguage = "en" | "ko";

type Language =
  | "Korean"
  | "English"
  | "Japanese"
  | "Chinese"
  | "Spanish"
  | "French";

type Level =
  | "Beginner"
  | "Intermediate"
  | "Advanced";

type Goal =
  | "Conversation"
  | "Travel"
  | "Study"
  | "Culture";

type Space =
  | "Mafia"
  | "Escape Room"
  | "Describe & Guess"
  | "Shadowing"
  | "Balance Game"
  | "Free Talk";

type CharacterTab =
  | "color"
  | "eyes"
  | "pose";

type EyeTarget =
  | "left"
  | "right";

type CharacterPose =
  | "stand"
  | "hi"
  | "v";

type CharacterReturnStep =
  | "info"
  | "home"
  | "profile"
  | "settings";

/* =========================================================
   TEXT
========================================================= */

const translations = {
  en: {
    chooseLanguage:
      "Choose the language\nyou want to learn.",
    chooseLanguageSub:
      "Select one language to continue.",

    tellUs:
      "Tell us about\nyour learning.",
    tellUsSub:
      "This helps us find the right experience for you.",

    yourLevel: "Your level",
    learningGoal: "Learning goal",

    makeItYours: "Make it yours.",
    createCharacter:
      "Create your PlaBla character.",
    dragRotate:
      "Drag left or right to rotate",

    color: "Color",
    eyes: "Eyes",
    pose: "Pose",

    bodyColor: "Body color",

    leftEye: "Left eye",
    rightEye: "Right eye",
    suggestions: "Suggestions",

    choosePose: "Choose your pose",
    choosePoseSub:
      "Your character will keep this pose on Home and Profile.",

    stand: "Stand",
    hi: "Hi",
    v: "V",

    next: "Next",
    continue: "Continue",
    save: "Save",
    cancel: "Cancel",

    greeting: "Hi",
    readyToTalk: "Ready to talk?",
    learning: "Learning",

    jumpIntoSpace:
      "Jump into a space",
    seeAll: "See all",

    spacesTitle:
      "What would you\nlike to do?",
    spacesSub:
      "Choose a space and start talking.",

    entering: "You're entering",

    yourProfile:
      "Your profile.",
    profileSub:
      "Your PlaBla identity and learning setup.",

    language: "Language",
    level: "Level",

    editCharacter:
      "Edit character",

    settings: "Settings.",
    settingsSub:
      "Adjust your PlaBla experience.",

    general: "General",
    appLanguage:
      "App language",

    account: "Account",
    displayName:
      "Display name",
    editName:
      "Edit name",
    edit: "Edit",

    learningSettings:
      "Learning",
    learningLanguage:
      "Learning language",

    notificationsTitle:
      "Notifications",

    notifications:
      "Notifications",
    notificationsDesc:
      "Space invites and activity alerts",

    sound: "Sound",
    soundDesc:
      "Interface and game sounds",

    vibration: "Vibration",
    vibrationDesc:
      "Haptic feedback on supported devices",

    setupAgain:
      "Set up my preferences again",

    resetAppData:
      "Reset app data",
    resetAppDataDesc:
      "Erase PlaBla settings on this device",

    eyeHelp:
      "Left and right are based on what you see on the screen.",
  },

  ko: {
    chooseLanguage:
      "배우고 싶은\n언어를 선택해주세요.",
    chooseLanguageSub:
      "학습할 언어 하나를 선택해주세요.",

    tellUs:
      "학습 정보를\n알려주세요.",
    tellUsSub:
      "나에게 맞는 대화 경험을 추천하는 데 활용돼요.",

    yourLevel: "나의 레벨",
    learningGoal: "학습 목표",

    makeItYours:
      "나만의 캐릭터.",
    createCharacter:
      "PlaBla 캐릭터를 만들어보세요.",
    dragRotate:
      "좌우로 드래그하여 회전",

    color: "컬러",
    eyes: "눈",
    pose: "포즈",

    bodyColor:
      "바디 컬러",

    leftEye:
      "왼쪽 눈",
    rightEye:
      "오른쪽 눈",
    suggestions: "추천",

    choosePose:
      "포즈 선택",
    choosePoseSub:
      "선택한 포즈는 홈과 프로필에서도 그대로 보여요.",

    stand: "기본",
    hi: "인사",
    v: "브이",

    next: "다음",
    continue: "계속하기",
    save: "저장",
    cancel: "취소",

    greeting: "안녕하세요",
    readyToTalk:
      "대화를 시작해볼까요?",
    learning: "학습 중",

    jumpIntoSpace:
      "바로 참여하기",
    seeAll:
      "전체 보기",

    spacesTitle:
      "어떤 대화를\n시작해볼까요?",
    spacesSub:
      "공간을 선택하고 바로 대화를 시작해보세요.",

    entering: "입장 중",

    yourProfile:
      "나의 프로필.",
    profileSub:
      "PlaBla 캐릭터와 학습 설정을 확인해보세요.",

    language:
      "학습 언어",
    level: "레벨",

    editCharacter:
      "캐릭터 수정",

    settings: "설정",
    settingsSub:
      "PlaBla 환경을 원하는 대로 설정해보세요.",

    general: "일반",
    appLanguage:
      "앱 언어",

    account: "계정",
    displayName:
      "프로필 이름",
    editName:
      "이름 수정",
    edit: "수정",

    learningSettings:
      "학습 설정",
    learningLanguage:
      "학습 언어",

    notificationsTitle:
      "알림 설정",

    notifications: "알림",
    notificationsDesc:
      "공간 초대 및 활동 알림",

    sound: "사운드",
    soundDesc:
      "인터페이스 및 게임 소리",

    vibration: "진동",
    vibrationDesc:
      "지원되는 기기에서 햅틱 피드백 사용",

    setupAgain:
      "처음부터 다시 설정하기",

    resetAppData:
      "앱 데이터 초기화",
    resetAppDataDesc:
      "이 기기에 저장된 PlaBla 설정 삭제",

    eyeHelp:
      "왼쪽과 오른쪽은 화면에서 보이는 방향을 기준으로 해요.",
  },
};

/* =========================================================
   BASIC DATA
========================================================= */

const languages = [
  {
    name: "Korean" as Language,
    symbol: "한",
    ko: "한국어",
  },
  {
    name: "English" as Language,
    symbol: "A",
    ko: "영어",
  },
  {
    name: "Japanese" as Language,
    symbol: "あ",
    ko: "일본어",
  },
  {
    name: "Chinese" as Language,
    symbol: "中",
    ko: "중국어",
  },
  {
    name: "Spanish" as Language,
    symbol: "Ñ",
    ko: "스페인어",
  },
  {
    name: "French" as Language,
    symbol: "É",
    ko: "프랑스어",
  },
];

const levels = [
  {
    value: "Beginner" as Level,
    ko: "초급",
  },
  {
    value: "Intermediate" as Level,
    ko: "중급",
  },
  {
    value: "Advanced" as Level,
    ko: "고급",
  },
];

const goals = [
  {
    value: "Conversation" as Goal,
    ko: "회화",
  },
  {
    value: "Travel" as Goal,
    ko: "여행",
  },
  {
    value: "Study" as Goal,
    ko: "학습",
  },
  {
    value: "Culture" as Goal,
    ko: "문화",
  },
];

const bodyColors = [
  "#C7F238",
  "#74DDD1",
  "#78C0F0",
  "#EE98CF",
  "#F7E66A",
  "#B8A4F4",
  "#FFB58E",
];

const eyeSuggestions = [
  "P",
  "B",
  "の",
  "中",
  "あ",
  "ㅎ",
  "Ω",
  "丸",
];

/* =========================================================
   GLB POSES

   실제 파일 위치:

   public/character/
   ├─ mbd_character_stand.glb
   ├─ mbd_character_hi.glb
   └─ mbd_character_V.glb
========================================================= */

const poseData: Record<
  CharacterPose,
  {
    glb: string;

    bodyCenterX: number;
    bodyCenterY: number;
    bodyCenterZ: number;

    faceCenterX: number;
    faceCenterY: number;

    eyeZ: number;
  }
> = {
  stand: {
    glb:
      "/character/mbd_character_stand.glb?v=20261203-glb7",

    bodyCenterX: -27.55834198,
    bodyCenterY: 1.06833012,
    bodyCenterZ: -22.81102467,

    faceCenterX: -27.6644001,
    faceCenterY: 1.3626911,

    eyeZ: -23.401,
  },

  hi: {
    glb:
      "/character/mbd_character_hi.glb?v=20261203-glb7",

    bodyCenterX: -29.79367638,
    bodyCenterY: 1.06833012,
    bodyCenterZ: -22.81102467,

    faceCenterX: -29.8997345,
    faceCenterY: 1.3626911,

    eyeZ: -23.401,
  },

  v: {
    glb:
      "/character/mbd_character_V.glb?v=20261203-glb7",

    bodyCenterX: -32.17892933,
    bodyCenterY: 1.06833012,
    bodyCenterZ: -22.81102467,

    faceCenterX: -32.28498936,
    faceCenterY: 1.3626911,

    eyeZ: -23.401,
  },
};

useGLTF.preload(
  poseData.stand.glb
);

useGLTF.preload(
  poseData.hi.glb
);

useGLTF.preload(
  poseData.v.glb
);

/* =========================================================
   SPACES
========================================================= */

const spaces = [
  {
    name: "Mafia" as Space,
    ko: "마피아",
    image: "/mafia.png",
    people: "6 / 8",
    description:
      "Discuss, suspect, and defend.",
    koDescription:
      "의심하고 토론하며 서로를 설득해보세요.",
  },

  {
    name:
      "Escape Room" as Space,
    ko: "방탈출",
    image:
      "/escape-room.png",
    people: "4 / 6",
    description:
      "Find clues and solve together.",
    koDescription:
      "단서를 찾고 함께 문제를 해결해보세요.",
  },

  {
    name:
      "Describe & Guess" as Space,
    ko: "설명하고 맞히기",
    image:
      "/describe-guess.png",
    people: "5 / 8",
    description:
      "Describe it and let others guess.",
    koDescription:
      "설명을 듣고 정답을 맞혀보세요.",
  },

  {
    name:
      "Shadowing" as Space,
    ko: "쉐도잉",
    image:
      "/shadowing.png",
    people: "4 / 6",
    description:
      "Listen, repeat, and practice together.",
    koDescription:
      "듣고 따라 말하며 함께 연습해보세요.",
  },

  {
    name:
      "Balance Game" as Space,
    ko: "밸런스 게임",
    image:
      "/balance-game.png",
    people: "6 / 10",
    description:
      "Choose a side and explain why.",
    koDescription:
      "하나를 고르고 그 이유를 이야기해보세요.",
  },

  {
    name:
      "Free Talk" as Space,
    ko: "자유 대화",
    image:
      "/free-talk.png",
    people: "7 / 10",
    description:
      "Relax and talk freely.",
    koDescription:
      "부담 없이 자유롭게 이야기해보세요.",
  },
];

/* =========================================================
   COMMON UI
========================================================= */

function MobileFrame({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#F2F2F2]">
      <main className="relative flex h-dvh w-full max-w-[430px] flex-col overflow-hidden bg-[#F8F8F8]">
        {children}
      </main>
    </div>
  );
}

function Headline({
  children,
  appLanguage,
  className = "",
  light = false,
}: {
  children: ReactNode;
  appLanguage: AppLanguage;
  className?: string;
  light?: boolean;
}) {
  if (
    appLanguage === "ko"
  ) {
    return (
      <h1
        className={`text-[35px] leading-[1.28] tracking-[-0.025em] ${
          light
            ? "text-white"
            : "text-[#202020]"
        } ${className}`}
        style={{
          fontFamily:
            '"SOYOMaple", sans-serif',
          fontWeight: 700,
        }}
      >
        {children}
      </h1>
    );
  }

  return (
    <h1
      className={`font-fredoka text-[35px] font-medium leading-[1.1] ${
        light
          ? "text-white"
          : "text-[#202020]"
      } ${className}`}
    >
      {children}
    </h1>
  );
}

function BackButton({
  onClick,
}: {
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mb-6 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
    >
      <span className="text-[27px] leading-none">
        ‹
      </span>
    </button>
  );
}

function BottomButton({
  children,
  disabled,
  onClick,
}: {
  children: ReactNode;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`font-pretendard h-14 w-full rounded-full text-[17px] font-semibold ${
        disabled
          ? "bg-[#E5E5E5] text-[#999999]"
          : "bg-[#BFFF00] text-[#202020]"
      }`}
    >
      {children}
    </button>
  );
}

function Toggle({
  value,
  onChange,
}: {
  value: boolean;
  onChange: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={`relative h-7 w-12 shrink-0 rounded-full ${
        value
          ? "bg-[#BFFF00]"
          : "bg-[#D7D7D7]"
      }`}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
          value
            ? "left-6"
            : "left-1"
        }`}
      />
    </button>
  );
}

/* =========================================================
   BOTTOM NAV
========================================================= */

function BottomNav({
  current,
  appLanguage,
  onChange,
}: {
  current: AppTab;
  appLanguage: AppLanguage;
  onChange: (tab: AppTab) => void;
}) {
  const tabs = [
    {
      key: "home" as const,
      en: "Home",
      ko: "홈",
    },
    {
      key: "space" as const,
      en: "Play",
      ko: "플레이",
    },
    {
      key: "profile" as const,
      en: "Profile",
      ko: "프로필",
    },
    {
      key: "settings" as const,
      en: "Settings",
      ko: "설정",
    },
  ];

  function NavIcon({
    type,
    active,
  }: {
    type: AppTab;
    active: boolean;
  }) {
    const color = active ? "#202020" : "#BDBDBD";

    if (type === "home") {
      return (
        <svg
          width="27"
          height="27"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M4.5 10.5L12 4L19.5 10.5V19C19.5 19.8 18.8 20.5 18 20.5H6C5.2 20.5 4.5 19.8 4.5 19V10.5Z"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M9 20.5V14H15V20.5"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    }

    if (type === "space") {
      return (
        <svg
          width="27"
          height="27"
          viewBox="0 0 24 24"
          fill="none"
        >
          {[5.5, 12, 18.5].map((x) =>
            [5.5, 12, 18.5].map((y) => (
              <rect
                key={`${x}-${y}`}
                x={x - 2}
                y={y - 2}
                width="4"
                height="4"
                rx="1.4"
                fill={color}
              />
            ))
          )}
        </svg>
      );
    }

    if (type === "profile") {
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle
            cx="12"
            cy="12"
            r="8.5"
            stroke={color}
            strokeWidth="2.2"
          />

          <circle
            cx="12"
            cy="9"
            r="2.4"
            stroke={color}
            strokeWidth="2"
          />

          <path
            d="M7.5 17.2C8.4 14.8 10 13.7 12 13.7C14 13.7 15.6 14.8 16.5 17.2"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    }

    return (
      <svg
        width="29"
        height="29"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="
            M10.2 2.5
            C10.4 1.8 11 1.4 11.7 1.4
            H12.3
            C13 1.4 13.6 1.8 13.8 2.5
            L14.3 4
            C14.8 4.2 15.3 4.4 15.8 4.7
            L17.2 4
            C17.9 3.7 18.6 3.9 19.1 4.4
            L19.6 4.9
            C20.1 5.4 20.3 6.1 20 6.8
            L19.3 8.2
            C19.6 8.7 19.8 9.2 20 9.7
            L21.5 10.2
            C22.2 10.4 22.6 11 22.6 11.7
            V12.3
            C22.6 13 22.2 13.6 21.5 13.8
            L20 14.3
            C19.8 14.8 19.6 15.3 19.3 15.8
            L20 17.2
            C20.3 17.9 20.1 18.6 19.6 19.1
            L19.1 19.6
            C18.6 20.1 17.9 20.3 17.2 20
            L15.8 19.3
            C15.3 19.6 14.8 19.8 14.3 20
            L13.8 21.5
            C13.6 22.2 13 22.6 12.3 22.6
            H11.7
            C11 22.6 10.4 22.2 10.2 21.5
            L9.7 20
            C9.2 19.8 8.7 19.6 8.2 19.3
            L6.8 20
            C6.1 20.3 5.4 20.1 4.9 19.6
            L4.4 19.1
            C3.9 18.6 3.7 17.9 4 17.2
            L4.7 15.8
            C4.4 15.3 4.2 14.8 4 14.3
            L2.5 13.8
            C1.8 13.6 1.4 13 1.4 12.3
            V11.7
            C1.4 11 1.8 10.4 2.5 10.2
            L4 9.7
            C4.2 9.2 4.4 8.7 4.7 8.2
            L4 6.8
            C3.7 6.1 3.9 5.4 4.4 4.9
            L4.9 4.4
            C5.4 3.9 6.1 3.7 6.8 4
            L8.2 4.7
            C8.7 4.4 9.2 4.2 9.7 4
            Z
          "
          fill={color}
        />

        <circle
          cx="12"
          cy="12"
          r="4.3"
          fill="white"
        />
      </svg>
    );
  }

  return (
    <div className="border-t border-black/[0.04] bg-white px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-3">
      <div className="grid grid-cols-4">
        {tabs.map((item) => {
          const active = current === item.key;

          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onChange(item.key)}
              className="flex flex-col items-center gap-[5px]"
            >
              <div
                className={`flex h-[46px] w-[64px] items-center justify-center rounded-[23px] transition-all duration-200 ${
                  active
                    ? "bg-[#BFFF00]"
                    : "bg-transparent"
                }`}
              >
                <NavIcon
                  type={item.key}
                  active={active}
                />
              </div>

              <span
                className={`font-pretendard text-[11px] font-semibold ${
                  active
                    ? "text-[#202020]"
                    : "text-[#BDBDBD]"
                }`}
              >
                {appLanguage === "ko"
                  ? item.ko
                  : item.en}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   EYE TEXTURE
========================================================= */

function createEyeTexture(
  text: string
) {
  const canvas =
    document.createElement(
      "canvas"
    );

  canvas.width = 1024;
  canvas.height = 1024;

  const ctx =
    canvas.getContext(
      "2d"
    );

  if (!ctx) {
    return null;
  }

  ctx.clearRect(
    0,
    0,
    1024,
    1024
  );

  ctx.textAlign =
    "center";

  ctx.textBaseline =
    "middle";

  const isLatin =
    /^[A-Za-z0-9]$/.test(
      text
    );

  const isJapanese =
    /[\u3040-\u30ff]/.test(
      text
    );

  const isChinese =
    /[\u3400-\u9fff]/.test(
      text
    );

  const isKorean =
    /[\uac00-\ud7af\u3130-\u318f]/.test(
      text
    );

  let fontSize = 590;

  if (isLatin) {
    fontSize = 610;
  }

  if (isJapanese) {
    fontSize = 580;
  }

  if (isChinese) {
    fontSize = 545;
  }

  if (isKorean) {
    fontSize = 565;
  }

  ctx.font = isLatin
  ? `600 ${fontSize}px "Fredoka", sans-serif`
  : `650 ${fontSize}px "Pretendard Variable", Pretendard, Arial, sans-serif`;

  ctx.fillStyle =
    "#272727";

  ctx.fillText(
    text || " ",
    512,
    530
  );

  const texture =
    new THREE.CanvasTexture(
      canvas
    );

  texture.colorSpace =
    THREE.SRGBColorSpace;

  texture.minFilter =
    THREE.LinearFilter;

  texture.magFilter =
    THREE.LinearFilter;

  texture.needsUpdate =
    true;

  return texture;
}

function Eye3D({
  text,
  position,
}: {
  text: string;
  position: [
    number,
    number,
    number
  ];
}) {
  const texture =
    useMemo(
      () =>
        createEyeTexture(
          text
        ),
      [text]
    );

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  if (!texture) {
    return null;
  }

  return (
    <mesh
      position={position}
      rotation={[
        0,
        Math.PI,
        0,
      ]}
      renderOrder={100}
    >
      <planeGeometry
        args={[
          0.35,
          0.35,
        ]}
      />

      <meshBasicMaterial
        map={texture}
        transparent
        alphaTest={0.001}
        depthTest
        depthWrite={
          false
        }
        polygonOffset
        polygonOffsetFactor={
          -10
        }
        polygonOffsetUnits={
          -10
        }
        side={
          THREE.DoubleSide
        }
      />
    </mesh>
  );
}

/* =========================================================
   GLB POSE MODEL
========================================================= */

const poseAnimationName: Record<
  CharacterPose,
  string
> = {
  stand: "poseStand",
  hi: "poseHi",
  v: "poseV",
};

function GLBCharacterModel({
  pose,
  bodyColor,
  leftEye,
  rightEye,
}: {
  pose: CharacterPose;
  bodyColor: string;
  leftEye: string;
  rightEye: string;
}) {
  const config =
    poseData[pose];

  const {
    scene,
    animations,
  } =
    useGLTF(
      config.glb
    );

  const model =
    useMemo(() => {
      const cloned =
        SkeletonUtils.clone(
          scene
        );

      cloned.traverse(
        (child) => {
          if (
            !(
              child instanceof
              THREE.Mesh
            )
          ) {
            return;
          }

          const applyMaterial =
            (
              material:
                THREE.Material
            ) => {
              const copy =
                material.clone();

              if (
                copy.name ===
                  "bodyColor_Green" &&
                "color" in
                  copy
              ) {
                const colorMaterial =
                  copy as THREE.Material & {
                    color:
                      THREE.Color;
                  };

                colorMaterial.color.set(
                  bodyColor
                );
              }

              copy.needsUpdate =
                true;

              return copy;
            };

          if (
            Array.isArray(
              child.material
            )
          ) {
            child.material =
              child.material.map(
                applyMaterial
              );
          } else {
            child.material =
              applyMaterial(
                child.material
              );
          }

          child.castShadow =
            true;

          child.receiveShadow =
            true;
        }
      );

      cloned.updateMatrixWorld(
        true
      );

      return cloned;
    }, [
      scene,
      bodyColor,
    ]);

  const {
    actions,
    mixer,
  } =
    useAnimations(
      animations,
      model
    );

  const [
    modelLayout,
    setModelLayout,
  ] =
    useState<{
      ready: boolean;

      center: [
        number,
        number,
        number
      ];

      scale: number;

      leftEye: [
        number,
        number,
        number
      ];

      rightEye: [
        number,
        number,
        number
      ];
    }>({
      ready: false,

      center: [
        0,
        0,
        0,
      ],

      scale: 0.64,

      leftEye: [
        0.2,
        0.3,
        -0.5,
      ],

      rightEye: [
        -0.2,
        0.3,
        -0.5,
      ],
    });

  useEffect(() => {
    const clipName =
      poseAnimationName[
        pose
      ];

    const action =
      actions[
        clipName
      ];

    if (!action) {
      return;
    }

    Object.values(
      actions
    ).forEach(
      (
        otherAction
      ) => {
        otherAction?.stop();
      }
    );

    action.reset();

    action.enabled =
      true;

    action.setEffectiveWeight(
      1
    );

    action.setEffectiveTimeScale(
      1
    );

    action.setLoop(
      THREE.LoopOnce,
      1
    );

    action.clampWhenFinished =
      true;

    action.play();

    const duration =
      action.getClip()
        .duration;

    action.time =
      duration;

    mixer.update(0);

    action.paused =
      true;

    model.updateMatrixWorld(
      true
    );

    const wholeBox =
      new THREE.Box3();

    const faceBox =
      new THREE.Box3();

    let hasWholeBox =
      false;

    let hasFaceBox =
      false;

    model.traverse(
      (child) => {
        if (
          !(
            child instanceof
            THREE.Mesh
          )
        ) {
          return;
        }

        child.updateWorldMatrix(
          true,
          false
        );

        const childBox =
          new THREE.Box3();

        if (
          child instanceof
          THREE.SkinnedMesh
        ) {
          child.computeBoundingBox();

          if (
            child.boundingBox
          ) {
            childBox
              .copy(
                child.boundingBox
              )
              .applyMatrix4(
                child.matrixWorld
              );
          }
        } else {
          if (
            !child.geometry
              .boundingBox
          ) {
            child.geometry.computeBoundingBox();
          }

          if (
            child.geometry
              .boundingBox
          ) {
            childBox
              .copy(
                child.geometry
                  .boundingBox
              )
              .applyMatrix4(
                child.matrixWorld
              );
          }
        }

        if (
          childBox.isEmpty()
        ) {
          return;
        }

        wholeBox.union(
          childBox
        );

        hasWholeBox =
          true;

        const childMaterials =
          Array.isArray(
            child.material
          )
            ? child.material
            : [
                child.material,
              ];

        const isFace =
          childMaterials.some(
            (
              material
            ) =>
              material.name ===
              "faceColor_white"
          );

        if (
          isFace
        ) {
          faceBox.union(
            childBox
          );

          hasFaceBox =
            true;
        }
      }
    );

    if (
      !hasWholeBox
    ) {
      return;
    }

    const center =
      wholeBox.getCenter(
        new THREE.Vector3()
      );

    const size =
      wholeBox.getSize(
        new THREE.Vector3()
      );

    const targetHeight =
      1.36;

    const scale =
      size.y > 0
        ? targetHeight /
          size.y
        : 0.64;

    let faceCenter =
      center.clone();

    let faceSize =
      new THREE.Vector3(
        0.8,
        0.8,
        0.2
      );

    let eyeZ =
      wholeBox.min.z -
      0.015;

    if (
      hasFaceBox
    ) {
      faceCenter =
        faceBox.getCenter(
          new THREE.Vector3()
        );

      faceSize =
        faceBox.getSize(
          new THREE.Vector3()
        );

      eyeZ =
        faceBox.min.z -
        0.015;
    }

    const eyeGap =
      Math.max(
        faceSize.x *
          0.18,
        0.16
      );

    const eyeY =
      faceCenter.y +
      faceSize.y *
        0.08;

    setModelLayout({
      ready: true,

      center: [
        center.x,
        center.y,
        center.z,
      ],

      scale,

      leftEye: [
        faceCenter.x +
          eyeGap,
        eyeY,
        eyeZ,
      ],

      rightEye: [
        faceCenter.x -
          eyeGap,
        eyeY,
        eyeZ,
      ],
    });

    return () => {
      action.stop();
    };
  }, [
    actions,
    mixer,
    model,
    pose,
  ]);

  if (
    !modelLayout.ready
  ) {
    return null;
  }

  return (
    <group
      rotation={[
        0,
        Math.PI,
        0,
      ]}
      scale={
        modelLayout.scale
      }
    >
      <group
        position={[
          -modelLayout
            .center[0],
          -modelLayout
            .center[1],
          -modelLayout
            .center[2],
        ]}
      >
        <primitive
          object={
            model
          }
        />

        <Eye3D
          text={
            leftEye
          }
          position={
            modelLayout.leftEye
          }
        />

        <Eye3D
          text={
            rightEye
          }
          position={
            modelLayout.rightEye
          }
        />
      </group>
    </group>
  );
}

/* =========================================================
   CHARACTER VIEW
========================================================= */

function CharacterView({
  bodyColor,
  leftEye,
  rightEye,
  pose,
  rotate = false,
}: {
  bodyColor: string;
  leftEye: string;
  rightEye: string;
  pose:
    CharacterPose;
  rotate?: boolean;
}) {
  return (
    <Canvas
      camera={{
        position: [
          0,
          0.18,
          3.8,
        ],
        fov: 32,
      }}
      gl={{
        antialias:
          true,
      }}
    >
      <ambientLight
        intensity={
          2.45
        }
      />

      <directionalLight
        position={[
          4,
          6,
          6,
        ]}
        intensity={
          2.5
        }
      />

      <directionalLight
        position={[
          -4,
          2,
          3,
        ]}
        intensity={
          1.2
        }
      />

      <Suspense
        fallback={
          null
        }
      >
        <GLBCharacterModel
          key={`${pose}-${bodyColor}-${leftEye}-${rightEye}`}
          pose={pose}
          bodyColor={
            bodyColor
          }
          leftEye={
            leftEye
          }
          rightEye={
            rightEye
          }
        />
      </Suspense>

      {rotate && (
        <OrbitControls
          enablePan={
            false
          }
          enableZoom={
            false
          }

          minPolarAngle={
            Math.PI /
            2
          }

          maxPolarAngle={
            Math.PI /
            2
          }

          minAzimuthAngle={
            -0.55
          }

          maxAzimuthAngle={
            0.55
          }

          target={[
            0,
            0.2,
            0,
          ]}

          enableDamping

          dampingFactor={
            0.08
          }

          rotateSpeed={
            0.35
          }
        />
      )}
    </Canvas>
  );
}

/* =========================================================
   MAIN
========================================================= */


/* =========================================================
   CUSTOM COLOR PICKER
========================================================= */

function hsvToHex(h: number, s: number, v: number) {
  const f = (n: number) => {
    const k = (n + h / 60) % 6;
    const value =
      v - v * s * Math.max(0, Math.min(k, 4 - k, 1));

    return Math.round(value * 255)
      .toString(16)
      .padStart(2, "0");
  };

  return `#${f(5)}${f(3)}${f(1)}`.toUpperCase();
}

function hexToHsv(hex: string) {
  const value = hex.replace("#", "");

  const r = parseInt(value.slice(0, 2), 16) / 255;
  const g = parseInt(value.slice(2, 4), 16) / 255;
  const b = parseInt(value.slice(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  let h = 0;

  if (delta !== 0) {
    if (max === r) {
      h = ((g - b) / delta) % 6;
    } else if (max === g) {
      h = (b - r) / delta + 2;
    } else {
      h = (r - g) / delta + 4;
    }

    h *= 60;
  }

  if (h < 0) h += 360;

  return {
    h,
    s: max === 0 ? 0 : delta / max,
    v: max,
  };
}

function CustomColorPicker({
  bodyColor,
  leftEye,
  rightEye,
  pose,
  appLanguage,
  onSelect,
  onClose,
}: {
  bodyColor: string;
  leftEye: string;
  rightEye: string;
  pose: CharacterPose;
  appLanguage: AppLanguage;
  onSelect: (color: string) => void;
  onClose: () => void;
}) {
  const initial = hexToHsv(bodyColor);

  const [hue, setHue] = useState(initial.h);
  const [saturation, setSaturation] = useState(initial.s);
  const [brightness, setBrightness] = useState(initial.v);

  const selectedColor = hsvToHex(
    hue,
    saturation,
    brightness
  );

  const ko = appLanguage === "ko";

  function updatePalette(
    event: React.PointerEvent<HTMLDivElement>
  ) {
    const rect =
      event.currentTarget.getBoundingClientRect();

    const x = Math.max(
      0,
      Math.min(
        1,
        (event.clientX - rect.left) / rect.width
      )
    );

    const y = Math.max(
      0,
      Math.min(
        1,
        (event.clientY - rect.top) / rect.height
      )
    );

    setSaturation(x);
    setBrightness(1 - y);
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/30 p-3"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={
          ko ? "사용자 지정 컬러" : "Custom color"
        }
        className="max-h-[94dvh] w-full max-w-[390px] overflow-y-auto rounded-[30px] bg-white p-5 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* HEADER */}

        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-pretendard text-[19px] font-bold text-[#202020]">
              {ko
                ? "사용자 지정 컬러"
                : "Custom color"}
            </h2>

            <p className="mt-1.5 font-pretendard text-[11px] text-[#202020]/40">
              {ko
                ? "캐릭터에 적용된 모습을 먼저 확인해보세요."
                : "Preview your character before selecting."}
            </p>
          </div>

          <div
            className="h-11 w-11 shrink-0 rounded-full"
            style={{
              backgroundColor: selectedColor,
            }}
          />
        </div>

        {/* CHARACTER PREVIEW */}

        <div className="mt-4 h-[160px] overflow-hidden rounded-[22px] bg-[#F6F6F6]">
          <CharacterView
            bodyColor={selectedColor}
            leftEye={leftEye}
            rightEye={rightEye}
            pose={pose}
          />
        </div>

        {/* SATURATION / BRIGHTNESS */}

        <div
          className="relative mt-4 h-[170px] w-full cursor-crosshair overflow-hidden rounded-[20px]"
          style={{
            backgroundColor: `hsl(${hue}, 100%, 50%)`,
            backgroundImage:
              "linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent)",
            touchAction: "none",
          }}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(
              event.pointerId
            );
            updatePalette(event);
          }}
          onPointerMove={(event) => {
            if (
              event.currentTarget.hasPointerCapture(
                event.pointerId
              )
            ) {
              updatePalette(event);
            }
          }}
          onPointerUp={(event) => {
            if (
              event.currentTarget.hasPointerCapture(
                event.pointerId
              )
            ) {
              event.currentTarget.releasePointerCapture(
                event.pointerId
              );
            }
          }}
        >
          <div
            className="pointer-events-none absolute h-6 w-6 rounded-full border-[3px] border-white shadow-md"
            style={{
              left: `${saturation * 100}%`,
              top: `${(1 - brightness) * 100}%`,
              transform: "translate(-50%, -50%)",
            }}
          />
        </div>

        {/* HUE SLIDER */}

        <div className="relative mt-4 h-7">
          <input
            type="range"
            min="0"
            max="359"
            step="1"
            value={hue}
            aria-label={
              ko ? "색조" : "Hue"
            }
            onChange={(event) =>
              setHue(Number(event.target.value))
            }
            className="plabla-hue-slider h-7 w-full cursor-pointer appearance-none rounded-full"
            style={{
              background:
                "linear-gradient(to right, #FF0000, #FFFF00, #00FF00, #00FFFF, #0000FF, #FF00FF, #FF0000)",
            }}
          />

          <style>{`
            .plabla-hue-slider::-webkit-slider-thumb {
              -webkit-appearance: none;
              appearance: none;
              width: 15px;
              height: 29px;
              border: 3px solid white;
              border-radius: 7px;
              background: transparent;
              box-shadow: 0 1px 5px rgba(0,0,0,0.22);
            }

            .plabla-hue-slider::-moz-range-thumb {
              width: 10px;
              height: 23px;
              border: 3px solid white;
              border-radius: 7px;
              background: transparent;
              box-shadow: 0 1px 5px rgba(0,0,0,0.22);
            }
          `}</style>
        </div>

        {/* HEX PREVIEW */}

        <div className="mt-4 flex h-[58px] items-center gap-3 rounded-[20px] bg-[#F5F5F5] px-4">
          <div
            className="h-9 w-9 rounded-full"
            style={{
              backgroundColor: selectedColor,
            }}
          />

          <span className="font-pretendard text-[15px] font-semibold text-[#202020]">
            {selectedColor}
          </span>
        </div>

        {/* BUTTONS */}

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onClose}
            className="h-12 rounded-full bg-[#EEEEEE] font-pretendard text-[15px] font-semibold text-[#202020]"
          >
            {ko ? "취소" : "Cancel"}
          </button>

          <button
            type="button"
            onClick={() => onSelect(selectedColor)}
            className="h-12 rounded-full bg-[#BFFF00] font-pretendard text-[15px] font-semibold text-[#202020]"
          >
            {ko ? "선택" : "Select"}
          </button>
        </div>
      </div>
    </div>
  );
}


export default function Home() {
  const [showCustomColor, setShowCustomColor] = useState(false);

  const [
    step,
    setStep,
  ] =
    useState<Step>(
      "start"
    );

  const [
    appLanguage,
    setAppLanguage,
  ] =
    useState<AppLanguage>(
      "en"
    );

  const [
    language,
    setLanguage,
  ] =
    useState<Language | null>(
      null
    );

  const [
    level,
    setLevel,
  ] =
    useState<Level | null>(
      null
    );

  const [
    goal,
    setGoal,
  ] =
    useState<Goal | null>(
      null
    );

  const [
    space,
    setSpace,
  ] =
    useState<Space | null>(
      null
    );

  const [
    bodyColor,
    setBodyColor,
  ] =
    useState(
      "#C7F238"
    );

  const [
    leftEye,
    setLeftEye,
  ] =
    useState(
      "P"
    );

  const [
    rightEye,
    setRightEye,
  ] =
    useState(
      "B"
    );

  const [
    pose,
    setPose,
  ] =
    useState<CharacterPose>(
      "stand"
    );

  const [
    characterTab,
    setCharacterTab,
  ] =
    useState<CharacterTab>(
      "color"
    );

  const [
    eyeTarget,
    setEyeTarget,
  ] =
    useState<EyeTarget>(
      "left"
    );

  const [
    displayName,
    setDisplayName,
  ] =
    useState(
      "Bunnies"
    );

  const [
    editingProfileName,
    setEditingProfileName,
  ] =
    useState(
      false
    );

  const profileNameInputRef =
    useRef<HTMLInputElement>(
      null
    );

  const [
    notifications,
    setNotifications,
  ] =
    useState(
      true
    );

  const [
    sound,
    setSound,
  ] =
    useState(
      true
    );

  const [
    vibration,
    setVibration,
  ] =
    useState(
      true
    );

  const [
    onboardingComplete,
    setOnboardingComplete,
  ] =
    useState(
      false
    );

  const [
    loaded,
    setLoaded,
  ] =
    useState(
      false
    );

  const [
    characterReturnStep,
    setCharacterReturnStep,
  ] =
    useState<CharacterReturnStep>(
      "info"
    );

  const t =
    translations[
      appLanguage
    ];

  /* =====================================================
     LOAD SETTINGS
  ===================================================== */

  useEffect(() => {
    try {
      const saved =
        localStorage.getItem(
          "plabla-settings"
        );

      if (saved) {
        const data =
          JSON.parse(
            saved
          );

        if (
          data.appLanguage ===
            "ko" ||
          data.appLanguage ===
            "en"
        ) {
          setAppLanguage(
            data.appLanguage
          );
        }

        if (
          data.language
        ) {
          setLanguage(
            data.language
          );
        }

        if (
          data.level
        ) {
          setLevel(
            data.level
          );
        }

        if (
          data.goal
        ) {
          setGoal(
            data.goal
          );
        }

        if (
          data.bodyColor
        ) {
          setBodyColor(
            data.bodyColor
          );
        }

        if (
          data.leftEye
        ) {
          setLeftEye(
            data.leftEye
          );
        }

        if (
          data.rightEye
        ) {
          setRightEye(
            data.rightEye
          );
        }

        if (
          data.pose ===
            "stand" ||
          data.pose ===
            "hi" ||
          data.pose ===
            "v"
        ) {
          setPose(
            data.pose
          );
        }

        if (
          data.displayName
        ) {
          setDisplayName(
            data.displayName
          );
        }

        if (
          typeof data.notifications ===
          "boolean"
        ) {
          setNotifications(
            data.notifications
          );
        }

        if (
          typeof data.sound ===
          "boolean"
        ) {
          setSound(
            data.sound
          );
        }

        if (
          typeof data.vibration ===
          "boolean"
        ) {
          setVibration(
            data.vibration
          );
        }

        if (
          data.onboardingComplete ===
          true
        ) {
          setOnboardingComplete(
            true
          );
        }
      }
    } catch {
      //
    }

    setLoaded(
      true
    );
  }, []);

  /* =====================================================
     SPLASH TIMER
  ===================================================== */

  useEffect(() => {
    if (
      !loaded ||
      step !== "start"
    ) {
      return;
    }

    const timer =
      window.setTimeout(
        () => {
          if (
            onboardingComplete
          ) {
            setStep(
              "home"
            );
          } else {
            setStep(
              "language"
            );
          }
        },
        1500
      );

    return () =>
      window.clearTimeout(
        timer
      );
  }, [
    loaded,
    step,
    onboardingComplete,
  ]);

  /* =====================================================
     SAVE SETTINGS
  ===================================================== */

  useEffect(() => {
    if (
      !loaded
    ) {
      return;
    }

    localStorage.setItem(
      "plabla-settings",
      JSON.stringify({
        appLanguage,
        language,
        level,
        goal,

        bodyColor,
        leftEye,
        rightEye,
        pose,

        displayName,

        notifications,
        sound,
        vibration,

        onboardingComplete,
      })
    );
  }, [
    loaded,

    appLanguage,
    language,
    level,
    goal,

    bodyColor,
    leftEye,
    rightEye,
    pose,

    displayName,

    notifications,
    sound,
    vibration,

    onboardingComplete,
  ]);

  /* =====================================================
     SPLASH
  ===================================================== */

  if (
    step ===
    "start"
  ) {
    return (
      <MobileFrame>
        <div className="flex flex-1 items-center justify-center">
          <Image
            src="/plabla-logo-transparent.svg"
            alt="PlaBla"
            width={
              135
            }
            height={
              90
            }
            priority
            className="h-auto w-[135px]"
          />
        </div>
      </MobileFrame>
    );
  }

  /* =====================================================
     LANGUAGE
  ===================================================== */

  if (
    step ===
    "language"
  ) {
    return (
      <MobileFrame>
        <div className="hide-scrollbar flex-1 overflow-y-auto px-6 pt-10">
          <Headline
            appLanguage={
              appLanguage
            }
          >
            {t.chooseLanguage
              .split(
                "\n"
              )
              .map(
                (
                  line,
                  index
                ) => (
                  <span
                    key={
                      index
                    }
                  >
                    {
                      line
                    }

                    {index ===
                      0 && (
                      <br />
                    )}
                  </span>
                )
              )}
          </Headline>

          <p className="mt-3 text-[14px] text-[#202020]/40">
            {
              t.chooseLanguageSub
            }
          </p>

          <div className="mt-7 space-y-3">
            {languages.map(
              (
                item
              ) => {
                const selected =
                  language ===
                  item.name;

                return (
                  <button
                    key={
                      item.name
                    }
                    type="button"
                    onClick={() =>
                      setLanguage(
                        item.name
                      )
                    }
                    className={`flex h-[68px] w-full items-center gap-4 rounded-[22px] border-2 px-4 ${
                      selected
                        ? "border-[#BFFF00] bg-[#F7FFE5]"
                        : "border-transparent bg-white"
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-full text-[18px] font-semibold ${
                        selected
                          ? "bg-[#BFFF00]"
                          : "bg-[#F1F1F1]"
                      }`}
                    >
                      {
                        item.symbol
                      }
                    </div>

                    <span className="font-pretendard text-[16px] font-semibold">
                      {appLanguage ===
                      "ko"
                        ? item.ko
                        : item.name}
                    </span>
                  </button>
                );
              }
            )}
          </div>
        </div>

        <div className="px-6 pb-6 pt-4">
          <BottomButton
            disabled={
              !language
            }
            onClick={() =>
              setStep(
                "info"
              )
            }
          >
            {t.next}
          </BottomButton>
        </div>
      </MobileFrame>
    );
  }

  /* =====================================================
     INFO
  ===================================================== */

  if (
    step ===
    "info"
  ) {
    return (
      <MobileFrame>
        <div className="hide-scrollbar flex-1 overflow-y-auto px-6 pt-8">
          <BackButton
            onClick={() =>
              setStep(
                "language"
              )
            }
          />

          <Headline
            appLanguage={
              appLanguage
            }
          >
            {t.tellUs
              .split(
                "\n"
              )
              .map(
                (
                  line,
                  index
                ) => (
                  <span
                    key={
                      index
                    }
                  >
                    {
                      line
                    }

                    {index ===
                      0 && (
                      <br />
                    )}
                  </span>
                )
              )}
          </Headline>

          <p className="mt-3 text-[14px] text-[#202020]/40">
            {
              t.tellUsSub
            }
          </p>

          <h2 className="mt-8 font-pretendard text-[17px] font-semibold">
            {
              t.yourLevel
            }
          </h2>

          <div className="mt-3 grid grid-cols-3 gap-3">
            {levels.map(
              (
                item
              ) => (
                <button
                  key={
                    item.value
                  }
                  type="button"
                  onClick={() =>
                    setLevel(
                      item.value
                    )
                  }
                  className={`h-[72px] rounded-[20px] border-2 font-pretendard text-[14px] font-semibold ${
                    level ===
                    item.value
                      ? "border-[#BFFF00] bg-[#F7FFE5]"
                      : "border-transparent bg-white"
                  }`}
                >
                  {appLanguage ===
                  "ko"
                    ? item.ko
                    : item.value}
                </button>
              )
            )}
          </div>

          <h2 className="mt-8 font-pretendard text-[17px] font-semibold">
            {
              t.learningGoal
            }
          </h2>

          <div className="mt-3 grid grid-cols-2 gap-3">
            {goals.map(
              (
                item
              ) => (
                <button
                  key={
                    item.value
                  }
                  type="button"
                  onClick={() =>
                    setGoal(
                      item.value
                    )
                  }
                  className={`h-[72px] rounded-[20px] border-2 font-pretendard text-[14px] font-semibold ${
                    goal ===
                    item.value
                      ? "border-[#BFFF00] bg-[#F7FFE5]"
                      : "border-transparent bg-white"
                  }`}
                >
                  {appLanguage ===
                  "ko"
                    ? item.ko
                    : item.value}
                </button>
              )
            )}
          </div>
        </div>

        <div className="px-6 pb-6 pt-4">
          <BottomButton
            disabled={
              !level ||
              !goal
            }
            onClick={() => {
              setCharacterReturnStep(
                "info"
              );

              setStep(
                "character"
              );
            }}
          >
            {t.next}
          </BottomButton>
        </div>
      </MobileFrame>
    );
  }

  /* =====================================================
     CHARACTER
  ===================================================== */

  if (
    step ===
    "character"
  ) {
    return (
      <MobileFrame>
        <div className="hide-scrollbar flex-1 overflow-y-auto px-6 pt-8">
          <BackButton
            onClick={() =>
              setStep(
                characterReturnStep
              )
            }
          />

          <Headline
            appLanguage={
              appLanguage
            }
          >
            {
              t.makeItYours
            }
          </Headline>

          <p className="mt-3 text-[14px] text-[#202020]/40">
            {
              t.createCharacter
            }
          </p>

          <div className="mt-5 h-[300px] overflow-hidden rounded-[30px] bg-white">
            <CharacterView
              key={`editor-${pose}-${bodyColor}-${leftEye}-${rightEye}`}
              bodyColor={
                bodyColor
              }
              leftEye={
                leftEye
              }
              rightEye={
                rightEye
              }
              pose={
                pose
              }
              rotate
            />
          </div>

          <p className="mt-2 text-center text-[12px] text-[#202020]/30">
            {
              t.dragRotate
            }
          </p>

          <div className="mt-5 grid grid-cols-3 rounded-full bg-[#EEEEEE] p-1">
            <button
              type="button"
              onClick={() =>
                setCharacterTab(
                  "color"
                )
              }
              className={`rounded-full py-2.5 font-pretendard text-[14px] font-semibold ${
                characterTab ===
                "color"
                  ? "bg-white shadow-sm"
                  : ""
              }`}
            >
              {t.color}
            </button>

            <button
              type="button"
              onClick={() =>
                setCharacterTab(
                  "eyes"
                )
              }
              className={`rounded-full py-2.5 font-pretendard text-[14px] font-semibold ${
                characterTab ===
                "eyes"
                  ? "bg-white shadow-sm"
                  : ""
              }`}
            >
              {t.eyes}
            </button>

            <button
              type="button"
              onClick={() =>
                setCharacterTab(
                  "pose"
                )
              }
              className={`rounded-full py-2.5 font-pretendard text-[14px] font-semibold ${
                characterTab ===
                "pose"
                  ? "bg-white shadow-sm"
                  : ""
              }`}
            >
              {t.pose}
            </button>
          </div>

          
          {characterTab === "color" && (
            <div className="mt-6">
              <h3 className="font-pretendard text-[17px] font-semibold">
                {t.bodyColor}
              </h3>

              <div className="mt-4 flex flex-wrap gap-4">
                {bodyColors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setBodyColor(color)}
                    className={`h-12 w-12 rounded-full ${
                      bodyColor === color
                        ? "ring-2 ring-[#202020] ring-offset-2"
                        : ""
                    }`}
                    style={{
                      backgroundColor: color,
                    }}
                  />
                ))}

                <button
                  type="button"
                  aria-label={
                    appLanguage === "ko"
                      ? "사용자 지정 컬러"
                      : "Custom color"
                  }
                  onClick={() =>
                    setShowCustomColor(true)
                  }
                  className="flex h-12 w-12 items-center justify-center rounded-full"
                  style={{
                    background:
                      "conic-gradient(#FF5959, #FFE75E, #BFFF00, #59D9CD, #59B8FF, #B79AFF, #FF80CF, #FF5959)",
                  }}
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[22px] text-[#202020]">
                    +
                  </span>
                </button>
              </div>
            </div>
          )}

          {showCustomColor && (
            <CustomColorPicker
              bodyColor={bodyColor}
              leftEye={leftEye}
              rightEye={rightEye}
              pose={pose}
              appLanguage={appLanguage}
              onClose={() =>
                setShowCustomColor(false)
              }
              onSelect={(color) => {
                setBodyColor(color);
                setShowCustomColor(false);
              }}
            />
          )}

{characterTab === "eyes" && (
            <div className="mt-6">
              <p className="font-pretendard text-[13px] text-[#202020]/40">
                {
                  t.eyeHelp
                }
              </p>

              <div className="mt-4 grid grid-cols-2 rounded-[20px] bg-[#ECECEC] p-1">
                <button
                  type="button"
                  onClick={() =>
                    setEyeTarget(
                      "left"
                    )
                  }
                  className={`rounded-[17px] py-2.5 font-pretendard text-[14px] font-semibold ${
                    eyeTarget ===
                    "left"
                      ? "bg-white shadow-sm"
                      : ""
                  }`}
                >
                  {
                    t.leftEye
                  }
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setEyeTarget(
                      "right"
                    )
                  }
                  className={`rounded-[17px] py-2.5 font-pretendard text-[14px] font-semibold ${
                    eyeTarget ===
                    "right"
                      ? "bg-white shadow-sm"
                      : ""
                  }`}
                >
                  {
                    t.rightEye
                  }
                </button>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <input
                  value={
                    leftEye
                  }
                  onFocus={() =>
                    setEyeTarget(
                      "left"
                    )
                  }
                  onChange={(
                    event
                  ) =>
                    setLeftEye(
                      Array.from(
                        event.target
                          .value
                      )
                        .slice(
                          -1
                        )
                        .join(
                          ""
                        )
                    )
                  }
                  className="font-pretendard h-16 rounded-[20px] bg-white text-center text-[24px] font-semibold outline-none"
                />

                <input
                  value={
                    rightEye
                  }
                  onFocus={() =>
                    setEyeTarget(
                      "right"
                    )
                  }
                  onChange={(
                    event
                  ) =>
                    setRightEye(
                      Array.from(
                        event.target
                          .value
                      )
                        .slice(
                          -1
                        )
                        .join(
                          ""
                        )
                    )
                  }
                  className="font-pretendard h-16 rounded-[20px] bg-white text-center text-[24px] font-semibold outline-none"
                />
              </div>

              <h3 className="mt-6 font-pretendard text-[17px] font-semibold">
                {
                  t.suggestions
                }
              </h3>

              <div className="mt-3 grid grid-cols-4 gap-2">
                {eyeSuggestions.map(
                  (
                    item
                  ) => (
                    <button
                      key={
                        item
                      }
                      type="button"
                      onClick={() => {
                        if (
                          eyeTarget ===
                          "left"
                        ) {
                          setLeftEye(
                            item
                          );
                        } else {
                          setRightEye(
                            item
                          );
                        }
                      }}
                      className="font-pretendard h-14 rounded-[18px] bg-white text-[20px] font-semibold"
                    >
                      {
                        item
                      }
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          {characterTab ===
            "pose" && (
            <div className="mt-6">
              <h3 className="font-pretendard text-[17px] font-semibold">
                {
                  t.choosePose
                }
              </h3>

              <p className="mt-1 font-pretendard text-[13px] text-[#202020]/40">
                {
                  t.choosePoseSub
                }
              </p>

              <div className="mt-5 grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setPose(
                      "stand"
                    )
                  }
                  className={`h-[94px] rounded-[22px] border-2 font-pretendard ${
                    pose ===
                    "stand"
                      ? "border-[#BFFF00] bg-[#BFFF00]"
                      : "border-transparent bg-white"
                  }`}
                >
                  <div className="text-[25px]">
                    🧍
                  </div>

                  <div className="mt-2 text-[14px] font-semibold">
                    {
                      t.stand
                    }
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setPose(
                      "hi"
                    )
                  }
                  className={`h-[94px] rounded-[22px] border-2 font-pretendard ${
                    pose ===
                    "hi"
                      ? "border-[#BFFF00] bg-[#BFFF00]"
                      : "border-transparent bg-white"
                  }`}
                >
                  <div className="text-[25px]">
                    👋
                  </div>

                  <div className="mt-2 text-[14px] font-semibold">
                    {
                      t.hi
                    }
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setPose(
                      "v"
                    )
                  }
                  className={`h-[94px] rounded-[22px] border-2 font-pretendard ${
                    pose ===
                    "v"
                      ? "border-[#BFFF00] bg-[#BFFF00]"
                      : "border-transparent bg-white"
                  }`}
                >
                  <div className="text-[25px]">
                    ✌️
                  </div>

                  <div className="mt-2 text-[14px] font-semibold">
                    {
                      t.v
                    }
                  </div>
                </button>
              </div>
            </div>
          )}

          <div className="my-8">
            <BottomButton
              onClick={() => {
                if (
                  !onboardingComplete
                ) {
                  setOnboardingComplete(
                    true
                  );

                  setStep(
                    "home"
                  );

                  return;
                }

                setStep(
                  characterReturnStep
                );
              }}
            >
              {
                onboardingComplete
                  ? t.save
                  : t.continue
              }
            </BottomButton>
          </div>
        </div>
      </MobileFrame>
    );
  }

  /* =====================================================
     HOME
  ===================================================== */

  if (
    step ===
    "home"
  ) {
    return (
      <MobileFrame>
        <div className="hide-scrollbar flex-1 overflow-y-auto px-6 pt-8">
          <p className="font-pretendard text-[14px] text-[#202020]/40">
            {
              t.greeting
            }
            ,{" "}
            {
              displayName
            }
          </p>

          <Headline
            appLanguage={
              appLanguage
            }
            className="mt-1"
          >
            {
              t.readyToTalk
            }
          </Headline>

          <div className="mt-6 overflow-hidden rounded-[28px] bg-white">
            <div className="h-[230px]">
              <CharacterView
                key={`home-${pose}-${bodyColor}-${leftEye}-${rightEye}`}
                bodyColor={
                  bodyColor
                }
                leftEye={
                  leftEye
                }
                rightEye={
                  rightEye
                }
                pose={
                  pose
                }
              />
            </div>

            <div className="px-5 pb-5">
              <p className="font-pretendard text-[13px] text-[#202020]/40">
                {
                  t.learning
                }
              </p>

              <p className="mt-1 font-pretendard text-[16px] font-semibold">
                {appLanguage ===
                "ko"
                  ? languages.find(
                      (
                        item
                      ) =>
                        item.name ===
                        language
                    )?.ko
                  : language}

                {
                  " · "
                }

                {appLanguage ===
                "ko"
                  ? levels.find(
                      (
                        item
                      ) =>
                        item.value ===
                        level
                    )?.ko
                  : level}
              </p>
            </div>
          </div>

          <div className="mt-7 flex items-center justify-between">
            <h2 className="font-pretendard text-[17px] font-semibold">
              {
                t.jumpIntoSpace
              }
            </h2>

            <button
              type="button"
              onClick={() =>
                setStep(
                  "space"
                )
              }
              className="font-pretendard text-[13px] font-semibold text-[#202020]/40"
            >
              {
                t.seeAll
              }
            </button>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            {spaces
              .slice(
                0,
                2
              )
              .map(
                (
                  item
                ) => (
                  <button
                    key={
                      item.name
                    }
                    type="button"
                    onClick={() => {
                      setSpace(
                        item.name
                      );

                      setStep(
                        "landscape"
                      );
                    }}
                    className="overflow-hidden rounded-[22px] bg-white text-left"
                  >
                    <div className="relative h-[110px]">
                      <Image
                        src={
                          item.image
                        }
                        alt={
                          item.name
                        }
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="px-4 py-3">
                      <p className="font-pretendard text-[14px] font-semibold">
                        {appLanguage ===
                        "ko"
                          ? item.ko
                          : item.name}
                      </p>
                    </div>
                  </button>
                )
              )}
          </div>
        </div>

        <BottomNav
          current="home"
          appLanguage={
            appLanguage
          }
          onChange={(
            tab
          ) =>
            setStep(
              tab
            )
          }
        />
      </MobileFrame>
    );
  }

  /* =====================================================
     SPACES
  ===================================================== */

  if (
    step ===
    "space"
  ) {
    return (
      <MobileFrame>
        <div className="hide-scrollbar flex-1 overflow-y-auto px-6 pt-8">
          <Headline
            appLanguage={
              appLanguage
            }
          >
            {t.spacesTitle
              .split(
                "\n"
              )
              .map(
                (
                  line,
                  index
                ) => (
                  <span
                    key={
                      index
                    }
                  >
                    {
                      line
                    }

                    <br />
                  </span>
                )
              )}
          </Headline>

          <p className="mt-3 font-pretendard text-[14px] text-[#202020]/40">
            {
              t.spacesSub
            }
          </p>

          <div className="mt-6 space-y-4 pb-6">
            {spaces.map(
              (
                item
              ) => (
                <button
                  key={
                    item.name
                  }
                  type="button"
                  onClick={() => {
                    setSpace(
                      item.name
                    );

                    setStep(
                      "landscape"
                    );
                  }}
                  className="w-full overflow-hidden rounded-[26px] bg-white text-left"
                >
                  <div className="relative h-[155px]">
                    <Image
                      src={
                        item.image
                      }
                      alt={
                        item.name
                      }
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex items-center justify-between px-5 py-4">
                    <div>
                      <p className="font-pretendard text-[17px] font-semibold">
                        {appLanguage ===
                        "ko"
                          ? item.ko
                          : item.name}
                      </p>

                      <p className="mt-1 font-pretendard text-[13px] text-[#202020]/45">
                        {appLanguage ===
                        "ko"
                          ? item.koDescription
                          : item.description}
                      </p>
                    </div>

                    <span className="shrink-0 rounded-full bg-[#F2F2F2] px-3 py-2 font-pretendard text-[12px] font-semibold">
                      👥{" "}
                      {
                        item.people
                      }
                    </span>
                  </div>
                </button>
              )
            )}
          </div>
        </div>

        <BottomNav
          current="space"
          appLanguage={
            appLanguage
          }
          onChange={(
            tab
          ) =>
            setStep(
              tab
            )
          }
        />
      </MobileFrame>
    );
  }

  /* =====================================================
     SPACE DETAIL
  ===================================================== */

  if (
    step ===
    "landscape"
  ) {

    if (space === "Escape Room") {
      return (
        <EscapeRoomView
          appLanguage={appLanguage}
          onHome={() => setStep("home")}
          onExit={() => setStep("space")}
        />
      );
    }


    const current =
      spaces.find(
        (
          item
        ) =>
          item.name ===
          space
      );

    return (
      <MobileFrame>
        <div className="relative flex flex-1 overflow-hidden bg-[#202020]">
          {current && (
            <>
              <Image
                src={
                  current.image
                }
                alt={
                  current.name
                }
                fill
                className="object-cover opacity-55"
              />

              <div className="absolute inset-0 bg-gradient-to-b from-black/5 to-black/75" />

              <div className="relative z-10 flex flex-1 flex-col p-6">
                <button
                  type="button"
                  onClick={() =>
                    setStep(
                      "space"
                    )
                  }
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-white"
                >
                  ←
                </button>

                <div className="mt-auto">
                  <p className="font-pretendard text-[13px] text-white/55">
                    {
                      t.entering
                    }
                  </p>

                  <Headline
                    appLanguage={
                      appLanguage
                    }
                    light
                    className="mt-1 !text-[38px]"
                  >
                    {appLanguage ===
                    "ko"
                      ? current.ko
                      : current.name}
                  </Headline>

                  <p className="mt-3 font-pretendard text-[14px] text-white/65">
                    {appLanguage ===
                    "ko"
                      ? current.koDescription
                      : current.description}
                  </p>
                </div>
              </div>
            </>
          )}
        </div>

        <BottomNav
          current="space"
          appLanguage={
            appLanguage
          }
          onChange={(
            tab
          ) =>
            setStep(
              tab
            )
          }
        />
      </MobileFrame>
    );
  }

  /* =====================================================
     PROFILE
  ===================================================== */

  if (
    step ===
    "profile"
  ) {
    return (
      <MobileFrame>
        <div className="hide-scrollbar flex-1 overflow-y-auto px-6 pt-8">
          <Headline
            appLanguage={
              appLanguage
            }
          >
            {
              t.yourProfile
            }
          </Headline>

          <p className="mt-3 font-pretendard text-[14px] text-[#202020]/40">
            {
              t.profileSub
            }
          </p>

          <div className="mt-6 h-[260px] overflow-hidden rounded-[28px] bg-white">
            <CharacterView
              key={`profile-${pose}-${bodyColor}-${leftEye}-${rightEye}`}
              bodyColor={
                bodyColor
              }
              leftEye={
                leftEye
              }
              rightEye={
                rightEye
              }
              pose={
                pose
              }
            />
          </div>

          <div className="mt-4 rounded-[24px] bg-white p-5">
            {!editingProfileName ? (
              <div className="flex items-center justify-between">
                <p className="font-pretendard text-[19px] font-semibold">
                  {
                    displayName
                  }
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setEditingProfileName(
                      true
                    );

                    requestAnimationFrame(
                      () => {
                        const input =
                          profileNameInputRef.current;

                        if (
                          !input
                        ) {
                          return;
                        }

                        input.value =
                          displayName;

                        input.focus();

                        const length =
                          input.value.length;

                        input.setSelectionRange(
                          length,
                          length
                        );
                      }
                    );
                  }}
                  className="rounded-full bg-[#F1F1F1] px-4 py-2 font-pretendard text-[12px] font-semibold"
                >
                  {
                    t.editName
                  }
                </button>
              </div>
            ) : (
              <div>
                <input
                  ref={
                    profileNameInputRef
                  }
                  defaultValue={
                    displayName
                  }
                  maxLength={
                    20
                  }
                  autoComplete="off"
                  className="font-pretendard h-[50px] w-full rounded-[16px] bg-[#F5F5F5] px-4 outline-none"
                />

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setEditingProfileName(
                        false
                      )
                    }
                    className="h-11 rounded-full bg-[#EEEEEE] font-pretendard text-[14px] font-semibold"
                  >
                    {
                      t.cancel
                    }
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const input =
                        profileNameInputRef.current;

                      if (
                        !input
                      ) {
                        return;
                      }

                      const value =
                        input.value.trim();

                      if (
                        value
                      ) {
                        setDisplayName(
                          value
                        );
                      }

                      setEditingProfileName(
                        false
                      );
                    }}
                    className="h-11 rounded-full bg-[#BFFF00] font-pretendard text-[14px] font-semibold"
                  >
                    {
                      t.save
                    }
                  </button>
                </div>
              </div>
            )}

            <div className="mt-6 space-y-4 font-pretendard text-[14px]">
              <div className="flex justify-between">
                <span className="text-[#202020]/40">
                  {
                    t.language
                  }
                </span>

                <strong>
                  {appLanguage ===
                  "ko"
                    ? languages.find(
                        (
                          item
                        ) =>
                          item.name ===
                          language
                      )?.ko
                    : language}
                </strong>
              </div>

              <div className="flex justify-between">
                <span className="text-[#202020]/40">
                  {
                    t.level
                  }
                </span>

                <strong>
                  {appLanguage ===
                  "ko"
                    ? levels.find(
                        (
                          item
                        ) =>
                          item.value ===
                          level
                      )?.ko
                    : level}
                </strong>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setCharacterReturnStep(
                "profile"
              );

              setStep(
                "character"
              );
            }}
            className="mt-4 h-[52px] w-full rounded-full bg-[#EEEEEE] font-pretendard text-[15px] font-semibold"
          >
            {
              t.editCharacter
            }
          </button>
        </div>

        <BottomNav
          current="profile"
          appLanguage={
            appLanguage
          }
          onChange={(
            tab
          ) =>
            setStep(
              tab
            )
          }
        />
      </MobileFrame>
    );
  }

  /* =====================================================
     SETTINGS
  ===================================================== */

  if (
    step ===
    "settings"
  ) {
    return (
      <MobileFrame>
        <div className="hide-scrollbar flex-1 overflow-y-auto px-6 pb-8 pt-8">
          <Headline
            appLanguage={
              appLanguage
            }
          >
            {
              t.settings
            }
          </Headline>

          <p className="mt-3 font-pretendard text-[14px] text-[#202020]/40">
            {
              t.settingsSub
            }
          </p>

          <h2 className="mt-7 font-pretendard text-[17px] font-semibold">
            {
              t.general
            }
          </h2>

          <div className="mt-3 rounded-[24px] bg-white p-5">
            <p className="font-pretendard text-[15px] font-semibold">
              {
                t.appLanguage
              }
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  setAppLanguage(
                    "en"
                  )
                }
                className={`h-[50px] rounded-[16px] font-pretendard text-[14px] font-semibold ${
                  appLanguage ===
                  "en"
                    ? "bg-[#BFFF00]"
                    : "bg-[#F3F3F3]"
                }`}
              >
                English
              </button>

              <button
                type="button"
                onClick={() =>
                  setAppLanguage(
                    "ko"
                  )
                }
                className={`h-[50px] rounded-[16px] font-pretendard text-[14px] font-semibold ${
                  appLanguage ===
                  "ko"
                    ? "bg-[#BFFF00]"
                    : "bg-[#F3F3F3]"
                }`}
              >
                한국어
              </button>
            </div>
          </div>

          <h2 className="mt-7 font-pretendard text-[17px] font-semibold">
            {
              t.learningSettings
            }
          </h2>

          <div className="mt-3 rounded-[24px] bg-white p-5">
            <p className="font-pretendard text-[14px] font-semibold">
              {
                t.learningLanguage
              }
            </p>

            <div className="mt-3 grid grid-cols-2 gap-2">
              {languages.map(
                (
                  item
                ) => (
                  <button
                    key={
                      item.name
                    }
                    type="button"
                    onClick={() =>
                      setLanguage(
                        item.name
                      )
                    }
                    className={`h-[46px] rounded-[14px] font-pretendard text-[12px] font-semibold ${
                      language ===
                      item.name
                        ? "bg-[#BFFF00]"
                        : "bg-[#F5F5F5]"
                    }`}
                  >
                    {appLanguage ===
                    "ko"
                      ? item.ko
                      : item.name}
                  </button>
                )
              )}
            </div>

            <p className="mb-3 mt-6 font-pretendard text-[14px] font-semibold">
              {
                t.yourLevel
              }
            </p>

            <div className="grid grid-cols-3 gap-2">
              {levels.map(
                (
                  item
                ) => (
                  <button
                    key={
                      item.value
                    }
                    type="button"
                    onClick={() =>
                      setLevel(
                        item.value
                      )
                    }
                    className={`h-[44px] rounded-[14px] font-pretendard text-[11px] font-semibold ${
                      level ===
                      item.value
                        ? "bg-[#BFFF00]"
                        : "bg-[#F5F5F5]"
                    }`}
                  >
                    {appLanguage ===
                    "ko"
                      ? item.ko
                      : item.value}
                  </button>
                )
              )}
            </div>
          </div>

          <h2 className="mt-7 font-pretendard text-[17px] font-semibold">
            {
              t.notificationsTitle
            }
          </h2>

          <div className="mt-3 overflow-hidden rounded-[24px] bg-white">
            <div className="flex items-center justify-between border-b border-black/[0.05] p-5">
              <div>
                <p className="font-pretendard text-[15px] font-semibold">
                  {
                    t.notifications
                  }
                </p>

                <p className="mt-1 font-pretendard text-[12px] text-[#202020]/40">
                  {
                    t.notificationsDesc
                  }
                </p>
              </div>

              <Toggle
                value={
                  notifications
                }
                onChange={() =>
                  setNotifications(
                    (
                      previous
                    ) =>
                      !previous
                  )
                }
              />
            </div>

            <div className="flex items-center justify-between border-b border-black/[0.05] p-5">
              <div>
                <p className="font-pretendard text-[15px] font-semibold">
                  {
                    t.sound
                  }
                </p>

                <p className="mt-1 font-pretendard text-[12px] text-[#202020]/40">
                  {
                    t.soundDesc
                  }
                </p>
              </div>

              <Toggle
                value={
                  sound
                }
                onChange={() =>
                  setSound(
                    (
                      previous
                    ) =>
                      !previous
                  )
                }
              />
            </div>

            <div className="flex items-center justify-between p-5">
              <div>
                <p className="font-pretendard text-[15px] font-semibold">
                  {
                    t.vibration
                  }
                </p>

                <p className="mt-1 font-pretendard text-[12px] text-[#202020]/40">
                  {
                    t.vibrationDesc
                  }
                </p>
              </div>

              <Toggle
                value={
                  vibration
                }
                onChange={() =>
                  setVibration(
                    (
                      previous
                    ) =>
                      !previous
                  )
                }
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setCharacterReturnStep(
                "settings"
              );

              setStep(
                "character"
              );
            }}
            className="mt-7 h-[52px] w-full rounded-full bg-white font-pretendard text-[15px] font-semibold"
          >
            {
              t.editCharacter
            }
          </button>

          <button
            type="button"
            onClick={() => {
              const confirmed =
                window.confirm(
                  appLanguage ===
                  "ko"
                    ? "학습 설정과 캐릭터를 처음부터 다시 설정할까요?"
                    : "Set up your preferences again?"
                );

              if (
                !confirmed
              ) {
                return;
              }

              setOnboardingComplete(
                false
              );

              setLanguage(
                null
              );

              setLevel(
                null
              );

              setGoal(
                null
              );

              setBodyColor(
                "#C7F238"
              );

              setLeftEye(
                "P"
              );

              setRightEye(
                "B"
              );

              setPose(
                "stand"
              );

              setCharacterReturnStep(
                "info"
              );

              setStep(
                "language"
              );
            }}
            className="mt-3 h-[52px] w-full rounded-full bg-white font-pretendard text-[14px] font-semibold"
          >
            {
              t.setupAgain
            }
          </button>

          <button
            type="button"
            onClick={() => {
              const confirmed =
                window.confirm(
                  appLanguage ===
                  "ko"
                    ? "이 기기에 저장된 PlaBla 데이터를 모두 초기화할까요?"
                    : "Reset all PlaBla data on this device?"
                );

              if (
                !confirmed
              ) {
                return;
              }

              localStorage.removeItem(
                "plabla-settings"
              );

              setAppLanguage(
                "en"
              );

              setLanguage(
                null
              );

              setLevel(
                null
              );

              setGoal(
                null
              );

              setBodyColor(
                "#C7F238"
              );

              setLeftEye(
                "P"
              );

              setRightEye(
                "B"
              );

              setPose(
                "stand"
              );

              setDisplayName(
                "Bunnies"
              );

              setNotifications(
                true
              );

              setSound(
                true
              );

              setVibration(
                true
              );

              setOnboardingComplete(
                false
              );

              setStep(
                "start"
              );
            }}
            className="mt-3 w-full rounded-[22px] bg-[#FFEAEA] p-5 text-left"
          >
            <p className="font-pretendard text-[14px] font-semibold text-red-500">
              {
                t.resetAppData
              }
            </p>

            <p className="mt-1 font-pretendard text-[11px] text-[#202020]/35">
              {
                t.resetAppDataDesc
              }
            </p>
          </button>
        </div>

        <BottomNav
          current="settings"
          appLanguage={
            appLanguage
          }
          onChange={(
            tab
          ) =>
            setStep(
              tab
            )
          }
        />
      </MobileFrame>
    );
  }

  return null;
}

