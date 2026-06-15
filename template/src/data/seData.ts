/**
 * SE（効果音）配置データ。
 * 音は public/se/ フォルダに置いて、ここで「何秒に鳴らすか」を指定する。
 *
 * カードリーディングReelでよく使う音：
 *  - chime.mp3 … カードを引いた瞬間の「チーン」。撮影素材から抜き出して使ってもよい
 *  - shuffle.mp3 … シャッフル音
 *
 * ※ このサンプルは「冒頭にチーンを1回」鳴らす最小構成。
 *   実際の音に合わせて atSec を調整する。音が無ければ空配列 [] でもOK。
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
