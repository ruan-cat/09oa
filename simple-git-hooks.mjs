/**
 * @filename: simple-git-hooks.mjs
 * @description 配置 simple-git-hooks 的 git 钩子。
 *
 * 每次修改该文件后，需要在用户明确授权后执行一次 `pnpm exec simple-git-hooks` 命令，
 * 否则这些钩子不会生效。
 */
export default {
	/**
	 * @see https://juejin.cn/post/7381372081915166739#heading-8
	 * @see https://fabric.modyqyw.top/zh-Hans/guide/git/commitlint.html#%E6%95%B4%E5%90%88-simple-git-hooks
	 */
	"pre-commit": "GIT_NOGLOB_PATHSPECS=1 pnpm exec lint-staged --config ./lint-staged.config.mjs --concurrent false",
	// 仅当项目已有有效 commitlint 配置时启用：
	"commit-msg": 'pnpm exec commitlint --edit "${1}"',

	/**
	 * [可选，默认关闭] post-commit：只恢复本次提交里「内容相同、仅行尾不同」的文件。
	 * 先用 `git diff --ignore-cr-at-eol --quiet` 判断。退出码 0 才把 index blob 写回工作区并 refresh。
	 * `git restore --worktree` 在 Git 认为文件干净时不会改掉盘上的 CRLF。
	 * 退出码 1 表示同一文件还有未暂存内容，必须跳过并写到标准错误。
	 *
	 * 禁止改回无条件 `xargs git restore --worktree`。那条命令会在提交后盖掉未暂存修改。
	 * 并行会话和 git worktree 都会碰到同一文件既在本次提交中、工作区又有另一份修改。
	 *
	 * linked worktree 的 `.git` 是指针文件。simple-git-hooks 2.13+ 会把钩子写进共享主仓。
	 * 只在主工作区，并在用户明确授权后，执行本技能的 `scripts/install-simple-git-hooks.mjs` 重新初始化钩子。
	 * 没有主工作区时，只允许一个安装任务设置 `INSTALL_SIMPLE_GIT_HOOKS=1`。
	 *
	 * 使用方式：取消下一行注释，然后在主工作区执行上面的安装脚本。需要 git >= 2.23。
	 */
	// "post-commit": "git diff HEAD~1..HEAD --diff-filter=ACMR --name-only -z 2>/dev/null | xargs -0 -I{} sh -c 'f=\"$1\"; git diff --ignore-cr-at-eol --quiet -- \"$f\" || { echo \"[post-commit] skip(含未提交改动): $f\" >&2; exit 0; }; tmp=$(mktemp) || exit 0; git cat-file blob \":$f\" > \"$tmp\" || { rm -f \"$tmp\"; exit 0; }; cmp -s \"$tmp\" \"$f\" || { mv \"$tmp\" \"$f\"; git update-index --refresh -- \"$f\" >/dev/null 2>&1; }; rm -f \"$tmp\"' _ {} || true",
};
