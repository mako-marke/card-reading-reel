/**
 * 挿入画像データ。カードリーディングReelでは通常は空でOK
 * （演出はすべてテロップ＝telopData.ts 側で行うため）。
 */
export type InsertImageEntry = {
  id: string;
  startSec: number;
  endSec: number;
  src: string; // public/ からの相対パス（例: "images/figure1.png"）
  position?: "fullscreen" | "topRight" | "bottomLeft" | "center";
  scale?: number;
};

export const insertImageData: InsertImageEntry[] = [];
