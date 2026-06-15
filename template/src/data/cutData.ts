/**
 * カット情報。
 * 各エントリは「元動画の sourceStart 〜 sourceEnd を再生する」を意味する。
 * Composition.tsx 側で順番に Sequence で並べて、無駄区間を物理的に飛ばす形で再生する。
 *
 * v1: まずはフル尺で通す（テロップ時刻＝映像の実時刻）。
 *     ペース調整したくなったらここで区間を絞る。
 *     sourceEnd は実際の動画の長さ（project-config.json の durationSec）に合わせる。
 */
export type CutEntry = {
  sourceStart: number; // 秒
  sourceEnd: number;   // 秒
};

export const cutData: CutEntry[] = [
  { sourceStart: 0, sourceEnd: 30 },
];
