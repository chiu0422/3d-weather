# 🌦️ 香港天文台 · 3D 氣象景觀（HKO 3D Weather Landscape）

以純 WebGL 打造的維多利亞港 3D 即時氣象景觀網頁應用，直接串接 **香港天文台開放數據 API（DATA.GOV.HK）**，無須任何後端或建置步驟，放上 **GitHub Pages** 即可開連結使用。

## 功能特色

- **純 WebGL 維多利亞港 3D 場景**：包含中環 IFC、中銀大廈、會展中心、中環廣場、摩天輪、太平山凌霄閣、西九龍 ICC、尖沙咀鐘樓與太空館，以及動態天星小輪、張保仔號與維港水波。
- **即時同步香港天文台開放數據**：自動讀取本港地區天氣報告（`rhrread`）、九天天氣預報（`fnd`）、本港地區天氣預報（`flw`）及警告摘要（`warnsum`），每 10 分鐘自動更新，並內建離線快照作為備援。
- **互動式九日預報巡覽**：點擊底部九日預報卡片或「巡覽九日天氣」，3D 維港雲量、風浪、雨勢與光線會即時平順過渡。
- **全港分區實時氣溫**：支援按港島、九龍、新界及離島篩選全港各區氣象站氣溫。
- **天氣特效室**：內建陽光充沛、薄霧煙霞、黑色暴雨、雷暴閃電、八號風球等情景，亦可自訂清晨／日間／黃昏／夜景、雲量、風力、雨量、薄霧與「幻彩詠香江」夜景光束。
- **繁中／英文雙語介面 & 純景模式**：支援一鍵切換中英文與隱藏所有 HUD 介面欣賞純 3D 景觀。

## 專案結構

```text
.
├── index.html                        # 網頁主頁結構
├── styles.css                        # 玻璃擬態與介面樣式
├── app.js                            # WebGL 3D 渲染、動畫與天文台 API 同步邏輯
├── .github/
│   └── workflows/
│       └── deploy-pages.yml          # 自動部署至 GitHub Pages
├── .nojekyll                         # 停用 Jekyll 處理以加速部署
├── .gitignore
├── LICENSE
└── README.md
```

## 上載至 GitHub 及啟用 GitHub Pages 步驟

### 1. 建立 GitHub Repository 並推送檔案

在 GitHub 建立一個新的公開（Public）Repository（例如 `hko-3d-weather`），預設分支為 `main`，然後在本機此資料夾執行：

```bash
git init -b main
git add .
git commit -m "Initial commit: HKO 3D Weather Landscape"
git remote add origin https://github.com/<你的用戶名>/<你的Repo名稱>.git
git push -u origin main
```

> 亦可直接在 GitHub 網頁版使用 **Add file → Upload files** 上載整個資料夾內容（留意需要一併上載隱藏資料夾 `.github` 及 `.nojekyll`）。

### 2. 開啟 GitHub Pages

1. 進入 Repository 的 **Settings** → 左側選單 **Pages**。
2. 在 **Build and deployment → Source** 選擇 **GitHub Actions**。
3. 到上方 **Actions** 分頁，點選 **Deploy to GitHub Pages** → **Run workflow**（日後每次推送至 `main` 都會自動部署）。
4. 部署完成後即可經以下網址開啟使用：
   ```text
   https://<你的用戶名>.github.io/<你的Repo名稱>/
   ```

## 本機預覽

可直接雙擊 `index.html` 開啟，或在專案根目錄啟動簡易 HTTP 伺服器：

```bash
python -m http.server 8000
```

然後用瀏覽器開啟 `http://localhost:8000`。

## 數據來源與免責聲明

- 數據來源：[香港天文台開放數據 API（DATA.GOV.HK）](https://www.hko.gov.hk/tc/weatherAPI/doc/files/HKO_Open_Data_API_Documentation_tc.pdf)
- 實際天氣資訊與惡劣天氣警告請以香港天文台官方發佈為準。
