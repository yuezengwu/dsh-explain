# DSH 兼容约定

核验日期：2026-12-19（CLI npm latest / next：0.3.0-rc.4；alpha：0.3.0-alpha.1）。

<a id="current-npm-next-verification"></a>

## 当前 npm 渠道与验证

2026-12-19，CLI npm `latest` 升至已通过 M56 验收的 `0.3.0-rc.4`，与 `next` 一致。store 的独立标签仍为 `latest=0.1.2-alpha.2`、`next=0.3.0-rc.4`、`alpha=0.3.0-alpha.1`。主分支默认安装改用 `0.3.0-rc.4`；保留 `0.3.0-rc.3` 回退，沿用 2026-12-18 的运行时证据。

### M56：DSH 0.3.0-rc.4（2026-12-18）

官方 tag 固定源码 `22a53e17f6b4c38096bfa655da76c46f2f9887b3`，保留全部 40 个旧宿主。CLI npm 独立为 `latest=0.3.0-rc.3`、`next=0.3.0-rc.4`、`alpha=0.3.0-alpha.1`。store 独立为 `latest=0.1.2-alpha.2`、`next=0.3.0-rc.4`、`alpha=0.3.0-alpha.1`。 开发 SDK 固定 0.3.0-rc.4，配套 Cordis 4.2.1、Cosmokit 1.10.1、Schemastery 3.20.1 和 Loader 1.2.1。默认安装保留 `0.3.0-rc.3`。两个候选版本均需要 Node `^24.22.3 || >=26.13.1`。[官方发布](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.4)

独立导入原始 store 仍缺少 Zustand，因此仅为 0.3.0-rc.4 的 store 补齐源码声明的 Immer 与 Zustand。冻结安装、类型检查、109 项测试、构建和打包通过。固定源码通过 11 项构建任务，同一 tarball 通过 8 个 Web 和 3 个 M6 场景，实发 npm CLI 另通过 8 个 Web 场景。固定源码 Web 首次启动超过夹具的 30 秒截止时间，未修改夹具的复跑通过。真实模型、Desktop 和 CUA 操作未实测。Explain v0.3.1 的发行支持截至 DSH 0.1.6-alpha.2。

### M55：DSH 0.3.0-rc.3（2026-12-17）

官方 tag 固定源码 `181d6850adc0aee018af2e4d66def7f42f23e3be`，保留全部 39 个旧宿主。CLI npm 为 `latest=next=0.3.0-rc.3`、`alpha=0.3.0-alpha.1`。store 独立为 `latest=0.1.2-alpha.2`、`next=0.3.0-rc.3`、`alpha=0.3.0-alpha.1`。 开发 SDK 固定 0.3.0-rc.3，配套 Cordis 4.2.1、Cosmokit 1.10.1、Schemastery 3.20.1 和 Loader 1.2.1。默认宿主需要 Node `^24.22.3 || >=26.13.1`。[官方发布](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.3)

独立导入原始 store 仍缺少 Zustand，针对 0.3.0-rc.3 补齐其源码声明的 Immer 和 Zustand。发布 SDK 的冻结安装、类型检查、109 项测试、构建和实际 tarball 均通过，固定源码构建通过 11 项任务。同一包在固定源码上通过 8 个 Web 和 3 个 M6 场景，在实发 npm CLI 上另通过 8 个 Web 场景。首轮并行运行时固定源码 Web 夹具启动超时，串行复跑通过。

验收覆盖隔离 Web 和 M6 场景。真实模型、Desktop 和 CUA 操作未实测。Explain v0.3.1 的发行支持截至 DSH 0.1.6-alpha.2。

### M54：DSH 0.3.0-rc.2（2026-12-15）

官方 tag 固定源码 `3c8592f5417a5cb74e52832ac656260f3a3b58ee`，保留全部 38 个旧宿主。CLI npm 为 `latest=next=0.3.0-rc.2`、`alpha=0.3.0-alpha.1`。store 独立为 `latest=0.1.2-alpha.2`、`next=0.3.0-rc.2`、`alpha=0.3.0-alpha.1`。 开发 SDK 固定 0.3.0-rc.2，搭配 Cordis 4.2.0、Cosmokit 1.10.0 和 Schemastery 3.20.0。新默认宿主需要 Node `^24.22.3 || >=26.13.1`，0.2.2-rc.5 仍可在 Node >=24.9 下回退。[官方发布](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.2)

独立导入原始 store 仍因缺少 Zustand 失败，沿用针对精确版本的 Immer 和 Zustand 依赖补齐。发布 SDK 的冻结安装、类型检查、109 项测试、构建和实际 tarball 均通过，固定源码构建通过 11 项任务。同一包在固定源码上通过 8 个 Web 和 3 个 M6 场景，在实发 npm CLI 上另通过 8 个 Web 场景。

本轮验收限隔离无密钥场景。真实模型与 Desktop 未实测。Explain v0.3.1 的发行支持截至 DSH 0.1.6-alpha.2。

### M53：DSH 0.3.0-rc.1（2026-12-13）

官方 tag 固定源码 `bb6cdc38265d7e445b9ae6e18ff025cc918a9b87`，保留此前 37 个宿主。CLI npm 为 `latest=0.2.2-rc.5`、`next=0.3.0-rc.1`、`alpha=0.3.0-alpha.1`。store 的独立标签为 `latest=0.1.2-alpha.2`、`next=0.3.0-rc.1`、`alpha=0.3.0-alpha.1`。 开发 SDK 固定 0.3.0-rc.1，配套 Cordis 4.2.0、Cosmokit 1.10.0 和 Schemastery 3.20.0。宿主需要 Node `^24.22.3 || >=26.13.1`。[官方发布](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1)

原始 store 发布包在最小安装中仍缺少 Zustand。沿用既有的版本精确修复，对 0.3.0-rc.1 补全 Immer 和 Zustand。发布 SDK 通过冻结安装、类型检查、109 项测试、构建与实际 tarball 验收。固定源码构建通过 11 项任务。同一包在固定源码上通过 8 个 Web 和 3 个 M6 场景，在实发 npm CLI 上另通过 8 个 Web 场景。

真实模型和 Desktop 未实测。Explain v0.3.1 的发行支持截至 DSH 0.1.6-alpha.2。

### M52：DSH 0.3.0-alpha.1（2026-12-12）

官方源码固定在 `741a7ae1a55f760398cf93ae3fd9dbd97cb07e90`，保留此前 36 个宿主。CLI npm 为 `latest=next=0.2.2-rc.5`、`alpha=0.3.0-alpha.1`。store 独立为 `latest=0.1.2-alpha.2`、`next=0.2.2-rc.5`、`alpha=0.3.0-alpha.1`。开发 SDK 固定 0.3.0-alpha.1，搭配 Cordis 4.2.0-alpha.4 和 Schemastery 3.20.0-alpha.4。该宿主需要 Node `^24.22.3 || >=26.13.1`。[官方发布](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-alpha.1)

会话投影夹具按宿主挂载官方 Session Data。独立导入原始 store 发布包仍因缺少 Zustand 失败，对该精确版本补充 Immer 和 Zustand。发布 SDK 通过冻结安装、类型、109 项测试、构建与 tarball 检查。固定源码通过 11 个构建任务。同一包通过固定源码上的 8 个 Web 场景和 3 个 M6 场景，实发 npm CLI 另通过 8 个 Web 场景。M6 通过键盘清空草稿，覆盖宿主显示输入区提示时的草稿编辑。

Explain v0.3.1 的发行支持截至 DSH 0.1.6-alpha.2。本轮宿主验证使用隔离配置，真实模型和 Desktop 仍未实测。

### M51：DSH 0.2.3-alpha.4（2026-12-06）

官方 [alpha.4](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.4) 固定 `da0d9842537f4ce472691d53ad9467eaa5a0b0a8`。CLI 的 `latest=next=0.2.2-rc.5`、`alpha=0.2.3-alpha.4`；store 的 `latest=0.1.2-alpha.2`、`next=0.2.2-rc.5`、`alpha=0.2.3-alpha.4`。默认仍固定 rc.5。开发 SDK 固定 alpha.4，搭配 Cordis 4.2.0-alpha.3、Schemastery 3.20.0-alpha.3；宿主需要 Node `^24.22.3 || >=26.13.1`。

alpha.4 会话实现迁至 Session Store 和 Session Data，测试和 Web 种子按宿主使用对应的官方实现。原始 alpha.4 store 单独导入会缺少 Zustand；对该精确版本补充其源码声明的 Immer / Zustand 依赖。发布 SDK 冻结安装、类型、109 项测试、构建和实际 tarball 通过；固定源码安装与构建 10/10。同一 tarball 在固定源码通过 8 个 Web 和 3 个 M6 场景，实际 npm CLI 另通过 8 个 Web 场景。

CI 矩阵包含全部 36 个固定源码宿主。Explain v0.3.1 的发行支持仍截至 DSH 0.1.6-alpha.2。所有新增宿主场景为隔离无密钥验证，真实模型和 Desktop 未实测。

### M50：DSH 0.2.3-alpha.3（2026-11-29）

官方 [alpha.3](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.3) 固定 `841f76d3c51966375ebed9b25512ebce4ac02079`。CLI 独立核对 `latest=next=0.2.2-rc.5`、`alpha=0.2.3-alpha.3`；store 自身 latest 仍为 0.1.2-alpha.2，next 为 rc.5，alpha 为 alpha.3。保留全部三十四个旧宿主与 SHA，默认仍固定 rc.5。开发 SDK 协调 alpha.3、Cordis 4.2.0-alpha.2、Schemastery 3.20.0-alpha.2；React 19.3.1 / types 19.3 用于开发，peer 同时保留 React 18。客户端继续使用宿主外部 React 和模块表，不内联 React；新动态 UI 包的包根兼容由实际 Web 验证。

原始 alpha.3 store 最小导入仍缺少 Zustand，只对该精确版本追加 Immer / Zustand 依赖修复。发布 SDK 冻结安装、类型、构建、实际 tarball 通过；源码冻结安装和完整 build 10/10、源码链接、类型、109 项测试及构建通过。同一发布依赖 tarball 在固定源码通过 8 个 Web / 3 个 M6 场景，在实际 npm alpha.3 CLI 另通过 8 个 Web 场景，包括旧设置迁移和重启。首轮单元的清单一致性失败来自新增源码行尚未入文档，补齐后通过；业务源码、SQLite schema 4、backup v3 和旧 golden 均不变。

CI 配置覆盖三十五个精确源码宿主和发布包检查；当前提交 / main CI、完整 SHA 安装和产物比对随 PR 保存。alpha.2 与 alpha.3 的宿主 Node 要求均为 `^24.22.3 || >=26.13.1`，本轮采用隔离 Node 24.22.3；旧宿主要求与证据日期保留。alpha.1 仍排除，Explain v0.3.1 的发行支持仍截至 DSH 0.1.6-alpha.2；不增加真实模型、Desktop、账号或 Session 降级验收，不发布新版本或标签。

### M49：DSH 0.2.3-alpha.2（2026-11-23）

官方 [alpha.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.2) 固定 `4b399c39a6d1479cd84ca591b4d7c88e24d38a96`。开发 SDK 固定 alpha.2，协调 Cordis 4.2.0-alpha.1 / Schemastery 3.20.0-alpha.1 / Loader 1.2.0-alpha.1；完整版本清单、引擎、peer 和 CI 同步。原始 alpha.2 store 最小导入仍缺少 Zustand，仅对该精确版本追加既有 Immer / Zustand 修复。

新 Cordis 把 root 属性改为 `Context.root` symbol；设置迁移现在按可用 API 选择真正的应用根，保留旧宿主路径，并由真实 Cordis 子上下文回归验证不会等待子 loader。新版官方提供方名称为 DeepSeek API，新增明确的设置页 golden；旧 golden 保留，不归一化差异或削弱断言。SQLite schema 4、backup v3 与独立学习架构不变。

alpha.2 发布 SDK 的冻结安装、类型、109 项单元/集成测试、构建、实际 pack 通过。固定源码冻结安装、完整 build 10/10 门禁通过；源码链接后通过类型、109 项测试、构建与同包 8 Web / 3 M6 验收，包括设置保存、旧设置迁移、重启、卸载和重装。首轮 Web 因上游提供方名称变化导致 golden 不匹配及后续串联失败；明确新增 golden 与清单后整组复验通过，原始失败保留记录。当前提交 / main 完整 35 项 CI 与不可变安装、产物核对随 PR 保存。

alpha.2 官方要求 `^24.22.3 || >=26.13.1`，本地使用隔离 Node 24.22.3。旧宿主要求与历史证据日期保留。不新增 Explain 发布标签、真实 provider / 模型请求、Desktop、CUA 或 Session 降级验收；v0.3.1 的发布支持范围仍截至 DSH 0.1.6-alpha.2。

### 未纳入支持：0.2.3-alpha.1

官方 tag 固定 `d98f5d68519215da48f3002da2cb9c9d2068d81d`。原始 npm SDK 按所声明的 Cordis 4.1.0 / Schemastery 3.19.0 / Loader 1.1.0 检查，109 项中 88 通过、21 失败：typert-protocol 使用已发布 Cordis 4.1.0 未导出的 `Context.root`。原始 store 同样缺少 Zustand。

实际 npm CLI 执行插件命令也在加载 app-boot 时失败：已发布 Loader 1.1.0 未导出 `EntryValidationError`。该问题发生在加载 Explain 之前。虽然隔离候选包在精确源码宿主曾通过 109 项和 8 Web / 3 M6，该源码带有不同于 npm 同名 vendor 的实现，不能替代公开发行验证。alpha.1 未进入最终引擎、peer、支持清单或 CI；不建议用覆盖 vendor 依赖的方式绕过。alpha.2 使用协调的新 vendor 并通过验证。

### M48 已验证的 0.2.2-rc.5（2026-11-19）

[官方 0.2.2-rc.5](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.2-rc.5) 固定源码 `9c2670d3bce5275e0d1610272958121af87787bb`。CLI 独立核对为 latest=0.2.2-rc.1、next=0.2.2-rc.5、alpha=0.2.2-alpha.3；store 自身为 latest=0.1.2-alpha.2、next=0.2.2-rc.5、alpha=0.2.2-alpha.3。开发 SDK 固定 rc.5，默认安装固定 rc.1。 保留三十二个旧宿主。rc.5 主要变更搜索路由；Explain 不接管主 Agent 或搜索提供方。

### M47 已验证的 0.2.2-rc.4（2026-11-18）

[官方 rc.4](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.2-rc.4) 固定源码 `3f321d32bfe382212a8ed8785c1d47a5a300aa23`。CLI npm latest 为 rc.1，next 为 rc.4，alpha 为 alpha.3。store 自身的 latest 为 0.1.2-alpha.2，next 为 rc.4，alpha 为 alpha.3。开发 SDK 固定 rc.4，默认安装固定 rc.1。 保留全部三十一个旧宿主。

### M46 已验证的 0.2.2-rc.3（2026-11-14）

[官方 rc.3](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.2-rc.3) 固定源码 `38a6a5c965aa99ab525161efb7cc5cf1fe62fced`。CLI npm latest 为 rc.1，next 为 rc.3，alpha 为 alpha.3。store 自身的 latest 为 0.1.2-alpha.2，next 为 rc.3，alpha 为 alpha.3。开发 SDK 固定 rc.3；默认安装固定 rc.1，next 安装固定 rc.3。保留全部三十个旧宿主，包括 rc.2。

### M45 已验证的 0.2.2-rc.2（2026-11-13）

[官方 rc.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.2-rc.2) 固定源码 `ddac96760b6edf8fa0fe17cbdcf0b512f4c12b2c`。CLI npm `latest=0.2.2-rc.1`、`next=0.2.2-rc.2`、`alpha=0.2.2-alpha.3`；store 自身的 latest 仍是 `0.1.2-alpha.2`，next 与 alpha 分别为 rc.2 和 alpha.3。默认安装固定 rc.1，next 单独固定 rc.2，保留 rc.5 回退和全部二十九个旧宿主。

开发 SDK 固定 rc.2、Cordis 4.1.0 和 Schemastery 3.19.0，显式满足新版 LLM 的 dsh-error 开发 peer；旧宿主的源码链接不要求该新包。最小 npm 安装可复现 rc.2 store 缺少 Zustand，因此仅追加该版本的 Immer/Zustand 修复。发布依赖、固定源码及同一包的验收见[验收矩阵](./ACCEPTANCE.md#m45dsh-022-rc22026-11-13)。

### M44 默认渠道更新（2026-11-06）

CLI npm `latest=next=0.2.2-rc.1`，`alpha=0.2.2-alpha.3`；store 仍独立为 `latest=0.1.2-alpha.2`、`next=0.2.2-rc.1`、`alpha=0.2.2-alpha.3`。此次只有 CLI latest 从 rc.5 升至已验证的 rc.1，其余四十组已跟踪包标签不变。latest、next 与固定 rc.1 的 tarball/integrity 一致；官方 tag 仍固定 `66491b05e3f05ad35bcdd4f6cd7ed26041d9e3db`，没有新增源码发布。

M44 将默认安装命令固定为 0.2.2-rc.1（Node >=24.9），保留 rc.5 回退、alpha.3 和全部二十九个宿主。SDK、依赖、锁文件、精确 store 修复、引擎、共享清单、CI、源码和测试均不改。固定源码、108 项测试、8 Web / 3 M6 的本地证据保持 M43 的 2026-11-05 日期；本轮只验证冻结安装、兼容一致性、构建、实际包及当前提交/main CI、不可变安装和产物一致性，结果随 PR 保存，不重复完整本地宿主矩阵。

没有新 Explain 发布标签、真实 provider、账号模型、Desktop、CUA、插件更新流程或 Session 降级验收。SQLite schema 4、backup v3 和旧 golden 保持不变。

### M43 已验证的 0.2.2-rc.1（2026-11-05）

CLI npm `latest=0.2.1-rc.5`、`next=0.2.2-rc.1`、`alpha=0.2.2-alpha.3`；store 独立 `latest=0.1.2-alpha.2`、`next=0.2.2-rc.1`、`alpha=0.2.2-alpha.3`。官方 [rc.1 Release](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.2-rc.1) 于 2026-11-04 13:07:14 UTC 发布，tag 直接固定源码 `66491b05e3f05ad35bcdd4f6cd7ed26041d9e3db`。

M43 追加 0.2.2-rc.1，保留全部二十八个既有宿主及 SHA，扩至二十九版。开发 SDK 协调至 rc.1、Cordis 4.1.0 / Schemastery 3.19.0；peer、引擎、共享清单、CI 与锁文件同步。官方源码相对 alpha.3 的 387 处变化均为 package.json 版本清单，不据此跳过新宿主验证。原始 rc.1 store 最小安装后仍缺少 Zustand，仅追加该精确版本补丁，保留二十四版旧修复。

发布依赖冻结安装、类型、108 项测试、构建、实际 pack，以及固定源码构建、链接、类型、108 项测试与同一发布包的 8 Web / 3 M6 通过。生产源码和测试不变；与 M42 包比较，Host / Client bundle 字节相同，两份 TypeRT 各仅一行依赖路径注释变化。SQLite schema 4、backup v3、旧 golden 不变；旧宿主的本地证据保留原日期，由当前提交 / main 的完整 CI 矩阵复核，证据随 PR 保存。

rc.1、alpha.3 与 alpha.2 均要求 Node >=24.9，旧宿主要求保留。默认继续固定 rc.5；next 固定 rc.1，alpha 固定 alpha.3，不使用浮动渠道替代已验证命令。没有新 Explain 标签、真实 provider、账号模型、Desktop、CUA、插件更新流程或 Session 降级验收。M42 的首轮 M6 超时及其独立复检保留原记录，不由本轮覆盖。

### M42 已验证的 alpha.3（2026-11-04）

CLI npm `latest=next=0.2.1-rc.5`、`alpha=0.2.2-alpha.3`；store 独立 `latest=0.1.2-alpha.2`、`next=0.2.1-rc.5`、`alpha=0.2.2-alpha.3`。官方 [alpha.3 Release](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.2-alpha.3) 于 2026-11-03 07:56:48 UTC 发布，tag 直接固定源码 `05b1cae8db6e674c5685101494d4eec24652424a`。

M42 追加 alpha.3，保留全部二十七个既有源码宿主及 SHA，扩至二十八版。开发发布依赖协调至 alpha.3、Cordis 4.0.6-alpha.2 / Schemastery 3.18.6-alpha.2；peer、引擎、共享清单、CI 和锁文件同步。原始 alpha.3 store 在协调 Cordis 下最小安装后仍缺少 Zustand，仅追加该精确版本补丁，保留二十三版旧修复。

新版 LLM 要求请求生产者声明用途键；Explain 在公开类型模块中声明既有 compaction 用途，辅助压缩的请求内容与运行时分流不变。固定源码下的发布依赖、类型、108 项测试、同一 tarball 的 8 Web / 3 M6 和当前提交 / main 完整矩阵证据见 [M42 验收](./ACCEPTANCE.md)。锁文件重新解析后客户端 Zod 从 4.6.5 到 4.6.7，Host bundle 字节不变，两份 TypeRT 产物只变更依赖路径注释；客户端包已重新构建和验证，不把它称为字节不变。旧 golden、SQLite schema 4 和 backup v3 不变。

alpha.3 与 alpha.2 都要求 Node >=24.9，旧宿主要求保留。当前默认仍固定已验证 rc.5，旧 alpha.2 继续支持。没有新 Explain 发布标签、真实 provider、账号模型、Desktop 或 Session 降级验收。先前宿主的本地验收保持原日期。

### M39 已验证的 rc.4 / alpha.2（2026-10-29）

官方已于 2026-10-28 02:49:58 UTC 发布 [0.2.1-rc.4](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.1-rc.4)，tag 直接固定源码 `504a01a9578abc2c6f1fb896b1dc322c9fe24f66`；02:50:54 UTC 发布 [0.2.2-alpha.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.2-alpha.2)，tag 直接固定源码 `f3803c96974ad4a94195fb97e5c637e9c2a3afe3`。M37 / M38 的源码缺失记录保留其原检查时间；本轮以已补齐的精确 tag 完成验收。

2026-10-29 核对 CLI npm `latest=0.2.1-rc.2`、`next=0.2.1-rc.4`、`alpha=0.2.2-alpha.2`；store 独立标签为 `latest=0.1.2-alpha.2`、`next=0.2.1-rc.4`、`alpha=0.2.2-alpha.2`。开发发布包固定 alpha.2，协调 Cordis `4.0.6-alpha.1`、Schemastery `3.18.6-alpha.1` 与锁文件；rc.4 发布依赖另在临时独立 profile 固定 Cordis `4.0.5`、Schemastery `3.18.5` 验证。两组发布依赖均通过 frozen install、兼容一致性、类型检查、108 项测试、构建与实际 pack。实际分发和两个新源码宿主验收统一使用 alpha.2 发布依赖构建的同一 tarball。

两版固定源码各完成 frozen install 与完整 build；源码链接、类型检查、108 项测试、8 个 Web 场景和 3 个 M6 场景通过。保留全部二十四个旧宿主、SHA 与夹具能力，扩至二十六版。alpha.2 的历史分页请求允许省略 `throughSeq`，响应增加固定读取切面 `cursor`；Explain 仍显式固定 `throughSeq`，业务代码不变，测试夹具补齐新响应并继续确认读取范围不会随会话增长。Host / Client bundle 字节不变，两份 TypeRT 产物仅有一行依赖版本路径注释不同。旧 golden、SQLite schema 4、backup v3 与 Explain 标签不变。

官方 alpha.2 兼容检查器接受全部二十六版，拒绝未验收的 0.2.2-alpha.3，无版本豁免。alpha.2 宿主要求 Node.js 24.9 或更高版本，本轮使用 24.20.0；rc.4 及旧宿主保留原要求。当前提交完整矩阵、不可变安装与合并证据随 PR / main run 保存，见 [M39](./ACCEPTANCE.md)。没有真实 provider、账号模型、Desktop、CUA、新增插件更新功能或 Session 降级验收。

## 已验证版本

M29（2026-10-09）保留当时十七个版本与 SHA，并增加兼容一致性门禁；当前测试扩至 108 项，表内 90 项为既有兼容里程碑的验收记录。共享清单为 [dsh-hosts.json](../scripts/dsh-hosts.json)，`pnpm compat:check` 核对 CI 精确 SHA、`engines.dsh`、peer 范围、协调开发依赖和表内 Web/M6 夹具能力；源码链接与组装夹具从该清单读取版本能力，拒绝未知宿主。新支持版本仍须实际验收，不能只改清单扩大承诺。

| 来源 | 版本 | 精确提交 | 验证范围 |
|---|---|---|---|
| 先前 CLI npm latest 配套 API 发布包 | `0.2.1-rc.2` | 2026-10-18 发布包验证 | frozen install、类型检查、108 项单元/集成测试、生产构建、实际 pack |
| 先前 CLI npm latest / next 配套 API 发布包 | `0.2.1-rc.5` | 独立发布依赖 profile | frozen install、类型检查、108 项测试、构建、实际 pack |
| 先前 CLI npm next 配套 API 发布包 | `0.2.1-rc.4` | 独立发布依赖 profile | frozen install、类型检查、108 项测试、构建、实际 pack |
| 先前 CLI npm alpha 配套 API 发布包 | `0.2.2-alpha.2` | 开发依赖与锁文件 | frozen install、类型检查、108 项测试、构建、实际 pack |
| 先前 CLI npm alpha 配套 API 发布包 | `0.2.2-alpha.3` | 开发依赖与锁文件 | frozen install、类型检查、108 项测试、构建、实际 pack |
| 先前 CLI npm latest 配套 API 发布包 | `0.2.2-rc.1` | 2026-11-05 发布依赖验收 | frozen install、类型检查、108 项测试、构建、实际 pack |
| 先前 CLI npm next 配套 API 发布包 | `0.2.2-rc.2` | 2026-11-13 发布依赖验收 | frozen install、类型检查、108 项测试、构建、实际 pack |
| 先前 CLI npm next 配套 API 发布包 | `0.2.2-rc.3` | 2026-11-14 发布依赖验收 | frozen install、类型检查、108 项测试、构建、实际 pack |
| 先前 CLI npm next 配套 API 发布包 | `0.2.2-rc.4` | 2026-11-18 发布依赖验收 | frozen install、类型检查、108 项测试、构建、实际 pack |
| CLI npm alpha 配套 API 发布包 | `0.2.3-alpha.2` | 开发依赖与锁文件 | frozen install、类型检查、109 项测试、构建、实际 pack；alpha.1 未纳入支持，失败单列于 M49 |
| 先前 CLI npm latest 配套 API 发布包 | `0.2.2-rc.5` | 2026-11-19 发布依赖验收 | frozen install、类型检查、108 项测试、构建、实际 pack |
| 先前 CLI npm next 配套 API 发布包 | `0.3.0-rc.1` | 2026-12-13 发布依赖验收 | 冻结安装、类型检查、109 项测试、构建、实际 tarball |
| 先前 CLI npm latest / next 配套 API 发布包 | `0.3.0-rc.2` | 2026-12-15 发布依赖验收 | 冻结安装、类型检查、109 项测试、构建、实际 tarball |
| 先前 CLI npm latest 配套 API 发布包 | `0.3.0-rc.3` | 2026-12-17 发布依赖验收 | 冻结安装、类型检查、109 项测试、构建、实际 tarball |
| CLI npm latest / next 配套 API 发布包 | `0.3.0-rc.4` | 开发依赖与锁文件 | 冻结安装、类型检查、109 项测试、构建、实际 tarball |
| 先前 CLI npm next 配套 API 发布包 | `0.2.1-rc.3` | 发布包安装与锁文件 | frozen install、类型检查、108 项单元/集成测试、生产构建、实际 pack |
| 先前 CLI npm alpha 配套 API 发布包 | `0.2.1-alpha.5` | 发布包安装与锁文件 | frozen install、类型检查、108 项单元/集成测试、生产构建、实际 pack |
| 先前 CLI npm alpha 配套 API 发布包 | `0.2.1-alpha.4` | 2026-10-16 发布包验证 | frozen install、类型检查、108 项单元/集成测试、生产构建、实际 pack |
| 先前 CLI npm alpha 配套 API 发布包 | `0.2.1-alpha.3` | 2026-10-15 发布包验证 | frozen install、类型检查、106 项单元/集成测试、生产构建、实际 pack |
| 先前 CLI npm alpha 配套 API 发布包 | `0.2.1-alpha.2` | 2026-10-10 发布包验证 | frozen install、类型检查、106 项单元/集成测试、生产构建、实际 pack |
| 先前 CLI npm alpha 配套 API 发布包 | `0.2.1-alpha.1` | 2026-10-04 发布包验证 | frozen install、类型检查、90 项单元/集成测试、生产构建、实际 pack |
| 先前 CLI npm latest 配套 API 发布包 | `0.2.0-rc.2` | 2026-09-30 发布包验证 | frozen install、类型检查、90 项单元/集成测试、生产构建、实际 pack |
| 先前 CLI npm latest 配套 API 发布包 | `0.1.7-rc.2` | 2026-09-25 发布包验证 | 类型检查、90 项单元/集成测试、生产构建、实际 pack |
| DSH 0.1.2-rc.1 源码 | `0.1.2-rc.1` | `a66e4702047846cdaa10c66c9d3df3951f5ea70d` | 类型检查、90 项测试、7 个 Web 场景、3 个 M6 场景 |
| DSH alpha.1 源码 | `0.1.3-alpha.1` | `d347e703908d0406b7a7ef80e3a0e594d86b2215` | 类型检查、90 项测试、7 个 Web 场景、3 个 M6 场景 |
| DSH alpha.2 源码 | `0.1.3-alpha.2` | `82a5fd61a7cf5c293cec4bdff68f455398d685e9` | 类型检查、90 项测试、7 个 Web 场景、3 个 M6 场景 |
| DSH 0.1.5-alpha.1 源码 | `0.1.5-alpha.1` | `5dda764ed3aa172535a7967b06ff95d9cbfe536a` | 类型检查、90 项测试、7 个 Web 场景、3 个 M6 场景 |
| DSH 0.1.5-alpha.2 源码 | `0.1.5-alpha.2` | `b2e3b2a0125854567a4a5fcba75782e42fe84901` | 类型检查、90 项测试、7 个 Web 场景、3 个 M6 场景 |
| DSH 0.1.5-rc.1 源码 | `0.1.5-rc.1` | `183f08e9c6dde7e36cd2318eaee70b0da08fb35e` | 类型检查、90 项测试、7 个 Web 场景、3 个 M6 场景 |
| DSH 0.1.5-rc.2 源码 | `0.1.5-rc.2` | `fb2c4b9e698e30edb738bca4cf0618587db7d203` | 类型检查、90 项测试、7 个 Web 场景、3 个 M6 场景 |
| DSH 0.1.5-rc.3 源码 | `0.1.5-rc.3` | `a4c74a91e06b00fe0b0937bde982170c526cc842` | 类型检查、90 项测试、7 个 Web 场景、3 个 M6 场景 |
| DSH 0.1.6-alpha.1 源码 | `0.1.6-alpha.1` | `0a15e36e7f82b6ed45af6fa9759f29b40dcd965d` | 类型检查、90 项测试、7 个 Web 场景、3 个 M6 场景 |
| DSH 0.1.6-alpha.2 源码 | `0.1.6-alpha.2` | `ddefc45fbc7f8e46dd73185e68295696d1297887` | 类型检查、90 项测试、7 个 Web 场景、3 个 M6 场景（含实时停用/启用） |
| DSH 0.1.7-alpha.1 源码 | `0.1.7-alpha.1` | `c36a83ff6bb95e3f82cf79f9be7c724270a8aa61` | 类型检查、90 项测试、8 个 Web 场景、3 个 M6 场景 |
| DSH 0.1.7-alpha.2 源码 | `0.1.7-alpha.2` | `00102833dfaee1da9f48a3a8eae9d34005a75218` | 类型检查、90 项测试、8 个 Web 场景、3 个 M6 场景 |
| DSH 0.1.7-rc.1 源码 | `0.1.7-rc.1` | `46a7f68b0922371ce7144b668b90e377d8e799f4` | 类型检查、90 项测试、8 个 Web 场景、3 个 M6 场景 |
| DSH 0.1.7-rc.2 源码 | `0.1.7-rc.2` | `477b4f420553e8a52c2fbccc464d7561b239c443` | 类型检查、90 项测试、8 个 Web 场景、3 个 M6 场景 |
| DSH 0.2.0-rc.1 源码 | `0.2.0-rc.1` | `4878cdabd87d4041bdaff61d04c966883b9fd07a` | 类型检查、90 项测试、8 个 Web 场景、3 个 M6 场景 |
| DSH 0.2.0-rc.2 源码 | `0.2.0-rc.2` | `639ed015397290b3745d163aafe02ffee4aa3f84` | 类型检查、90 项测试、8 个 Web 场景、3 个 M6 场景 |
| DSH 0.2.1-alpha.1 源码 | `0.2.1-alpha.1` | `5badb15009ae1756c3afe0ae0cef1faafc290ccc` | 类型检查、90 项测试、8 个 Web 场景、3 个 M6 场景 |
| 先前 DSH 源码发布 | `0.2.1-alpha.2` | `d743267388641bc76f17c45ce8b4c231aed1d32c` | 类型检查、106 项测试、8 个 Web 场景、3 个 M6 场景 |
| 先前 DSH 源码发布 | `0.2.1-alpha.3` | `2fbf4359b82fb94c03dcce0b831660d87f12ea5c` | 类型检查、106 项测试、8 个 Web 场景、3 个 M6 场景 |
| 先前 DSH 源码发布 | `0.2.1-alpha.4` | `86a402200d95fecef4529d969836f1fe13c6cb0d` | 类型检查、108 项测试、8 个 Web 场景、3 个 M6 场景 |
| 先前 CLI npm alpha 对应源码 | `0.2.1-alpha.5` | `1517a4dbca0a2789ff1d41ba439600f8547d23fa` | 类型检查、108 项测试、8 个 Web 场景、3 个 M6 场景 |
| DSH 0.2.1-rc.1 源码 | `0.2.1-rc.1` | `1600d8a1e140dcde43a1a0941940a0480712c011` | 类型检查、108 项测试、8 个 Web 场景、3 个 M6 场景 |
| DSH 0.2.1-rc.2 源码 | `0.2.1-rc.2` | `687f282e8625c6b8d11ff58211a90524be2e4317` | 类型检查、108 项测试、8 个 Web 场景、3 个 M6 场景 |
| DSH 0.2.1-rc.3 源码 | `0.2.1-rc.3` | `1f81c047fc48fa190a683e469daa699857e9afe8` | 类型检查、108 项测试、8 个 Web 场景、3 个 M6 场景 |
| DSH 0.2.1-rc.4 源码 | `0.2.1-rc.4` | `504a01a9578abc2c6f1fb896b1dc322c9fe24f66` | 类型检查、108 项测试、8 个 Web 场景、3 个 M6 场景 |
| DSH 0.2.1-rc.5 源码 | `0.2.1-rc.5` | `b830ec950faba0a46dda564be3e2d854afed94f1` | 类型检查、108 项测试、8 个 Web 场景、3 个 M6 场景 |
| DSH 0.2.2-alpha.2 源码 | `0.2.2-alpha.2` | `f3803c96974ad4a94195fb97e5c637e9c2a3afe3` | 类型检查、108 项测试、8 个 Web 场景、3 个 M6 场景 |
| DSH 0.2.2-alpha.3 源码 | `0.2.2-alpha.3` | `05b1cae8db6e674c5685101494d4eec24652424a` | 类型检查、108 项测试、8 个 Web 场景、3 个 M6 场景 |
| DSH 0.2.2-rc.1 源码 | `0.2.2-rc.1` | `66491b05e3f05ad35bcdd4f6cd7ed26041d9e3db` | 类型检查、108 项测试、8 个 Web 场景、3 个 M6 场景 |
| DSH 0.2.2-rc.2 源码 | `0.2.2-rc.2` | `ddac96760b6edf8fa0fe17cbdcf0b512f4c12b2c` | 类型检查、108 项测试、8 个 Web 场景、3 个 M6 场景 |
| DSH 0.2.2-rc.3 源码 | `0.2.2-rc.3` | `38a6a5c965aa99ab525161efb7cc5cf1fe62fced` | 类型检查、108 项测试、8 个 Web 场景、3 个 M6 场景 |
| DSH 0.2.2-rc.4 源码 | `0.2.2-rc.4` | `3f321d32bfe382212a8ed8785c1d47a5a300aa23` | 类型检查、108 项测试、8 个 Web 场景、3 个 M6 场景 |
| DSH 0.2.2-rc.5 源码 | `0.2.2-rc.5` | `9c2670d3bce5275e0d1610272958121af87787bb` | 类型检查、108 项测试、8 个 Web 场景、3 个 M6 场景 |
| 官方精确源码 | `0.2.3-alpha.2` | `4b399c39a6d1479cd84ca591b4d7c88e24d38a96` | 类型检查、109 项测试、8 个 Web 场景、3 个 M6 场景 |
| 官方精确源码 | `0.2.3-alpha.3` | `841f76d3c51966375ebed9b25512ebce4ac02079` | 类型检查、109 项测试、8 个 Web 场景、3 个 M6 场景 |
| 官方精确源码 | `0.2.3-alpha.4` | `da0d9842537f4ce472691d53ad9467eaa5a0b0a8` | 类型检查、109 项测试、8 个 Web 场景、3 个 M6 场景 |
| 官方精确源码 | `0.3.0-alpha.1` | `741a7ae1a55f760398cf93ae3fd9dbd97cb07e90` | 类型检查、109 项测试、8 个 Web 场景、3 个 M6 场景 |
| 官方精确源码 | `0.3.0-rc.1` | `bb6cdc38265d7e445b9ae6e18ff025cc918a9b87` | 类型检查、109 项测试、8 个 Web 场景、3 个 M6 场景 |
| 官方精确源码 | `0.3.0-rc.2` | `3c8592f5417a5cb74e52832ac656260f3a3b58ee` | 类型检查、109 项测试、8 个 Web 场景、3 个 M6 场景 |
| 官方精确源码 | `0.3.0-rc.3` | `181d6850adc0aee018af2e4d66def7f42f23e3be` | 类型检查、109 项测试、8 个 Web 场景、3 个 M6 场景 |
| 官方精确源码 | `0.3.0-rc.4` | `22a53e17f6b4c38096bfa655da76c46f2f9887b3` | 类型检查、109 项测试、8 个 Web 场景、3 个 M6 场景 |

[官方 0.2.1-rc.3](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.1-rc.3) 于 2026-10-23 15:26:39 UTC 发布，tag 直接固定源码 `1f81c047fc48fa190a683e469daa699857e9afe8`。2026-10-24 核对 CLI npm `latest=0.2.1-rc.2`、`next=0.2.1-rc.3`、`alpha=0.2.1-alpha.5`；store 自身为 `latest=0.1.2-alpha.2`、`next=0.2.1-rc.3`、`alpha=0.2.1-alpha.5`。M36 固定 rc.3 开发发布包，协调锁文件、精确 peer、引擎、清单和 CI，保留全部二十三个旧宿主并扩至二十四版。新的 More 菜单与草稿选项不要求 Explain 改用新接口；原始 store 仍可复现缺失 Zustand，因此只追加 rc.3 精确补丁。业务源码、Host/Client bundle、旧 golden、SQLite schema 4 与 backup v3 不变；TypeRT 产物重新生成。发布包及固定源码验收见 [M36](./ACCEPTANCE.md)，新 Explain 标签、真实 provider、账号模型、Desktop 与 Session 降级不在本轮范围。

2026-10-20 核对 CLI npm `latest` 已从 `0.2.0-rc.2` 改指 `0.2.1-rc.2`，与 `next` 相同；`alpha` 仍为 `0.2.1-alpha.5`。`@deepseek-ai/dsh@latest` 与固定 `0.2.1-rc.2` 的版本、tarball URL、integrity 和 shasum 一致，官方 rc.2 tag 仍直接固定源码 `687f282e8625c6b8d11ff58211a90524be2e4317`。store 自身的独立标签仍为 `latest=0.1.2-alpha.2`、`next=0.2.1-rc.2`、`alpha=0.2.1-alpha.5`。M35 更新当前安装说明和渠道标注，继续固定安装 rc.2，完整保留二十三个已验收源码宿主（含 0.2.0-rc.2）、peer、`engines.dsh`、开发依赖、锁文件和精确 store 补丁。M34 的运行时兼容证据保持原日期，当前提交 CI 与不可变安装结果随本轮 PR 保存；没有新增 Explain 发布标签。

[官方 0.2.1-rc.1](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.1-rc.1) 与 [rc.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.1-rc.2) 分别于 2026-10-17 05:22:10 / 08:16:33 UTC 发布，直接 tag SHA 见表。2026-10-18 核对 CLI npm `latest=0.2.0-rc.2`、`next=0.2.1-rc.2`、`alpha=0.2.1-alpha.5`；store 独立标签为 `latest=0.1.2-alpha.2`、`next=0.2.1-rc.2`、`alpha=0.2.1-alpha.5`。M34 协调 rc.2 发布 API、Cordis `4.0.5`、Schemastery `3.18.5`、锁文件、精确 peer、`engines.dsh`、共享清单与 CI，保留全部二十一个旧宿主并扩至二十三版。Explain 消费的 Session 分页、LLM 与 TypeRT 接口源码没有变化；新增模型及 Search/Fetch API 的实际调用不在本轮无密钥验收范围。发布包与两个精确源码宿主的实际结果见 [M34](./ACCEPTANCE.md)。

[官方 0.2.1-alpha.5](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.1-alpha.5) 于 2026-10-16 12:23:28 UTC 发布，tag 直接固定提交 `1517a4dbca0a2789ff1d41ba439600f8547d23fa`。2026-10-17 核对 CLI npm `alpha=0.2.1-alpha.5`、`latest=next=0.2.0-rc.2`；store 自身 `alpha=0.2.1-alpha.5`、`next=0.2.0-rc.2`、`latest=0.1.2-alpha.2`。M33 更新配套 API、锁文件、精确 peer、`engines.dsh` 与 CI，新增第二十一个固定宿主并保留全部二十版旧宿主。Explain 不使用新增的 `conversation.input.model.label` Slot，现有业务接口与 TypeRT 生成方式保持不变；Cordis/Schemastery 固定源码版本仍沿用 M32。实际验收见 [M33](./ACCEPTANCE.md)，无真实 provider、账号模型或 Desktop 验收。

[官方 0.2.1-alpha.4](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.1-alpha.4) 于 2026-10-15 13:40:02 UTC 发布，tag 直接固定提交 `86a402200d95fecef4529d969836f1fe13c6cb0d`。2026-10-16 核对 CLI npm `alpha=0.2.1-alpha.4`、`latest=next=0.2.0-rc.2`；store 自身 `alpha=0.2.1-alpha.4`、`next=0.2.0-rc.2`、`latest=0.1.2-alpha.2`。M32 更新配套发布包、锁文件、精确 peer 和 CI，增加第二十个固定宿主，保留全部十九版旧宿主。新版安装与启动优先检查 `engines.dsh`；Explain 显式枚举清单中二十个精确版本，兼容一致性检查拒绝遗漏和未验收版本。此前 peer 范围仍保留，旧宿主可继续加载。Cordis/Schemastery 和业务逻辑沿用 M31；无真实 provider、账号模型或 Desktop 验收。见 [M32 验收](./ACCEPTANCE.md)。

[官方 0.2.1-alpha.3](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.1-alpha.3) 于 2026-10-14 13:32:15 UTC 发布，tag 直接指向提交 `2fbf4359b82fb94c03dcce0b831660d87f12ea5c`。2026-10-15 核对 CLI npm `alpha=0.2.1-alpha.3`、`latest=next=0.2.0-rc.2`；store 的独立标签为 `latest=0.1.2-alpha.2`、`next=0.2.0-rc.2`、`alpha=0.2.1-alpha.3`。M31 协调新 API 与 Cordis/Schemastery 预发布依赖、锁文件、精确 peer 和 CI，新增第十九个固定宿主并保留全部十八版旧宿主。TypeRT 生成临时工作区保留完整协议声明与扩展类型归属，官方 Remote helper 随产物打包以支持旧宿主；夹具按清单适配首次启动选择页和账号菜单。发布包与源码验收结果见 [M31](./ACCEPTANCE.md)；无密钥验证不表示真实 provider、账号模型或 Desktop 已验收。

[官方 0.2.1-alpha.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.1-alpha.2) 于 2026-10-09 11:09:26 UTC 发布；annotated tag `6851e496285b2c9670066fdd142e7e46da586649` 解析到提交 `d743267388641bc76f17c45ce8b4c231aed1d32c`。2026-10-10 核对 CLI npm `alpha=0.2.1-alpha.2`，`latest=next=0.2.0-rc.2`；store 自身的 `latest` 仍为 `0.1.2-alpha.2`，其 `alpha/next` 分别为 `0.2.1-alpha.2` / `0.2.0-rc.2`。M30 协调开发依赖、锁文件、精确 peer、共享清单与 CI，扩至十八个宿主，保留此前十七版。新增 Session plugin records 与 LLM `prepareCall` 的可选第三参数不需要 Explain 改用新接口；Explain 继续经异步 page 读取来源并使用自己的辅助路由，不写主 Session 插件状态。本地发布包及固定源码验证见 [M30](./ACCEPTANCE.md)，不证明真实模型、账号或桌面端可用性。

[官方 0.2.1-alpha.1](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.1-alpha.1) 于 2026-10-03 06:42:19 UTC 发布，精确 tag 为上表 SHA。2026-10-04 核对：`@deepseek-ai/dsh` 的 npm `alpha` 指向 `0.2.1-alpha.1`，`latest` 与 `next` 仍指向 `0.2.0-rc.2`；各 API 包的 dist-tag 独立。M28 当时固定 alpha.1 配套 API 发布包，peer 声明扩至十七个宿主版本，保留此前十六版。新版移除运行时 invariant 插件及 `./invariant` 导出，并拆分输入区统计入口；Explain 不使用这些入口，因此无须改动业务逻辑，但要移除不再发布的 `dsh-invariants` 开发依赖，更新 Cordis/Schemastery 预发布依赖、锁文件及组装矩阵。本地无密钥验证见 [M28](./ACCEPTANCE.md)，不证明真实模型路由。此前 rc.2 的验证与差异见 [M27](./ACCEPTANCE.md)。

0.1.7-rc.2 的宿主设置页新增 DeepSeek Account provider 选项；两个 0.2.0 候选版均保留该无密钥界面选项，复用对应设置快照，不据此声称账号模型实际调用已验收。新宿主在侧边栏把无标题 Session 显示为「未命名」，组装测试按固定 Session ID 定位；旧宿主仍使用原定位方式。

### 0.1.7：设置迁移与 Session V4

新宿主移除 `settings.installSection`，Explain 在 Config 中声明可实时更新的字段，按当前 Loader entry id 保存到 profile patch，并通过 volatile-update 同步调度器。旧宿主继续使用原 settings namespace。存储路径始终不是可实时编辑字段。

首次进入新宿主时，Explain 从宿主的 `settings.yaml` 或保留的 `settings.yaml.imported` 中提取自己的旧 section，忽略其他插件和存储字段；已有 profile 显式设置优先。成功后在 profile 目录写入 `.dsh-explain-settings-migrated`，避免以后清空设置时再次导入旧值。源文件不被修改；失败保留源文件且不写完成标记，日志提示迁移未完成。不同 profile 各自迁移；共享学习 SQLite 的单实例租约不变。

Session V4 的工具结果采用平铺 tool-role 消息，旧版嵌套 tool-result 仍能读取。辅助请求声明 Explain 自己的消息来源，系统提示词由宿主构造函数生成；不进入主 Agent，也不读取仅存在于自定义事件中的附件。来源隔离测试在宿主真实 Session 上确认系统提示词、reasoning 和合成上下文不进入 capsule，主会话消息保持不变。快捷入口同时接受新版 Regular 图标和旧版图标。

TypeRT 0.1.7 把 RPC 校验器从 `schema` 改为惰性的 `create()`；构建时为生成的 Host / Remote 产物补充两种访问入口，共用同一校验器，新宿主仍保持惰性初始化。CI 先以 npm 锁定依赖构建一份 tarball，再让十七个固定宿主的 Web / M6 测试安装同一产物，防止每个宿主分别构建时掩盖旧版本加载失败。

0.1.7 的官方 DeepSeek 适配器仅支持 Messages API，旧适配器配置需遵循宿主发布说明迁移。此次无密钥验证不证明真实 provider 可用性；之前的 deepseek-flash 验收仅属于 0.1.6-alpha.1。

### 客户端 Session 与实时卸载

0.1.6-alpha.2 将客户端来源导航从 `sessions.open()` 移至 `uiWorkspace.openSession()`，Session slot 注入目标从 id 变为持有具体 generation 的 reference。Explain 在新版使用工作区导航，并从 slot reference 的 binding 获取输入框作用域；旧版继续使用 id 与原导航。已释放 reference 的延迟点击不会创建新的引用或写入别的输入框，已有草稿和忙碌状态继续受保护。

M6 在 `0.1.6-alpha.2` 的插件管理页实际停用、重新启用 Explain，检查样式、学习入口和快捷操作卸载及单份恢复，再读取恢复后的学习状态；同时保留所有宿主的 CLI 移除/重新安装检查。宿主 runtime disposer、SQLite 关闭和客户端 long-poll 清理沿用原有生命周期。学习 SQLite 仍为 schema 4，导出仍为 backup v3。

新版默认模型列表移除了 V4 Flash 与 V4 Flash Vision Exp。Explain 继续使用用户明确配置的辅助路由；9 月 15 日的真实 deepseek-flash 验收只归属于当时的 0.1.6-alpha.1，不作为新版模型可用性证明。本轮使用无密钥夹具。

### 异步 Session 历史读取

Explain 的来源观察和手动来源定位已迁移至公开的 `sessionController.page()`，生产代码不再调用 `snapshotEvents()`、`eventAt()` 或 `ownEvents()`。每次读取固定 `throughSeq`，以 `beforeSeq` 逆序分页（每页最多 16 条逻辑消息），只物化目标回合；不建立完整历史副本。该分页契约在表中十个宿主上均可用，旧宿主的打包 stream chunk 记录仅参与游标推进，不进入来源正文。

分页读取支持 AbortSignal；收到取消后的页面不会参与捕获。自动观察与手动命令在等待历史后检查 runtime generation，关闭学习、清空数据或更换模型期间的旧请求不能重新入队。系统提示词、reasoning 和合成用户上下文继续排除，主 Session 消息保持不变。宿主内部如何加载或缓存历史由 DSH 负责，这次迁移不表示上游已完成全部内存优化。上游决定见[弃用说明](https://github.com/deepseek-ai/deepseek-harness/blob/0a15e36e7f82b6ed45af6fa9759f29b40dcd965d/.agents/notes/implemented/architecture/2026-09-09-deprecate-synchronous-session-event-reads.md)。

## 发布包依赖修复

`dsh-client-store` 在 `0.1.5-alpha.2`、`0.1.5-rc.1`、`0.1.5-rc.2`、`0.1.6-alpha.1`、`0.1.6-alpha.2`、`0.1.5-rc.3`、`0.1.7-alpha.1`、`0.1.7-alpha.2`、`0.1.7-rc.1`、`0.1.7-rc.2`、`0.2.0-rc.1` 和 `0.2.0-rc.2`、`0.2.1-alpha.1`、`0.2.1-alpha.2` 的产物中仍导入 Zustand/Immer，但 manifest 仅将两者列为 devDependencies。9 月 18 日安装未添加本轮补丁的 `0.1.6-alpha.2` 仍报 `ERR_MODULE_NOT_FOUND: zustand`。9 月 22 日独立导入 0.1.7-alpha.1 原始 tarball 同样报 `ERR_MODULE_NOT_FOUND: zustand`。9 月 23 日独立导入 rc.3 与 alpha.2 原始 tarball 同样报错；9 月 24 日独立导入 rc.1 原始 tarball 仍报同一缺失；9 月 25 日独立导入 rc.2 原始 tarball 也报同一错误；9 月 29 日独立安装并导入 `0.2.0-rc.1` 原始发布包仍报 `ERR_MODULE_NOT_FOUND: zustand`；9 月 30 日对 `0.2.0-rc.2` 原始发布包同样复现；10 月 4 日最小 npm 安装并导入 `0.2.1-alpha.1` 原始发布包仍报同一错误。10 月 10 日对 `0.2.1-alpha.2` 原始发布包最小 npm 安装成功，独立导入仍报 `ERR_MODULE_NOT_FOUND: zustand`；其 manifest 仅在 devDependencies 声明 `immer: ^10.1.1` 和 `zustand: ~4.5.7`。此前 `0.1.5-alpha.1` 对照导入成功，alpha.2 和两个 rc 的复现记录保留在 M16/M17。

2026-10-15 对 `0.2.1-alpha.3` 原始发布包最小 npm 安装成功，独立导入仍报 `ERR_MODULE_NOT_FOUND: zustand`；其 manifest 继续仅在 devDependencies 声明 `immer: ^10.1.1` 和 `zustand: ~4.5.7`。

2026-10-16 对 `0.2.1-alpha.4` 原始发布包最小 npm 安装成功，独立导入仍报 `ERR_MODULE_NOT_FOUND: zustand`；声明范围与 alpha.3 相同，新增此精确版本补丁。

2026-10-17 对 `0.2.1-alpha.5` 原始发布包最小 npm 安装成功，独立导入仍报 `ERR_MODULE_NOT_FOUND: zustand`；继续仅在 devDependencies 声明 `immer: ^10.1.1` / `zustand: ~4.5.7`，新增此精确版本补丁。

2026-10-18 对 `0.2.1-rc.1` 与 `0.2.1-rc.2` 分别最小 npm 安装成功，独立导入原始 store 发布包均报 `ERR_MODULE_NOT_FOUND: zustand`；仅在 devDependencies 声明 `immer: ^10.1.1` / `zustand: ~4.5.7`，分别新增精确版本补丁，十七版旧补丁保持不变。

2026-10-24 对 `0.2.1-rc.3` 最小 npm 安装成功，独立导入原始 store 发布包仍报 `ERR_MODULE_NOT_FOUND: zustand`；仅在 devDependencies 声明 `immer: ^10.1.1` / `zustand: ~4.5.7`，新增 rc.3 精确补丁，十九版旧补丁保持不变。

2026-10-29 在全新临时 npm 项目分别安装原始 rc.4 store / Cordis 4.0.5 和 alpha.2 store / Cordis 4.0.6-alpha.1，两组安装均成功，独立导入仍缺少 Zustand。只追加这两个精确版本的 `immer: ^10.1.1` / `zustand: ~4.5.7` 补丁，保留此前二十版修复。

2026-10-31 原始 rc.5 store / Cordis 4.0.5 最小安装成功，独立 import 仍缺少 Zustand，仅追加 rc.5 精确修复。

2026-11-04 在协调 Cordis 4.0.6-alpha.2 下复现原始 alpha.3 store 缺少 Zustand，追加精确补丁并保留二十三版旧修复。

2026-11-05 在协调 Cordis 4.1.0 下复现原始 0.2.2-rc.1 store 缺少 Zustand，追加精确补丁，保留二十四版旧修复。

`pnpm-workspace.yaml` 的 `packageExtensions` 只匹配二十九个已复现的受影响版本：此前十三版保留原依赖范围 `immer: ^10.1.1` 与 `zustand: ~4.4.7`，0.2.1-alpha.2 至 alpha.5、rc.1 至 rc.5 以及 0.2.2-alpha.2 / alpha.3 / rc.1 / rc.2 / rc.3 / rc.4 / rc.5 分别使用精确选择器补齐 `immer: ^10.1.1` 与 `zustand: ~4.5.7`，锁文件记录修复。0.2.1-alpha.2 配套发布包经 frozen install、类型检查、106 项测试、构建与实际 pack 通过；上游进展与更广的静态客户端打包问题见 [Discussion #6082](https://github.com/deepseek-ai/deepseek-harness/discussions/6082)。静态库产物保留 bare imports，而上游依赖门禁要求浏览器输入仅列为开发依赖，完整修复需要维护者统一产物与依赖规则。本项目只修复实际消费的 store；该配置作用于本仓库 pnpm 安装，不代表其他消费方或上游发布包已修复。

## 安装

2026-11-20 核对 CLI npm `latest=0.2.2-rc.5`、`next=0.2.2-rc.5`、`alpha=0.2.2-alpha.3`。默认固定已验证的 0.2.2-rc.5，需要 Node >=24.9：

```sh
npx @deepseek-ai/dsh@0.2.2-rc.5 plugin --profile web add github:yuezengwu/dsh-explain#main
npx @deepseek-ai/dsh@0.2.2-rc.5 --profile web
```

npm next 同为 0.2.2-rc.5；保留先前默认版 0.2.2-rc.1 回退（Node >=24.9）：

```sh
npx @deepseek-ai/dsh@0.2.2-rc.1 plugin --profile web add github:yuezengwu/dsh-explain#main
npx @deepseek-ai/dsh@0.2.2-rc.1 --profile web
```

保留先前默认版 0.2.1-rc.5 作为固定回退：

```sh
npx @deepseek-ai/dsh@0.2.1-rc.5 plugin --profile web add github:yuezengwu/dsh-explain#main
npx @deepseek-ai/dsh@0.2.1-rc.5 --profile web
```

先前已验证的候选版 rc.4 继续支持：

```sh
npx @deepseek-ai/dsh@0.2.1-rc.4 plugin --profile web add github:yuezengwu/dsh-explain#main
npx @deepseek-ai/dsh@0.2.1-rc.4 --profile web
```

已验证的 npm alpha 同样固定版本，需要 Node >=24.9：

```sh
npx @deepseek-ai/dsh@0.2.2-alpha.3 plugin --profile web add github:yuezengwu/dsh-explain#main
npx @deepseek-ai/dsh@0.2.2-alpha.3 --profile web
```

上述命令安装尚未发布新标签的 main。不可变安装请把 `#main` 换为对应已通过 CI 的合入提交完整 SHA。现有 [v0.3.1](https://github.com/yuezengwu/dsh-explain/releases/tag/v0.3.1) 仍限 DSH 0.1.6-alpha.2 或更早的表内宿主，不包含后续 0.1.7/0.2.0/0.2.1/0.2.2 适配；v0.3.0 范围截至 0.1.6-alpha.1。rc.2、alpha.2 和其余表内版本继续支持，可将两处 CLI pin 一起替换为相应精确版本。各版本独立验收不表示新版 Session 文件可以降级读取。

## 兼容实现

- V3 来源回归在真实 Session 中追加系统提示词，证明其不进入学习 capsule，来源结束坐标和主会话消息不变。合成旧 Web 日志保持先 `step/start`、再 `user/message` 的时间顺序，由官方 V0→V3 迁移器转换。
- Explain 只从 Session 对象读取身份、header 与 seq；历史数据通过异步 page API 获取，来源正文消费 settled 消息，不依赖 durable chunk 事件。
- 0.1.3-alpha.1/alpha.2 使用 Session format 2，0.1.5-alpha.1/alpha.2/rc.1/rc.2 与 0.1.6-alpha.1/alpha.2 使用 format 3。测试中的合成 settled assistant 事件补充 `stream: []`；旧版宿主兼容此额外字段。
- 真实 Web 夹具通过对应宿主自己的 `llm-replay` 解析和迁移旧日志。format 2/3 写入使用 `SessionHandle.append/flush/close`，`0.1.2-rc.1` 使用原持久化接口。这层分支仅在测试夹具中。
- 源码链接覆盖所有直接开发依赖和 peer 包，并共用宿主 React/Cordis 实例，避免源码包和 npm 包混装导致对象身份不一致。链接脚本拒绝未经验证的源码版本。
- Explain SQLite 保持 schema 4、backup v3，不改写旧记录。薄弱概念通过当前有效状态投影恢复 learning，同时保留原有复习排期。

## 本地复现

先按 DSH 官方开发说明安装并构建上表任一精确源码版本，再在 Explain checkout 运行：

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm pack --out /tmp/dsh-explain-candidate.tgz
export DSH_EXPLAIN_INSTALL_SPEC=/tmp/dsh-explain-candidate.tgz
export DSH_SOURCE_DIR=/absolute/path/to/built/deepseek-harness
pnpm dsh:link
pnpm dsh:link:check
pnpm typecheck
pnpm test
pnpm build
pnpm exec vitest run --config vitest.web.config.ts
pnpm exec vitest run --config vitest.m6.config.ts
```

本地验证新版插件时，在该 DSH 源码目录调用其 CLI，并使用独立的测试 home：

```sh
export DSH_HOME=/absolute/path/to/isolated-test-home
node --import tsx/esm apps/cli/src/bin.ts plugin --profile web add /absolute/path/to/dsh-explain
node --import tsx/esm apps/cli/src/bin.ts --profile web --no-open
```

CI 检查锁定的 0.2.2-rc.5 配套发布包，并对三十三个精确源码提交运行组装矩阵：每个宿主 108 项单元/集成、7 个共有 Web 场景及 3 个 M6；启用 settingsMigration 的宿主另有旧设置迁移及两次重启验收。全部宿主安装发布依赖构建的同一 tarball。本轮本地验收新 0.2.2-rc.5，其余本地证据保持原日期并由当前提交的完整 CI 复核。M6 实时启停仅在 0.1.6-alpha.2 执行，其余运行卸载、移除及重装。所有夹具使用临时 Session、SQLite、profile 和无密钥模型；真实模型验收仍限于原记录的宿主与日期。

## 修复后的学习行为

1. 同一 context/activity generation 的空闲压缩失败后停止布置零延时定时器；新活动或新可压缩内容再触发。
2. 活跃讲解独立读取，不会因历史超过 30 条而隐藏；历史游标保持原语义。
3. 全局模型请求只含有界 Topic 提示。重讲带目标最新正文和至多三个旧标题，所有历史 revision 仍保存在本地。
4. partial/forgotten 立即反映为 learning，统一用于 UI、统计、模型提示和自主选题。重新讲解取消旧题，避免在学习中重复测验。
5. 来源摘要、模型出入文本和公开导出过滤常见凭证与路径格式；历史数据不被破坏性改写。该过滤不保证识别任意私人文本，界面明确说明辅助 provider 会收到有界来源文本。
6. 题型按每个概念自己的复习历史推进，成功进入下一题型，失败重复当前题型。
