# 個人簡歷網站

線上網址：https://mian216.github.io/portfolio/

## 技術
HTML / CSS / JavaScript，部署於 GitHub Pages。

## A/B 版本實驗（技能區塊）
- A 版（進度條）：分支 `feature/skills-bars`，PR #1
- B 版（方塊標籤）：分支 `feature/skills-tags`
- **採用版本：B 版（方塊標籤）**
- **採用原因：** 進度條需要把技能量化成百分比，但技能程度很主觀，數字沒有客觀依據；方塊標籤只呈現「我具備哪些技能」，資訊更誠實，在手機上也會依寬度自動排列，閱讀更清楚。
- **未採用原因：** A 版的百分比難以說明依據，而且技能數量增加時，一長串進度條會讓版面變得冗長。
- A 版 PR 保留未合併，作為實驗紀錄。

## Git Revert 說明
我在這次作業中使用 git revert 回復某個 commit，原因是我試著把網站主題色從紫色改成綠色，覺得與整體風格不搭，因此用 revert 回復，而不是用 reset 刪除歷史紀錄，這樣修改與回復的過程都能保留在 commit history 裡。
