+++
title = "新一代 Rime 輸入法配方管理器：rime-cli 登場"
date = "2026-12-12"
[taxonomies]
tags = ["plum", "rime-cli", "工具", "作品", "R2ime"]
+++

> 八張機，諸般法帖聚成畦。百樣巧工如壘木，隨意拆合，層見疊出，萬變總相宜。

八年前的清明假期，我寫下了[《新譜的 Rime 輸入法配置管理器》](/blog/rime-configuration-manager/)，推出以 bash 腳本實現的 [東風破 `/plum/`](https://github.com/rime/plum)，並在文末畫下幾張大餅：聲明式配方步驟、參數化補丁、單份配方一鍵部署，以及可供圖形化前端複用的基礎層。

如今，在 `R²ime` 計劃「八張機：配方組合構建」的指引下，當年勾勒的藍圖已由 Rust 重鑄落地——新一代 **Rime 輸入法配方管理器**（[`rime-cli`](https://github.com/lotem/rime-cli) 與升級後的 [`rime/plum`](https://github.com/rime/plum)）正式可用。無論使用 macOS 鼠鬚管、Windows 小狼毫，還是 Linux 下的 iBus / Fcitx / Fcitx5 與 emacs-rime，皆推薦升級體驗。

<!-- more -->

## 配方管理器

在 `R²ime` 計劃中，「配方」被明確定義爲輸入法程序及數據的分發單位，目標是「配方組合構建」——**解讀配方、抓取工件、配置器材、調製資料**。用家不必逐行手抄複雜的 YAML，而是通過組合一系列邏輯與數據配方，在功能級別按需裝配自己的輸入法。

相比早期的 bash 腳本，`rime-cli` 徹底革新架構：

- **Rust 跨平臺代碼/單一二進制程序 + 可複用庫**：命令行工具 `rime` 與核心庫 `rime-plum` 分層解耦。`rime-plum` 不依賴終端界面、外部腳本運行時環境，日後爲桌面或網頁端打造圖形化配方管理界面時，可直接將其作爲後端程序複用——這回真是「事半功倍」。
- **聲明式配方、本機環境隔離**：可分享的配方說明書 `recipe.toml` 與配方名錄 `catalog.toml` 純粹描述配方依賴、參數與補丁步驟（詳見 [TOML 格式與選項參考](https://github.com/lotem/rime-cli/blob/master/docs/formats.md)）；本機路徑與前端偏好則隔離在 `~/.rime/config.toml`。跨機遷移或分享給他人時絕不會污染對方的本機環境。
- **參數化配方**：以清晰的空格傳參語法（如 `rime install :octagram schema=luna_pinyin variant=hant`）取代過去易踩坑的冒號逗號拼串，一鍵掛載語言模型、繪文字等增強功能。

## 爲現有桌面前端量身打造的「就地部署」

現有桌面前端各自擁有成熟的部署流程，且許多老用家已在前端的用戶文件夾內積累了手寫補丁（`*.custom.yaml`）。`rime-cli` 特別打磨了與桌面前端無縫協作的 **就地部署** 模式：

- **自動探測六大前端**：通過 `--frontend auto`（或顯式指定 `squirrel`、`weasel`、`ibus-rime`、`fcitx-rime`、`fcitx5-rime`、`emacs-rime`），自動定位前端的用戶文件夾與軟件自帶的共享數據目錄（`shared_data_dir`）。Git 倉庫緩存仍統一留在 `~/.rime/pkg`，不污染前端目錄。
- **一鍵安裝並喚起前端重新部署**：執行 `rime install --frontend auto --deploy <配方>` 時，將編譯期源碼（自動排除 `*.custom.yaml`）與運行時資源（`opencc/`、`lua/`、`rime.lua`、`*.gram`）就地裝入前端用戶文件夾，並直接喚起前端自身的重新部署程序（如 `Squirrel --reload`、`WeaselDeployer.exe /deploy`、`fcitx5-remote -r`），避免與運行中前端爭搶 `build/*.bin` 文件鎖。
- **文件指紋防呆保護**：工作區內的 `~/.rime/installed.toml` 會記錄所有由 `rime` 寫入文件的 SHA-256 指紋。下次更新時，未經手改的上游文件會平滑升級；若某個文件已被用家手工修改過，或原本並非由 `rime` 安裝，則默認拒絕靜默覆蓋並提示確認（若要確認覆寫，可顯式附帶 `--force`）。

## 靜態依賴分析：第三方方案免寫 `recipe.toml`

過去擔心讓工具自動處理配方依賴，還要上游作者專門維護配方描述文件。`rime-cli` 內置了 **YAML 靜態依賴分析器** 與 **名錄資產索引（`provides`）**：

- **零配置自動補全依賴**：安裝未知的第三方倉庫（如 `rime install <方家>/<倉庫名>`）時，即使該倉庫沒有 `recipe.toml`，`rime` 也會自動掃描其 `*.schema.yaml` 與 `*.dict.yaml` 頭部元數據，結合生效名錄（`catalogs`）與本地 `pkg/` 緩存的實時掃描結果，推斷缺失依賴。
- **腳本友好，絕不亂猜**：在可信名錄中唯一命中的資產會自動納入依賴圖，保障自動化腳本無人值守運行；遇到名錄重名歧義、命名約定猜測或未知資產時，交互終端會停下請用家確認，非交互模式下則嚴格報錯並列出引用出處。
- **配方與名錄維護工具**：`rime new` 可直接掃描方案倉庫的 YAML 依賴生成完整的 `recipe.toml`；新增的 `rime catalog sync` 與 `rime catalog add` 則可在無損保留手寫註釋的前提下自動刷新名錄或收錄新配方。

## 離線部署與自動化構建

除桌面前端的「就地部署」外，不指定 `--frontend` 或顯式指定 `--target-dir` 時，`rime-cli` 默認運行於隔離式、四場地的 **離線部署** 管線：

```
pkg/ (倉庫緩存) -> src/ (源碼與補丁) -> stage/ (編譯產物與運行時資產) -> target/ (部署目標)
```

配合 `rime build` 離線編譯、`rime test` 在隔離臨時目錄中模擬按鍵驗證、`rime deploy` 純淨同步，整個過程 100% 可重現。本站 [在線輸入法](/online/) 的 GitHub Actions 構建流水線現已切換至這套離線部署工作流。

## 立即安裝或升級

### macOS / Linux / Git Bash

```bash
curl -fsSL https://raw.githubusercontent.com/rime/plum/master/rime-install | bash
```

### Windows PowerShell

```powershell
irm https://raw.githubusercontent.com/rime/plum/master/rime-install.ps1 | iex
```

> 舊版 `rime-install` 用家重新運行上述命令即可安裝或升級至 `rime-cli`；\
> 既有 `rime-install :preset` 等傳統調用方式亦繼續兼容。

### 常用命令速覽

```bash
# 查看工作區四場地路徑與已探測的本地前端
rime env

# 瀏覽當前名錄中的全部配方與參數說明
rime list

# 打開終端交互選單，就地安裝並自動喚起前端重新部署
rime install --select --frontend auto --deploy

# 直接安裝預設基礎配方集並重新部署前端
rime install :preset --frontend auto --deploy

# 爲指定方案掛載八股文語言模型 (hant / hans)
rime install :octagram schema=luna_pinyin variant=hant --frontend auto --deploy

# 離線四場地構建、驗證並導出至指定目錄
rime --target-dir ./out install :preset --deploy
```

---

從當年一紙 bash 腳本到今日的配方管理器，工具迭代，願景如一：讓輸入方案與功能組件如積木般隨意拆合，讓每位 Rime 用家都能更從容地調製稱手的輸入法。歡迎升級試用，並前往 [lotem/rime-cli](https://github.com/lotem/rime-cli) 或 [rime/plum](https://github.com/rime/plum) 反饋建議。
