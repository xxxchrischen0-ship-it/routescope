# RouteScope 部署与提交清单

截止：2027-01-15 23:59 PT（内部目标 1 月 13 日提交）。类别标签：`#workplace-efficiency`。

## A. 你本人先做（注册类，Muse 不能代办）

- [ ] 注册 builder.aws.com（AWS Builder Center）profile，居住国家如实填中国大陆
- [ ] 在比赛页 Join 报名：https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas
- [ ] GitHub 建公开仓库 `routescope`（或授权 Muse 推送）
- [ ] 确认 AWS 账户可用（已有 Free Plan + $200 抵扣金），留意 Amplify 用量别超免费层

## B. Agent Toolkit 证明（硬性要求，开发全程留痕）

- [ ] 安装：`aws agent-toolkit add-skill --skill-name aws-amplify`
- [ ] 把安装输出、`aws agent-toolkit list-installed-skills` 输出存入 `docs/agent-toolkit-proof/`
- [ ] 之后每次用 agent + 该 skill 做脚手架/部署，把会话记录摘要存入同一目录

## C. 部署到 Amplify（免费层）

1. 把本目录推到 GitHub 公开仓库。
2. AWS 控制台 → Amplify → Create new app → Host web app → 选该仓库和分支。
3. Amplify 自动识别 `amplify.yml`（含后端 pipeline-deploy：Auth + Data）。
4. 首次部署完成后拿到公开 URL，打开验证：一键体检、历史、分享链接、对比、双语。
5. 把前端 Auth 从 demo 切到 Cognito：
   - `npm i aws-amplify`，用部署生成的 `amplify_outputs.json` 做 `Amplify.configure(outputs)`；
   - 按 `index.html` 里 Auth 适配器注释，把 signIn/signOut/currentUser 换成 `aws-amplify/auth` 调用；
   - 历史记录改走 `CheckReport` 模型（owner 权限），分享链接改 `shared=true` + guest 只读。
   - 注意：这一步需要打包工具（Vite 等）或改用 Amplify 托管的模块构建，部署时再定，静态版功能不受影响。
6. 评审期（到 2 月底）保持应用在线，盯用量别超免费层。

## D. 提交材料

- [ ] 公开 URL（Amplify 部署地址）
- [ ] GitHub 公开仓库链接（README 已备）
- [ ] 演示视频 ≤3 分钟（脚本 Muse 写，你录屏）
- [ ] Builder Center 文章 500+ 词（英文，含运行成本 $0/月说明，README 有素材）
- [ ] 类别标签 `#workplace-efficiency`
- [ ] Agent Toolkit 使用证明（`docs/agent-toolkit-proof/`）

## E. 提交后

- [ ] 2 月盯邮箱：进决赛有一周打磨期；获奖公布在 2 月 22 日当周，奖金 30 天内交付，逾期不回可能取消。
