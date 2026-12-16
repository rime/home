+++
title = "配方"
date = "2026-12-16 00:00:00"
[extra]
icon = "fa fa-flask"
+++

[配方](https://github.com/rime/home/wiki/Recipes) 也記作 ℞，是由 [東風破 `/plum/`](https://github.com/rime/plum)（[`rime-cli`](https://github.com/lotem/rime-cli)）所支持的 Rime 配置與數據分發形式。

配方可以用來安裝輸入方案、掛載詞庫與語言模型、修改配置補丁、實現自定義功能。\
安裝配方管理器與使用指南請見 [東風破 `/plum/`](https://github.com/rime/plum)、[配方文檔](https://github.com/rime/home/wiki/Recipes)、[`rime-cli` 格式參考](https://github.com/lotem/rime-cli/blob/master/docs/formats.md)。

<span class="illustration">![Rime 輸入方案九宮格](rime-recipes.jpg)</span>

### 庫藏配方一覽

官方配方名錄 [`catalog.toml`](https://github.com/rime/plum/blob/master/catalog.toml)（已內置於 `rime-cli`）：

  - 配方集合與語言模型
    - `℞ :preset` 預設基礎配方集
    - `℞ :extra` 擴展配方集
    - `℞ :all` 全量官方配方集
    - `℞ :octagram` [八股文語言模型](https://github.com/lotem/rime-octagram-data)（參數：`schema=<方案標識>`、`variant=hant|hans`）
  - 基礎套件
    - `℞ prelude` [基礎配置](https://github.com/rime/rime-prelude)
    - `℞ essay` [八股文](https://github.com/rime/rime-essay)詞彙表
  - 現代標準漢語
    - `℞ luna-pinyin` [朙月拼音](https://github.com/rime/rime-luna-pinyin)
    - `℞ terra-pinyin` [地球拼音](https://github.com/rime/rime-terra-pinyin)
    - `℞ bopomofo` [注音](https://github.com/rime/rime-bopomofo)
    - `℞ pinyin-simp` [袖珍簡化字拼音](https://github.com/rime/rime-pinyin-simp)
  - 拼音的變體
    - `℞ double-pinyin` [雙拼](https://github.com/rime/rime-double-pinyin)
    - `℞ combo-pinyin` [宮保拼音](https://github.com/rime/rime-combo-pinyin)〔[專題介紹](https://github.com/rime/home/wiki/ComboPinyin)〕
    - `℞ stenotype` [打字速記法](https://github.com/rime/rime-stenotype)
  - 漢語方言與歷史音韻
    - `℞ cantonese` [粵語拼音](https://github.com/rime/rime-cantonese)
    - `℞ jyutping` [粵拼](https://github.com/rime/rime-jyutping)
    - `℞ wugniu` [吳語上海話](https://github.com/rime/rime-wugniu)
    - `℞ soutzoe` [蘇州吳語](https://github.com/rime/rime-soutzoe)
    - `℞ middle-chinese` [中古漢語拼音](https://github.com/rime/rime-middle-chinese)
  - 字形輸入
    - `℞ stroke` [五筆畫](https://github.com/rime/rime-stroke)
    - `℞ cangjie` [倉頡五代](https://github.com/rime/rime-cangjie)
    - `℞ quick` [速成](https://github.com/rime/rime-quick)
    - `℞ wubi` [五筆字型](https://github.com/rime/rime-wubi)
    - `℞ array` [行列三十](https://github.com/rime/rime-array)
    - `℞ scj` [快速倉頡](https://github.com/rime/rime-scj)
  - 符號輸入
    - `℞ emoji` [繪文字](https://github.com/rime/rime-emoji)（參數化子配方：`emoji:customize schema=<方案標識>`）
    - `℞ ipa` [國際音標](https://github.com/rime/rime-ipa)

### 社區配方名錄

社區維護的第三方輸入方案收錄於獨立維護的 [`community.toml`](https://github.com/rime/plum/blob/master/community.toml)，按語種與輸入法提供 `:community`、`:community-chinese`、`:community-shape` 等分類集合。啓用與查詢方式見 [東風破 `/plum/`](https://github.com/rime/plum)。

### 客製化與個人配方

用家可以用自己的 GitHub 帳號設立配方倉庫，通過 `rime install <方家>/<倉庫名> --frontend auto` 直接安裝，或以 `recipe.toml` 管理整套個人配置（詳見 [配方文檔](https://github.com/rime/home/wiki/Recipes)）。舉例如下：

  - `℞ lotem/my-rime` [囧氏自用 Rime 配置](https://github.com/lotem/my-rime)（個人配方示例）
  - `℞ lotem/rime-sancang` [三碼蒼頡](https://github.com/lotem/rime-sancang)
  - `℞ lotem/rime-wubi98` [五筆 98 版](https://github.com/lotem/rime-wubi98)
  - `℞ lotem/rime-zhengma` [鄭碼](https://github.com/lotem/rime-zhengma)
  - `℞ lotem/rime-zhung` [中原官話](https://github.com/lotem/rime-zhung)
