/**
 * SE（効果音）配置データ。
 * 音は public/se/ フォルダに置いて、ここで「何秒に鳴らすか」を指定する。
 *
 * よく使う音の例：
 *  - chime.mp3 … 強調したい一瞬の「チーン」。撮影素材から抜き出して使ってもよい
 *  - pop.mp3 … テロップ切り替えのアクセント
 *
 * ※ デフォルトは音なし（空配列）。鳴らしたいときは下のコメントを外して atSec を調整する。
 *   音が無ければ空配列 [] のままでOK。
 */
export type SEEntry = {
  id: string;
  atSec: number;       // 鳴らす時刻（秒）
  src: string;         // public/se/ からの相対パス（例: "se/chime.mp3"）
  volume?: number;     // 0.0 - 1.0
};

export const seData: SEEntry[] = [
  // { id: "chime", atSec: 0, src: "se/chime.mp3", volume: 1.0 },
];
