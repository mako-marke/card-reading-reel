import { interpolate } from "remotion";
import type React from "react";

/**
 * 9種類のテロップアニメーション。
 * 各関数は (frame, durationInFrames) を受けて React.CSSProperties を返す。
 * 出口は最後の12フレームでフェードアウト（共通）。
 */

export type TelopAnimation =
  | "none"
  | "slideIn"
  | "fadeOnly"
  | "slideFromLeft"
  | "fadeBlurFromBottom"
  | "slideLeftFadeBlur"
  | "fadeFromRight"
  | "fadeFromLeft"
  | "charByChar";

const ENTER = 12; // フレーム
const EXIT = 12;

const fadeOut = (frame: number, dur: number): number => {
  if (frame < dur - EXIT) return 1;
  return interpolate(frame, [dur - EXIT, dur], [1, 0], { extrapolateRight: "clamp" });
};

export const animationStyle = (
  anim: TelopAnimation,
  frame: number,
  dur: number,
): React.CSSProperties => {
  const out = fadeOut(frame, dur);
  switch (anim) {
    case "none":
      return { opacity: out };

    case "slideIn": {
      const o = interpolate(frame, [0, ENTER], [0, 1], { extrapolateRight: "clamp" });
      const y = interpolate(frame, [0, ENTER], [30, 0], { extrapolateRight: "clamp" });
      return { opacity: o * out, transform: `translateY(${y}px)` };
    }

    case "fadeOnly": {
      const o = interpolate(frame, [0, ENTER], [0, 1], { extrapolateRight: "clamp" });
      return { opacity: o * out };
    }

    case "slideFromLeft": {
      const o = interpolate(frame, [0, ENTER], [0, 1], { extrapolateRight: "clamp" });
      const x = interpolate(frame, [0, ENTER], [-50, 0], { extrapolateRight: "clamp" });
      return { opacity: o * out, transform: `translateX(${x}px)` };
    }

    case "fadeBlurFromBottom": {
      const o = interpolate(frame, [0, ENTER], [0, 1], { extrapolateRight: "clamp" });
      const y = interpolate(frame, [0, ENTER], [40, 0], { extrapolateRight: "clamp" });
      const b = interpolate(frame, [0, ENTER], [10, 0], { extrapolateRight: "clamp" });
      return {
        opacity: o * out,
        transform: `translateY(${y}px)`,
        filter: `blur(${b}px)`,
      };
    }

    case "slideLeftFadeBlur": {
      const o = interpolate(frame, [0, ENTER], [0, 1], { extrapolateRight: "clamp" });
      const x = interpolate(frame, [0, ENTER], [-60, 0], { extrapolateRight: "clamp" });
      const b = interpolate(frame, [0, ENTER], [10, 0], { extrapolateRight: "clamp" });
      return {
        opacity: o * out,
        transform: `translateX(${x}px)`,
        filter: `blur(${b}px)`,
      };
    }

    case "fadeFromRight": {
      const o = interpolate(frame, [0, ENTER], [0, 1], { extrapolateRight: "clamp" });
      const x = interpolate(frame, [0, ENTER], [50, 0], { extrapolateRight: "clamp" });
      return { opacity: o * out, transform: `translateX(${x}px)` };
    }

    case "fadeFromLeft": {
      const o = interpolate(frame, [0, ENTER], [0, 1], { extrapolateRight: "clamp" });
      const x = interpolate(frame, [0, ENTER], [-50, 0], { extrapolateRight: "clamp" });
      return { opacity: o * out, transform: `translateX(${x}px)` };
    }

    case "charByChar":
      // 全体としては不透明、文字単位の制御は Telop 側で行う
      return { opacity: out };

    default:
      return { opacity: out };
  }
};

/**
 * charByChar 用：i番目の文字の opacity を返す。
 * 各文字の出現を 2 フレームずつずらす。
 */
export const charOpacity = (
  i: number,
  frame: number,
  dur: number,
  staggerFrames = 2,
): number => {
  const start = i * staggerFrames;
  const end = start + 6;
  const enterOp = interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOp = interpolate(frame, [dur - EXIT, dur], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return enterOp * exitOp;
};
