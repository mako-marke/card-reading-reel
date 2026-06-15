import type { TelopTemplate, TelopAnimation } from "../components/Telop";

export type TelopEntry = {
  id: string;
  startSec: number;
  endSec: number;
  text: string;
  template: TelopTemplate;
  animation: TelopAnimation;
  position?: { x?: number | string; y?: number | string };
  fontScale?: number; // 基準サイズ(短辺6%)に対する倍率。タイトルやA/B/Cラベルを大きくする用
};

/**
 * ★ ここがこのスキルの主役ファイル ★
 * 「何秒〜何秒に、どの文字を、どこに、どんな見た目で出すか」のリスト。
 * 実写カードリーディングは無音なので、台本テキストを映像の動きに手で合わせて並べる。
 *
 * このサンプルは「3択カードリーディングReel」の汎用ひな形（約30秒想定）。
 * 中身の文言・タイミングは、あなたの動画に合わせて書き換える。
 *
 * ── 想定する映像ビート（あなたの動画に合わせて秒数を調整）──
 *   0-6s   カードを見せる
 *   6-14s  シャッフル
 *   14-18s 1枚タッチ／3枚を引く前振り
 *   18-24s 3枚を裏向きに並べる（A/B/Cラベルを乗せる区間）
 *   24-30s 3枚オープン〜締め＋CTA
 *
 * ── テンプレート（template）の種類 ──
 *   whiteBlue / whiteBlueV2（白文字＋青フチ＝メイン）, red（赤＝強調）,
 *   orangeGradient（オレンジ）, blackOnWhite（白帯＝CTA向き）, blackPurpleGradient（暗め）
 * ── アニメ（animation）の種類 ──
 *   fadeOnly, slideIn, fadeBlurFromBottom, charByChar, slideFromLeft など（components/animations.ts 参照）
 * ── position ──
 *   x,y は画面に対する％。y は小さいほど上、大きいほど下。
 */
export const telopData: TelopEntry[] = [
  // ── 固定タイトル（最初から最後まで上部に表示）──
  {
    id: "title",
    startSec: 0.2,
    endSec: 30,
    text: "今のあなたに\n届いたメッセージ",
    template: "whiteBlueV2",
    animation: "fadeOnly",
    position: { x: "50%", y: "13%" },
    fontScale: 1.3,
  },

  // ── フック（カードを見せている間）──
  {
    id: "c1",
    startSec: 0.8,
    endSec: 3.3,
    text: "今、この動画が",
    template: "whiteBlue",
    animation: "fadeBlurFromBottom",
    position: { x: "50%", y: "82%" },
  },
  {
    id: "c2",
    startSec: 3.4,
    endSec: 6.2,
    text: "あなたに表示されたのは",
    template: "whiteBlue",
    animation: "fadeBlurFromBottom",
    position: { x: "50%", y: "82%" },
  },
  {
    id: "c3",
    startSec: 6.4,
    endSec: 9.4,
    text: "偶然ではありません",
    template: "red",
    animation: "charByChar",
    position: { x: "50%", y: "82%" },
  },

  // ── 前振り（シャッフル〜引く）──
  {
    id: "c4",
    startSec: 9.7,
    endSec: 13.8,
    text: "今から3枚、引きますね",
    template: "whiteBlue",
    animation: "slideIn",
    position: { x: "50%", y: "82%" },
  },

  // ── 3択演出（3枚裏向き）A/B/C をカードの上に配置 ──
  // position は「3枚の見え方」に合わせて微調整する（A上・B左下・C右下 など）
  {
    id: "labelA",
    startSec: 18.2,
    endSec: 23.5,
    text: "A",
    template: "red",
    animation: "slideIn",
    position: { x: "50%", y: "36%" },
    fontScale: 2.0,
  },
  {
    id: "labelB",
    startSec: 18.4,
    endSec: 23.5,
    text: "B",
    template: "red",
    animation: "slideIn",
    position: { x: "30%", y: "69%" },
    fontScale: 2.0,
  },
  {
    id: "labelC",
    startSec: 18.6,
    endSec: 23.5,
    text: "C",
    template: "red",
    animation: "slideIn",
    position: { x: "64%", y: "69%" },
    fontScale: 2.0,
  },
  {
    id: "c6",
    startSec: 19.0,
    endSec: 23.5,
    text: "直感で1枚、選んでね",
    template: "orangeGradient",
    animation: "fadeBlurFromBottom",
    position: { x: "50%", y: "88%" },
  },

  // ── オープン〜締め＋CTA ──
  {
    id: "c7",
    startSec: 24.2,
    endSec: 28.0,
    text: "選んだカードが、あなたへのメッセージ",
    template: "whiteBlue",
    animation: "slideIn",
    position: { x: "50%", y: "85%" },
  },
  {
    id: "cta",
    startSec: 28.2,
    endSec: 30,
    text: "結果はキャプションで解説してます",
    template: "blackOnWhite",
    animation: "fadeOnly",
    position: { x: "50%", y: "85%" },
  },
];
