# はじめての環境構築ガイド（Node.js / ffmpeg）

このスキルを動かすには、2つの道具が必要です。**この2つだけ**です。

- **Node.js**（node / npm）… 動画を組み立てるプログラムを動かす土台
- **ffmpeg** … 動画・音声を変換する道具

> もうこの先を読まなくても大丈夫です。スキルを起動して「環境チェックから手伝って」と言えば、
> Claude が下と同じ案内を会話でしてくれます。自分のペースで読みたい人向けのまとめです。

---

## まず：今すでに入っているか確認する

ターミナル（Windowsなら PowerShell、Mac なら ターミナル.app）で、1行ずつ実行：

```bash
node -v
npm -v
ffmpeg -version
```

- バージョン番号（例 `v20.11.0`）が出れば、それは**入っています**。
- `'node' は認識されていません` / `command not found` と出たら、まだ入っていません。下の手順で入れます。

---

## Windows の場合

### 1. Node.js を入れる
1. https://nodejs.org/ja を開く
2. 左側の **「LTS」** と書かれたボタンをダウンロード
3. ダウンロードしたファイルを開いて、案内通り「次へ」で進める
4. 終わったら、**PowerShell を一度閉じて開き直し**、`node -v` で確認

### 2. ffmpeg を入れる
PowerShell で次を実行（いちばん簡単）：
```powershell
winget install Gyan.FFmpeg
```
終わったら、**PowerShell を開き直して** `ffmpeg -version` で確認。

> `winget` が無い場合：https://ffmpeg.org/download.html から Windows 版を入手して PATH を通す方法もありますが、
> まずは winget を試すのがおすすめです。うまくいかなければスキルに「ffmpegが入れられない」と言えば一緒に解決します。

---

## Mac の場合

### 1. Homebrew（ソフトを入れる道具）を入れる
まだ入れていなければ、ターミナルで https://brew.sh のコマンドを実行：
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

### 2. Node.js と ffmpeg をまとめて入れる
```bash
brew install node ffmpeg
```
終わったら `node -v` と `ffmpeg -version` で確認。

---

## うまくいかないとき

- **入れたのに「見つからない」と言われる**
  → ターミナル（または Claude Code）を**一度完全に閉じて開き直す**。道具の在りか（PATH）が反映されていないだけのことが多いです。
- **それでもダメ**
  → スキルを起動して、エラーメッセージをそのまま貼ってください。Claude が原因を見て直し方を案内します。

両方のバージョンが表示されたら、準備完了です。スキルを起動して動画を渡しましょう。
