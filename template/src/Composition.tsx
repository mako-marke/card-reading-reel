import React from "react";
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  staticFile,
  useVideoConfig,
} from "remotion";
import { Telop } from "./components/Telop";
import { telopData } from "./data/telopData";
import { cutData } from "./data/cutData";
import { insertImageData } from "./data/insertImageData";
import { seData } from "./data/seData";
import projectConfig from "../project-config.json" with { type: "json" };

// 秒 → frame の変換
const secToFrames = (sec: number, fps: number) => Math.round(sec * fps);

// ─────────────────────────────────────────────
// BaseVideo: cutData の各エントリを Sequence で並べて元動画を区間再生
// ─────────────────────────────────────────────
const BaseVideo: React.FC = () => {
  const { fps } = useVideoConfig();
  const videoSrc = staticFile(projectConfig.videoFile ?? "input.mp4");

  let cursor = 0;
  return (
    <AbsoluteFill>
      {cutData.map((cut, i) => {
        const dur = secToFrames(cut.sourceEnd - cut.sourceStart, fps);
        const seq = (
          <Sequence key={`cut-${i}`} from={cursor} durationInFrames={dur}>
            <OffthreadVideo
              src={videoSrc}
              startFrom={secToFrames(cut.sourceStart, fps)}
              endAt={secToFrames(cut.sourceEnd, fps)}
            />
          </Sequence>
        );
        cursor += dur;
        return seq;
      })}
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────
// InsertImages: 画像オーバーレイ
// ─────────────────────────────────────────────
const InsertImages: React.FC = () => {
  const { fps, width, height } = useVideoConfig();
  return (
    <>
      {insertImageData.map((img) => {
        const from = secToFrames(img.startSec, fps);
        const dur = Math.max(1, secToFrames(img.endSec - img.startSec, fps));
        const style = positionStyle(img.position ?? "center", img.scale ?? 1, width, height);
        return (
          <Sequence key={img.id} from={from} durationInFrames={dur}>
            <AbsoluteFill style={{ pointerEvents: "none" }}>
              <img src={staticFile(img.src)} style={style} alt="" />
            </AbsoluteFill>
          </Sequence>
        );
      })}
    </>
  );
};

const positionStyle = (
  pos: NonNullable<(typeof insertImageData)[number]["position"]>,
  scale: number,
  width: number,
  height: number,
): React.CSSProperties => {
  const baseW = width * 0.55 * scale;
  switch (pos) {
    case "fullscreen":
      return { width: "100%", height: "100%", objectFit: "cover" };
    case "topRight":
      return { position: "absolute", top: 60, right: 60, width: baseW, height: "auto" };
    case "bottomLeft":
      return { position: "absolute", bottom: 60, left: 60, width: baseW, height: "auto" };
    case "center":
    default:
      return {
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: baseW,
        height: "auto",
      };
  }
};

// ─────────────────────────────────────────────
// Telops: テロップを Sequence で配置
// ─────────────────────────────────────────────
const Telops: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {telopData.map((t) => {
        const from = secToFrames(t.startSec, fps);
        const dur = Math.max(1, secToFrames(t.endSec - t.startSec, fps));
        return (
          <Sequence key={t.id} from={from} durationInFrames={dur}>
            <Telop
              text={t.text}
              template={t.template}
              animation={t.animation}
              durationInFrames={dur}
              position={t.position}
              fontScale={t.fontScale}
            />
          </Sequence>
        );
      })}
    </>
  );
};

// ─────────────────────────────────────────────
// SoundEffects: SE配置
// ─────────────────────────────────────────────
const SoundEffects: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {seData.map((se) => {
        const from = secToFrames(se.atSec, fps);
        return (
          <Sequence key={se.id} from={from} durationInFrames={fps * 5}>
            <Audio src={staticFile(se.src)} volume={se.volume ?? 1} />
          </Sequence>
        );
      })}
    </>
  );
};

// ─────────────────────────────────────────────
// BGM
// ─────────────────────────────────────────────
const BGM: React.FC = () => {
  const bgm = projectConfig.bgmFile;
  if (!bgm) return null;
  return <Audio src={staticFile(bgm)} volume={0.3} />;
};

// ─────────────────────────────────────────────
// Main
// ─────────────────────────────────────────────
export const MainComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <BaseVideo />
      <InsertImages />
      <Telops />
      <BGM />
      <SoundEffects />
    </AbsoluteFill>
  );
};
