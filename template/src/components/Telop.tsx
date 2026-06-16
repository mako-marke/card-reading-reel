import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { animationStyle, charOpacity, type TelopAnimation } from "./animations";

export type { TelopAnimation } from "./animations";

/**
 * 6 テロップテンプレート
 * - whiteBlue          … 白文字 + 青ストローク（メイン）
 * - whiteBlueV2        … 白文字 + 青ダブルストローク（メイン太め）
 * - red                … 赤文字 + 白ストローク（強調）
 * - orangeGradient     … オレンジ→黄グラデ（強調）
 * - blackOnWhite       … 黒文字 + 白背景バー（ネガティブ）
 * - blackPurpleGradient … 黒→紫グラデ（残酷・暗め）
 */
export type TelopTemplate =
  | "whiteBlue"
  | "whiteBlueV2"
  | "red"
  | "orangeGradient"
  | "blackOnWhite"
  | "blackPurpleGradient";

export type TelopProps = {
  text: string;
  template: TelopTemplate;
  animation: TelopAnimation;
  durationInFrames: number;
  position?: { x?: number | string; y?: number | string };
  fontScale?: number; // 基準フォントサイズ（短辺6%）に対する倍率。タイトルや単発ラベルを大きくする用
};

const FONT_FAMILY =
  '"Noto Sans JP", "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif';

const fontSizeFor = (formatW: number, formatH: number): number => {
  // ざっくり画面短辺の 6%
  return Math.round(Math.min(formatW, formatH) * 0.06);
};

const templateStyle = (template: TelopTemplate, fontSize: number): React.CSSProperties => {
  const base: React.CSSProperties = {
    fontFamily: FONT_FAMILY,
    fontWeight: 900,
    fontSize,
    lineHeight: 1.3,
    letterSpacing: "0.02em",
    textAlign: "center",
    padding: "0.4em 0.8em",
    display: "inline-block",
    maxWidth: "100%",
    wordBreak: "keep-all",
    overflowWrap: "break-word",
    whiteSpace: "pre-line", // text 内の \n を改行として扱う（手動の禁則処理）
  };

  switch (template) {
    case "whiteBlue":
      return {
        ...base,
        color: "#ffffff",
        WebkitTextStroke: "6px #1e63d8",
        textShadow: "0 4px 0 rgba(0,0,0,0.4)",
        paintOrder: "stroke fill",
      };

    case "whiteBlueV2":
      return {
        ...base,
        color: "#ffffff",
        WebkitTextStroke: "10px #0a3a82",
        textShadow:
          "0 0 0 #1e63d8, 4px 4px 0 #1e63d8, 0 6px 0 rgba(0,0,0,0.45)",
        paintOrder: "stroke fill",
      };

    case "red":
      return {
        ...base,
        color: "#ff2a2a",
        WebkitTextStroke: "6px #ffffff",
        textShadow: "0 4px 0 rgba(0,0,0,0.4)",
        paintOrder: "stroke fill",
      };

    case "orangeGradient":
      return {
        ...base,
        background: "linear-gradient(180deg, #ffb946 0%, #ff7a00 60%, #ffd34d 100%)",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
        WebkitTextStroke: "4px #ffffff",
        textShadow: "0 4px 0 rgba(0,0,0,0.35)",
        paintOrder: "stroke fill",
      };

    case "blackOnWhite":
      return {
        ...base,
        color: "#111111",
        backgroundColor: "#ffffff",
        borderRadius: 8,
        boxShadow: "0 6px 0 rgba(0,0,0,0.25)",
      };

    case "blackPurpleGradient":
      return {
        ...base,
        background: "linear-gradient(180deg, #1a0033 0%, #4b0080 80%, #2c0050 100%)",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
        WebkitTextStroke: "3px #d4b8ff",
        textShadow: "0 4px 0 rgba(0,0,0,0.5)",
        paintOrder: "stroke fill",
      };

    default:
      return base;
  }
};

export const Telop: React.FC<TelopProps> = ({
  text,
  template,
  animation,
  durationInFrames,
  position,
  fontScale,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const fontSize = Math.round(fontSizeFor(width, height) * (fontScale ?? 1));

  const animStyle = animationStyle(animation, frame, durationInFrames);
  const tmplStyle = templateStyle(template, fontSize);

  const xPos = position?.x ?? "50%";
  const yPos = position?.y ?? "78%";

  // アニメーションの transform を中央寄せ transform と合成する。
  // （animStyle.transform をそのまま展開すると translate(-50%,-50%) が消えて
  //   中央寄せが崩れるため、ここで明示的に前置する）
  const { transform: animTransform, ...animRest } = animStyle;
  const wrapperStyle: React.CSSProperties = {
    position: "absolute",
    left: xPos,
    top: yPos,
    // max-content で「left:50% により右半分しか使えず短文でも折り返す」問題を回避
    width: "max-content",
    maxWidth: "90%",
    transform: `translate(-50%, -50%)${animTransform ? ` ${animTransform}` : ""}`,
    ...animRest,
  };

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={wrapperStyle}>
        <div style={tmplStyle}>
          {animation === "charByChar" ? (
            <CharByChar text={text} frame={frame} dur={durationInFrames} />
          ) : (
            text
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CharByChar: React.FC<{ text: string; frame: number; dur: number }> = ({
  text,
  frame,
  dur,
}) => {
  return (
    <>
      {Array.from(text).map((ch, i) =>
        ch === "\n" ? (
          <br key={i} />
        ) : (
        <span key={i} style={{ opacity: charOpacity(i, frame, dur), display: "inline-block" }}>
          {ch === " " ? " " : ch}
        </span>
        ),
      )}
    </>
  );
};
