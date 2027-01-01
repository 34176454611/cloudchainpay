# CloudChainPay — AI Development Roadmap

**版本：** 1.0  
**日期：** 2026-12-31  
**适用仓库：** `cloudchainpay`、`cloudchainpay-api`、`cloudchainpay-protocol`、`cloudchainpay-merchant`  
**上位规范：** `PRODUCT_ARCHITECTURE_AND_DECENTRALIZATION.md`、`MASTER_PROJECT_SPEC.md`

> 本路线图是开发顺序和验收门槛，不代表任何阶段已经完成。AI 必须先核实代码和 CI，再更新任务状态。

## 1. 执行原则

1. 每次任务开始前读取产品架构总纲、Master Spec、本路线图及目标仓库 README、ADR、OpenAPI、Schema、测试和部署文档。
2. 检查当前分支、HEAD、工作区、未提交修改、开放 PR 和 CI；不得覆盖用户工作。
3. 先映射现有实现，再决定修改；禁止因新规范而无依据重写整个仓库。
4. 将“战略核心优先级”与“可交付开发顺序”区分：协议与独立验证是核心，现有 API MVP 是第一个交付闭环。
5. 对每个任务记录现状、目标、依赖、风险、修改路径、测试和证据。
6. 每项功能状态只能使用 `NOT_STARTED`、`IN_PROGRESS`、`BLOCKED`、`IMPLEMENTED`、`TESTED`、`RELEASED`、`DEPRECATED`。不得把规划或代码存在写成测试通过。
7. 能在不需要用户操作的前提下安全推进的工作连续完成；遇到生产凭证、真实资金、主网部署、DNS 切换、PR 合并或破坏性操作必须停下等待授权。
8. 本路线图不授权合并 PR、部署生产、切换 DNS、部署主网合约或删除/改写 Git 历史。

## 2. 阶段总览

| 阶段 | 目标 | 交付物 | 完成门槛 |
|---|---|---|---|
| 0 | 全项目现状审计 | 仓库矩阵、风险清单、差距报告 | 每项要求映射到代码/测试/文档 |
| 1 | 协议核心语义冻结 | Payment Binding、Evidence、Receipt、状态机、Chain Profile 规范 | Schema/ADR/测试向量一致 |
| 2 | API MVP 闭环 | 商户、Intent、观察、验证、Receipt、Webhook 基础 | Docker E2E 可复现 |
| 3 | 独立 Verifier / CLI | 可离线验证核心材料的参考实现 | 脱离官方 API 通过固定测试向量 |
| 4 | Observer 互操作规范 | Observer 接口、Attestation 和证据来源规范 | 至少两个独立实现可互操作，或明确暂缓原因 |
| 5 | Portal、Checkout、SDK | 商户体验和集成能力 | 使用真实 API 和真实验证结果 |
| 6 | Java 主生产后端迁移 | Java 模块化实现和兼容迁移 | 双实现契约测试、数据核对、回退方案 |
| 7 | Registry / 新网络 / 扩展商业化 | 经审查的链上声明锚定和扩展服务 | 独立安全评审及单独授权 |

阶段 6 可与阶段 3–5 的文档/前端工作有限并行，但不得在 API 契约、协议测试向量和数据迁移策略稳定前启动大规模迁移。Registry 和新网络不是 MVP 的前置条件。

## 3. Phase 0 — 全项目审计与基线确认

### 任务
- 核对四个仓库的默认分支、活跃分支、PR、最近提交、工作区状态、目录和技术栈。
- 运行现有 Docker Compose、CI 对应测试和静态检查；记录无法运行的原因。
- 审计 API 的路由、OpenAPI、数据库迁移、幂等、商户状态门禁、认证和 Receipt 实现。
- 审计 Protocol 的 Schema、ADR、状态机、Registry 权限、Receipt、Hash/Signature 规则和跨语言测试。
- 审计 Portal 与 API 的真实联通、登录授权、数据来源和假数据风险。
- 审计官网当前 V1.0 路由、双语、主题、导航、CI 和内容准确性；官网作为现有产品保留，不因架构升级推倒重做。
- 建立统一矩阵：`IMPLEMENTED` / `PARTIAL` / `NOT_STARTED` / `RISK` / `NOT_APPLICABLE`。

### 交付物
- 每个仓库一份审计报告；
- 跨仓库 API / Schema / 版本依赖图；
- 阻塞问题、风险等级和优先级；
- 可并行与必须串行的任务列表。

### 验收
报告中的每个结论均有文件路径、测试输出、CI 链接或明确的“未验证”标记。不能只根据 README 推断功能已实现。

## 4. Phase 1 — Protocol / Evidence / Payment Binding 契约冻结

### 1.1 术语与威胁模型
统一定义 Payment Intent、Payment ID、Order Nonce、Merchant Claim、Payment Binding、Chain Evidence、Observer Attestation、Verification Result、Receipt、Finality、Reorganization 等术语。威胁模型覆盖恶意商户、伪造观察者、RPC 欺骗、重放、重复认领、错误资产/网络、链重组、密钥泄露和数据不可用。

### 1.2 Payment Binding
- 明确 Intent 必需字段、候选交易字段和链特定关联字段。
- 定义显式引用、确定性推导、歧义和不支持的语义。
- 为 Ethereum、TRON 分别写 Chain Profile；不能假设两链交易模型相同。
- 定义部分付款、超额付款、重复付款、批量付款、退款、替换和过期后的迟到交易处理。
- 建立防重放、唯一认领、订单替换和有效期边界测试。

### 1.3 Evidence
- 定义 Chain Evidence、Merchant Claim、Observer Attestation、Verification Result 的独立 Schema。
- 规定来源标识、获取时间、原始数据定位、区块信息、解析器版本和签名元数据。
- 明确多 RPC 不等于独立来源、多 Observer 不等于共识。
- 定义冲突、缺失、过期、重组和来源不可复核时的结果语义。

### 1.4 Receipt 与密码学确定性
- 明确 Receipt 最小字段、证据嵌入/引用策略、Canonicalization、Hash、Signature、域分离、密钥角色和轮换。
- 如采用 RFC 8785 JCS，提供严格的跨语言测试向量。
- 更正/撤销采用追加式关联记录，保留原始 Receipt。
- 明确离线可验证项和必须联网取链数据的项。

### 1.5 交付与验收
- Protocol 规范、Schema、ADR、状态机图和测试向量；
- Python/TypeScript/Java（按实现进度）对同一输入产生一致规范化字节、Hash 和结论；
- 恶意、边界、冲突和不确定性测试通过；
- 未解决语义必须登记为 BLOCKED，不得由 API 团队自行猜测。

## 5. Phase 2 — Core API MVP

**实施策略：** 保留现有 Python 3.12+ / FastAPI MVP，优先完成闭环。Java 是未来主要生产后端路线，不意味着现在立即废弃 Python 或启动大爆炸重写。

### 工作流
1. Merchant 创建与域名/DNS Challenge 验证、状态门禁；
2. 钱包身份认证和 API Key 生命周期；
3. Payment Intent 创建、读取、过期、取消、替换和 Idempotency-Key；
4. 按 Chain Profile 观察 Ethereum / TRON 交易；
5. 执行 Payment Binding、Evidence 检查、确认/最终性判断；
6. 生成 VERIFIED / INVALID / INDETERMINATE 等协议一致的结果；
7. 生成可导出 Receipt；
8. 用独立 Verifier 测试 Receipt，而不是只调用 API 自己的 verify endpoint；
9. Webhook 事件、签名、重试和消费端幂等；
10. OpenAPI、Problem Details 错误、审计日志、Docker、迁移和 CI。

### REST API 工程门槛
- 统一 `/api/v1` 资源路径和 HTTP 语义；
- 时间为 ISO 8601 UTC；金额使用最小单位整数或精确十进制字符串；
- cursor pagination、稳定错误码、request_id；
- 创建类操作具备幂等保护；
- API Secret 不进入浏览器；
- OpenAPI 是契约来源，所有变更同步测试和文档。

### 验收
从商户创建到 Receipt 独立验证的完整容器化测试可重复运行。对不支持的绑定类型、RPC 故障、重组、重复付款、过期和证据不足必须得到安全结果。任何未真实接入的链或功能标记为未实现。

## 6. Phase 3 — Independent Verifier / CLI

### 工作内容
- 先定义语言无关的 Verifier 输入/输出契约。
- 提供 CLI：读取本地 Receipt 文件，输出人类可读和 JSON 结果。
- 实现 Schema、Canonicalization、Hash、Signature、签名者角色和 Receipt 关联检查。
- 支持离线验证和可配置 RPC 验证；明确网络依赖和来源。
- 显示逐项结果、证据、规则版本、工具版本、警告和不确定性。
- 提供可复现测试向量、恶意输入和兼容性测试。
- 后续可将相同验证逻辑接入 Public Verifier 网页，不得将网页变成唯一验证器。

### 验收
在关闭/不可访问官方 API 的环境下，仍能验证所有可离线验证的 Receipt 部分；联网验证使用独立数据源。官方 API 的 `verified=true` 不得成为输入可信根。

## 7. Phase 4 — Observer Open Specification

### 工作内容
- 定义 Observer 请求/响应、版本协商、证据结构和签名。
- 记录 RPC/节点/索引器来源及已知上游关系。
- 定义采集时间、区块信息、确认策略、重组处理和原始数据引用。
- 定义密钥轮换、Observer 身份、故障和冲突处理。
- 提供参考 Observer Adapter 和第三方接入测试。
- 明确 Observer Attestation 只是观察声明，不是最终验证结论。

### 非目标
第一阶段不建设复杂 Observer Network，不发行 Token，不引入挖矿/质押作为正确性担保。任何后续协调层需单独 ADR、威胁模型和经济/治理评估。

### 验收
不同实现能消费相同 Observer 格式并产生一致解析结果；数据源独立性与限制可见。若暂时只有官方实现，必须标记为尚未实现多方互操作。

## 8. Phase 5 — Merchant Portal、Checkout 与 SDK

### Portal
- 以真实 Core API 为数据源；
- 商户状态、DNS Challenge、API Key、Intent、Payments、Receipt、Webhook 管理；
- 钱包优先登录；登录签名不触发转账或 Token 授权；
- 不使用假数据伪装业务完成；
- 不绕过 API 的权限和商户门禁。

### Checkout
- 显示正确网络、资产、金额、收款方、有效期和订单标识；
- 付款方使用自持钱包直接支付；
- 前端回调、钱包广播成功或 Tx Hash 提交不能作为最终成功依据；
- 支付结果由协议兼容验证流程确定；
- 过期、替换、重复付款和错链场景有明确 UX。

### SDK
- 优先 TypeScript/JavaScript SDK，随后 Java SDK；
- 由 OpenAPI 生成或契约校验；
- 提供认证、Intent、状态、Receipt 和 Webhook 验签能力；
- API Secret 只能留在可信服务端；
- 提供可运行示例和版本兼容矩阵。

### 验收
Portal、Checkout 和 SDK 完成真实端到端集成；商户可以导出 Receipt 并使用独立 CLI 验证。商业套餐不改变协议验证规则。

## 9. Phase 6 — Java 主生产后端迁移

### 前置条件
- OpenAPI、错误码、Schema、状态机、Payment Binding、Receipt、Hash/Signature 测试向量稳定；
- Python MVP 已形成可重复的行为基准；
- 数据库迁移和回退方案经审查。

### 工作方式
- Java 21+ / Spring Boot，模块化单体优先；
- 逐模块迁移，避免双写不一致和大爆炸切换；
- Python / Java 对同一输入运行契约测试和跨语言验证向量；
- 先影子流量/只读比对，再有限流量切换；
- 数据迁移向前兼容，执行前备份并演练恢复；
- 保留明确回退开关和观测指标。

### 验收
API 行为、数据、签名和验证结果一致；迁移无数据丢失；回退经过演练。没有满足前置条件时不得切生产流量。

## 10. Phase 7 — Registry、新网络与商业化扩展

### Registry
- 完善合约测试、权限、事件、Namespace、Gas、威胁模型和安全评估；
- 明确 Registry 只记录 claims / references，不证明外部链支付事实；
- 不可升级、无全局 Admin/Pause 等既有决策变更必须 ADR；
- 主网部署前独立审计和单独授权。

### 新网络
每个新网络必须有 Chain Profile、资产精度、交易解析、Payment Binding、最终性、重组和独立测试向量。不能仅因 RPC 可访问就标记支持。

### 商业化
可建设托管 API、SLA、企业支持、托管 RPC/Observer、数据分析、配额和团队管理。不能封锁公开规范、Receipt 导出和独立验证。

## 11. 官网迭代边界

现有官网 V1.0 保留，不推倒重做，不因架构升级而重建视觉系统或技术栈。官网是独立子项目和生态入口。

允许后续迭代：
- 更新产品定位、架构图、产品/子项目说明和去中心化状态；
- 增加 Payment Binding、Evidence、Receipt、Verifier 的开发者文档入口；
- 按实际实现更新 Roadmap 和 Security 内容；
- 保持中英文、浅色默认、全站深色切换、响应式和现有设计语言；
- 维持 Docker-first、CI、无障碍、SEO 和性能质量门槛。

禁止：
- 把规划中的 Verifier / Observer / Registry 描述为已上线；
- 将当前官网 V1.0 历史验收改写成全生态已完成；
- 未经授权部署正式域名或更改 DNS；
- 为了文案调整而无理由推倒官网。

## 12. 跨项目协作与版本管理

- 主仓库维护产品战略、Master Spec 和本路线图。
- Protocol 仓库维护规范、Schema、ADR、测试向量和版本。
- API 仓库实现商户业务、Intent、Observer 编排、Verification 和 Receipt 服务。
- Portal 仓库消费 Core API，不直接成为协议事实来源。
- 官网展示真实状态并链接规范、工具和子项目。
- SDK / Checkout / Verifier 可先在现有仓库模块化；只有架构评审确认独立发布价值后再拆仓。
- 所有共享契约必须标注版本和兼容矩阵；破坏性变化先更新 ADR、Schema 和测试向量。
- 跨仓库 PR 应引用对应 Master Spec 章节和 Roadmap 任务编号。

## 13. 统一 Definition of Done

任务只有同时满足适用项才能标记 TESTED：
- 有明确需求、范围、威胁/权限边界和验收标准；
- 真实实现，不是占位、静态假数据或模拟成功；
- 单元、集成和关键 E2E 测试通过；
- 错误、超时、重试、冲突和不确定状态有测试；
- API / Schema / ADR / 文档同步；
- Docker 镜像构建、容器健康检查和迁移验证通过；
- CI 通过，依赖和 Secret 检查无未处理问题；
- 有可复现命令、测试输出和提交 SHA；
- 兼容性、回滚和部署影响已评估。

RELEASED 还要求正式发布记录和授权；本路线图本身不授予发布权限。

## 14. AI 任务报告模板

```text
任务编号 / 阶段：
目标：
仓库 / 分支 / HEAD：

开发前审计：
- 当前实现与证据：
- 差距：
- 风险与依赖：
- 计划修改文件：

实施：
- 代码 / 文档变更：
- API / Schema / 数据库变更：
- 安全与兼容性处理：

验收：
- 执行命令：
- 测试结果：
- Docker / CI 结果：
- 未通过项与原因：
- 提交 SHA / PR：

状态：
- 任务状态：
- 子项目完成度（按可验证任务计算）：
- 当前阶段：
- 阻塞项：
- 下一项无需用户操作即可继续的任务：
```

## 15. 第一轮执行任务

1. 读取本路线图、产品架构总纲和 Master Spec。
2. 审计四个子项目，建立功能矩阵和风险清单。
3. 优先检查 Payment Binding、Evidence、Receipt 和独立验证缺口。
4. 将规范任务拆成可独立审查的 ADR / Schema / 测试向量。
5. 检查现有 API MVP，列出继续完成闭环所需的最小改动。
6. 不进行大规模代码重写，不合并 PR，不部署生产。
7. 完成审计后，按阶段依赖顺序连续推进安全且无需用户操作的任务。

**最终目标：让 CloudChainPay 的支付意图、支付证据和历史 Receipt 不依赖官方平台持续运营而仍可被独立验证，同时保留可持续商业服务和良好的商户集成体验。**
