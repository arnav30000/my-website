# Restore Arnav’s original portfolio

The backup commit is `cf89d6781fc04a11f7e761c66857f5b6b223a9e4`. Local main, GitHub main, the backup branch and the lightweight tag all pointed to this commit at the start of V2. GitHub records a successful **Production** deployment by the Vercel integration at that SHA ([deployment](https://github.com/arnav30000/my-website/deployments), [Vercel build](https://vercel.com/arnav30000s-projects/my-website/Gnyoa4bwSX6pysxnhvWZTijtyeTC)). The production alias returned HTTP 200. Direct Vercel team settings were unavailable through this connection, so the branch evidence comes from GitHub.

The original checkout is the Downloads/website_arnav directory. Its three untracked local images remain in that directory. No tracked files had uncommitted changes. The separate V2 checkout was created from Git and contains none of those files. The correct remote in this checkout is `my-website`; `origin` refers to an older repository.

## Inspect or run V1 separately

From this repository, with a fresh destination directory:

```sh
git fetch my-website refs/heads/backup/portfolio-v1:refs/remotes/my-website/backup/portfolio-v1
git fetch my-website tag portfolio-v1-original
git rev-parse 'portfolio-v1-original^{commit}' my-website/backup/portfolio-v1
git worktree add --detach ../portfolio-v1-recovery portfolio-v1-original
cd ../portfolio-v1-recovery
npm ci
npm run dev -- --port 3010
```

Both SHAs printed by rev-parse should equal the backup commit above. In a fresh clone, use the remote name shown by `git remote -v` (normally `origin`). The tag can also be checked out directly in a new clone. The production website continues to be served separately at [arnavbhushan.vercel.app](https://arnavbhushan.vercel.app/).

## If V2 is released later

To restore V1 after a future approved release, select the recorded original deployment in the Vercel project’s deployment history, verify the SHA and obtain release approval before rolling production back. To restore the source, base a recovery branch on the current production branch, revert the V2 merge or its individual commits, compare the resulting tree against the tag, and submit the recovery branch for review. This preserves later history.
