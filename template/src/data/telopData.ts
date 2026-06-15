import type { TelopTemplate, TelopAnimation } from "../components/Telop";

export type TelopEntry = {
  id: string;
  startSec: number;
  endSec: number;
  text: string;
  template: TelopTemplate;
  animation: TelopAnimation;
  position?: { x?: number | string; y?: number | string };
  fontScale?: number; // 基準サイズ(短辺6%)に対する倍率。タイトルや強調字を大きくする用
};

/**
 * ★ ここがこのスキルの主役ファイル ★
 * 「何秒〜何秒に、どの文字を、どこに、どんな見た目で出すか」のリスト。
 * 実写素材が無音なら、台本テキストを映像の動きに手で合わせて並べる。
 *
 * このサンプルは「汎用の縦型ショート（解説・気づき系）」のひな形（約30秒想定）。
 * 中身の文言・タイミングは、あなたの動画に合わせて書き換える。
 * ↓ 占い・診断の「A/B/C 3択」リールにするときは、ファイル末尾のサンプルを使う。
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
    text: "知っておきたい\nたった1つのこと",
    template: "whiteBlueV2",
    animation: "fadeOnly",
    position: { x: "50%", y: "13%" },
    fontScale: 1.3,
  },

  // ── フック（つかみ）──
  {
    id: "c1",
    startSec: 0.8,
    endSec: 3.3,
    text: "これ、知らないと損かも",
    template: "whiteBlue",
    animation: "fadeBlurFromBottom",
    position: { x: "50%", y: "82%" },
  },
  {
    id: "c2",
    startSec: 3.4,
    endSec: 6.2,
    text: "でも、やることはシンプル",
    template: "whiteBlue",
    animation: "fadeBlurFromBottom",
    position: { x: "50%", y: "82%" },
  },

  // ── 本文（伝えたいこと）──
  {
    id: "c3",
    startSec: 6.4,
    endSec: 11.0,
    text: "ポイントはここ",
    template: "red",
    animation: "charByChar",
    position: { x: "50%", y: "82%" },
  },
  {
    id: "c4",
    startSec: 11.2,
    endSec: 17.0,
    text: "この一手間で、ぐっと変わる",
    template: "whiteBlue",
    animation: "slideIn",
    position: { x: "50%", y: "82%" },
  },
  {
    id: "c5",
    startSec: 17.2,
    endSec: 24.0,
    text: "今日から試せるよ",
    template: "orangeGradient",
    animation: "fadeBlurFromBottom",
    position: { x: "50%", y: "82%" },
  },

  // ── 締め＋CTA ──
  {
    id: "cta",
    startSec: 24.2,
    endSec: 30,
    text: "保存して、あとで見返してね",
    template: "blackOnWhite",
    animation: "fadeOnly",
    position: { x: "50%", y: "85%" },
  },
];

/* ───────────────────────────────────────────────────────────
 * （オプション）A/B/C 3択モードのサンプル
 * 占い・診断・タイプ分けのリールにするときは、上の配列に下記を足す。
 * 3枚（3つの選択肢）が並ぶ区間に合わせて startSec/endSec と position を調整する。
 *
 *   {
 *     id: "labelA", startSec: 18.2, endSec: 23.5, text: "A",
 *     template: "red", animation: "slideIn",
 *     position: { x: "50%", y: "36%" }, fontScale: 2.0,   // 上
 *   },
 *   {
 *     id: "labelB", startSec: 18.4, endSec: 23.5, text: "B",
 *     template: "red", animation: "slideIn",
 *     position: { x: "30%", y: "69%" }, fontScale: 2.0,   // 左下
 *   },
 *   {
 *     id: "labelC", startSec: 18.6, endSec: 23.5, text: "C",
 *     template: "red", animation: "slideIn",
 *     position: { x: "64%", y: "69%" }, fontScale: 2.0,   // 右下
 *   },
 *   {
 *     id: "pickOne", startSec: 19.0, endSec: 23.5, text: "直感で1つ、選んでね",
 *     template: "orangeGradient", animation: "fadeBlurFromBottom",
 *     position: { x: "50%", y: "88%" },
 *   },
 * ─────────────────────────────────────────────────────────── */
