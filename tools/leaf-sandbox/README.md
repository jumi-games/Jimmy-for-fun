# 焗米 Leaf 判分沙盒（Podman + Zerolang）

agent 交 hex，容器裡 verifier+guest 判分，作弊物理拒絕。

- `judge.py '<hex>'`：題目 c=10分、m=3分，8 案例（含隱藏量級），輸出 JSON score/reject_code。
- `cluster.py`：多容器平行 verifier 農場 + 集群對戰 + 自我複製進化 + hex 串流直播（HEXSTREAM 行）。
- 容器：`~/workspace/tools/containers/jpod`（Podman + crun，--rm、唯讀掛載、timeout）；alpine + binutils(objdump 第二解碼器) + python3。
- zerolang pin v0.10.0，release CHECKSUMS sha256 驗證後放 `bin/zero`+`bin/guest-exec`（不入 repo）。
- 冠軍 leaf 38B score 962：`31c04885f6741e31d20fb60c1783f963750383c00a83f96d750383c00348ffc24839f272e4c3`
- 邊界：Cloudflare Workers 跑不了 Podman/x86 guest；線上即時判分是頁面 JS 鏡像，真判分走本機/CI 批次（GitHub Actions 可跑同腳本）。挑戰賽後端 = 提交佇列 + 本機/CI 農場批次判分 + 排行榜回寫，不是邊緣即時。
