# se フォルダ（効果音）

ここに mp3 を置いて、`src/data/seData.ts` で「何秒に鳴らすか」を指定する。

例: `chime.mp3`（カードを引いた瞬間のチーン音）を入れて、seData.ts に
`{ id: "chime", atSec: 0, src: "se/chime.mp3", volume: 1.0 }` と書く。

音が無ければ seData.ts は空配列 `[]` のままでOK（音なしで書き出される）。
