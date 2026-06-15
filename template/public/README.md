# public フォルダ

ここに動画素材と音を置く。

- `input_v.mp4` … 前処理済みの縦動画（このスキルが自動で作る）
- `se/` … 効果音（mp3）を入れる場所

`src/` のコードからは `staticFile("input_v.mp4")` や `staticFile("se/chime.mp3")` の形で参照される。
