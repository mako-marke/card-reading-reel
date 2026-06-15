import React from "react";
import { Composition } from "remotion";
import { MainComposition } from "./Composition";
import projectConfig from "../project-config.json" with { type: "json" };

const FORMAT_DIMENSIONS = {
  horizontal: { width: 1920, height: 1080 },
  vertical: { width: 1080, height: 1920 },
  square: { width: 1080, height: 1080 },
} as const;

type FormatKey = keyof typeof FORMAT_DIMENSIONS;

const format = (projectConfig.format as FormatKey) ?? "horizontal";
const { width, height } = FORMAT_DIMENSIONS[format];
const fps = projectConfig.fps ?? 30;
const durationSec = projectConfig.durationSec ?? 30;
const durationInFrames = Math.max(1, Math.round(durationSec * fps));

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="MainVideo"
        component={MainComposition}
        durationInFrames={durationInFrames}
        fps={fps}
        width={width}
        height={height}
      />
    </>
  );
};
