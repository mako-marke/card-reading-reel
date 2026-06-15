/**
 * 挿入画像データ。通常は空でOK（演出はすべてテロップ＝telopData.ts 側で行うため）。
 * 図解やワイプ画像を映像に重ねたいときだけ使う。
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
