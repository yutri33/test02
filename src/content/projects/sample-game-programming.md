---
title: "範例作品：玩法系統原型"
summary: "以可擴充架構實作技能/狀態機原型，並建立可重複使用的資料驅動流程。"
category: "game-programming"
createdAt: "2026-06-02"
tools: ["Unity", "C#", "Profiler"]
responsibilities:
  - "設計狀態機架構與資料格式"
  - "實作技能、冷卻、連段與事件派發"
  - "用 Profiler 找出 GC spike 並改善"
featured: true
links:
  - label: "Demo 影片"
    url: "https://example.com"
---

## 目標

- 測試資料驅動玩法系統的可維護性
- 可快速擴充新技能與狀態

## 結果

- 新增技能只需新增資料與少量腳本
- 幀率穩定，GC 大幅下降

