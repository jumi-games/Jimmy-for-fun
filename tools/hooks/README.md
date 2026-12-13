# Git hooks（範本）

老闆：焗米。`tools/hooks/` 裡的是範本，clone 下來不會自動啟用，要自己裝一次。

## pre-push：推之前先檢查

裝法二選一（在 repo 根目錄）：

```sh
# A. 指向範本目錄（之後新增的 hook 也會一起生效）
git config core.hooksPath tools/hooks

# B. 複製到 .git/hooks（只裝這一個）
cp tools/hooks/pre-push .git/hooks/pre-push
chmod +x .git/hooks/pre-push
```

裝好之後每次 `git push` 會先跑 `tools/deploy_check.sh --offline --quick`
（count + sweep + verify + 效能預算，約 10 秒），FAIL 就擋下 push。

- 全掃版（連 `tools/ci_check.py` 一起跑，約 60 秒）：`DEPLOY_CHECK_FULL=1 git push`
- 緊急跳過（自己負責，事後補跑）：`DEPLOY_CHECK_SKIP=1 git push`
- 刪分支的 push 不跑檢查。

## 推完之後

```sh
tools/deploy_check.sh                 # 本機 + 線上健康（首頁/API/count）
tools/deploy_check.sh --strict-online # 線上 count 還沒更新也算 FAIL（等部署完成再跑）
```
