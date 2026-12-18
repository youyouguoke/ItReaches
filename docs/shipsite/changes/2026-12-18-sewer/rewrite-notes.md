# /walkthrough/the-sewer 重写说明（2026-12-18）

## 范围

- 重写 `app/walkthrough/the-sewer/page.tsx` 正文。
- 「Verification / Last reviewed」元信息重复问题由共享组件层一次性修复（见前一任务提交，不逐页重写），本页无需改动。
- 不改动路由、语言（英文）、ArticleTemplate/统计与分析标签。

## 关键词融入

- it reaches the sewer — Quick Answer / Overview
- the sewer walkthrough — Quick Answer / Overview
- it reaches chapter 3 — Overview
- sewer puzzle solutions — Quick Answer / Key Puzzles

## 链接映射

| 本页条目 | 目标 |
| --- | --- |
| 5861 门码（Key Puzzles #1） | `/puzzles/sewer-door-code` |
| 半管对齐（Key Puzzles #2） | `/puzzles/half-pipe-puzzle`（仓库实际路由 slug；Change 文本中的 `/puzzles/half-pipe` 在静态导出中不存在，为避免 404 使用真实路由，条目文案含 half-pipe 关键词） |
| Son's Family Drawing | `/achievements/in-good-hands` |
| Worn Football | `/achievements/a-great-team` |
| Toy Police Car（注明属 Chapter 4） | `/achievements/bring-your-child-to-work-day` |
| 结尾 Walkthrough Hub | `/walkthrough` |
| 结尾 Next Chapter | `/walkthrough/the-sewer-hideout` |

## 数据一致性修正

- 旧版 Collectibles 将 Toy Police Car 与 Photograph of the family dog 列入本章；按 `lib/game-data.ts`，本章实际收集品为 Son's Family Drawing 与 Worn Football，两者均为 missable。Toy Police Car 归属 Sewer Hideout，本页仅作指向说明。
- 旧版 Objectives 为纯文本；现为可勾选清单，每条标注 Unlocks 与 Missable/Cannot be missed。
- Danger Areas 落到具体走廊/巡逻段并引用既有时间戳 1:45:26–2:52:55（分段引用为区间细分，均落在既有章节窗口内）。

## 验收对照

- 元信息行只出现一次（共享组件已修）✔
- Key Puzzles 含 5861 与半管对齐及谜题页链接 ✔（半管 slug 见上表说明）
- Collectibles 具名并链成就页 ✔
- Objectives 可勾选并标注解锁/不可错过 ✔
- Danger Areas 含具体走廊与 1:45:26–2:52:55 ✔
- 结尾 /walkthrough 与 /walkthrough/the-sewer-hideout ✔
- 四个关键词自然融入 ✔
