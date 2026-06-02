# Portfolio (Astro) — GitHub Pages

這是一個偏向「專業精簡風格」的作品集網站。

## 類別（已建立）

- 關於我
- 遊戲程式
- 3D
- 遊戲企劃
- 動畫
- 插畫

## 作品欄位（每個作品都能標註）

在 `src/content/projects/*.md` 的 frontmatter 填寫：

- `createdAt`: `YYYY-MM-DD`（創作日期）
- `tools`: `["Unity", "C#", ...]`（使用工具）
- `responsibilities`: `["我負責…", ...]`（負責項目）
- `category`: 類別（game-programming / 3d / game-design / animation / illustration）

## 本機開發

```bash
npm install
npm run dev
```

## 更新/上傳作品（最簡單流程）

1. 新增一個檔案：`src/content/projects/你的作品.md`
2. 依範例填寫 frontmatter + 內容
3. 推送到 GitHub（main 分支）
4. GitHub Actions 會自動建置並部署到 GitHub Pages

## GitHub Pages 設定（一次性）

到 GitHub Repo → Settings → Pages：

- Source: **GitHub Actions**

