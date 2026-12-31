# CloudChainPay AI Development Roadmap

- 版本：1.0
- 日期：2026-12-31
- 适用范围：全生态目标；当前仅允许在主仓库进行规划、审计和文档维护
- 权威关系：MASTER_PROJECT_SPEC 定义不可妥协要求；PRODUCT_ARCHITECTURE 定义目标产品边界；DECENTRALIZATION_REVIEW 记录风险；本路线图定义实施顺序

## 0. 当前执行边界

1. 当前唯一审计和规划仓库：34176454611/cloudchainpay。
2. cloudchainpay-api、cloudchainpay-protocol、cloudchainpay-merchant 等旧仓库不属于当前代码审计范围；其旧代码、依赖、框架、目录结构和数据库设计不构成未来重建约束。
3. 其他子项目的历史协议决策和产品原则可作为资料，但必须先在本主仓库形成经确认的架构契约，才能作为重建依据。
4. 未经明确授权，不得改动其他子项目仓库、合并 PR、部署生产、切 DNS、部署主网合约或执行破坏性迁移。
5. 本仓库官网本身仍需正常维护；本路线图不代表当前要重写官网。

## 1. 关键验收原则

- 所有任务标记 NOT_STARTED、IN_PROGRESS、BLOCKED、IMPLEMENTED、TESTED、RELEASED 或 DEPRECATED；不得将计划写成已实现。
- P0 任务优先于商业界面和生态扩张。
- 每个协议变更必须有规范、Schema、测试向量、版本和兼容说明。
- 每个支付验证结果必须可追溯到 Intent、Evidence、规则版本和数据来源。
- 无法确认的情况必须返回 INDETERMINATE。
- 优先模块化单体和可替换接口；只有独立部署、扩缩容、安全边界或团队所有权需要时才拆服务。
- 先证明可独立验证，再扩展 Observer 网络、Registry 和多链覆盖。

## 2. Phase 0 — 主项目基线与产品架构冻结

任务：
- [ ] 仅审计主仓库当前分支、提交、工作区、官网源码、CI、Docker、产品页面和文档。
- [ ] 将产品体系收敛为 Protocol、Verifier、Payment Infrastructure、Merchant & Checkout、Developer Ecosystem、Official Website 六个产品边界。
- [ ] 更新 Master Spec，移除“当前必须审计所有仓库”的要求。
- [ ] 将其他子项目标记为未来重建目标，不继承旧实现技术栈。
- [ ] 建立产品状态词汇和事实/规划区分规则。
- [ ] 官网 12 项生态目录按产品、模块、研究方向重新分类。
验收：主仓库文档之间无冲突；产品边界、职责、依赖、状态和授权边界清楚。

## 3. Phase 1 — Protocol Contract First（最高优先级）

任务：
- [ ] 定义术语、威胁模型和信任边界。
- [ ] 冻结 Payment Intent、Payment ID、Order Nonce、Merchant Authority 和替换关系。
- [ ] 定义 Payment Binding Profiles 及保证等级。
- [ ] 定义 Verification State Machine 和 INDETERMINATE 语义。
- [ ] 定义 Evidence Manifest：链、网络标识、交易/日志、区块高度/哈希、获取方式、Provider/Operator、时间戳、证明材料和完整性引用。
- [ ] 定义 Receipt：Intent、Evidence、规则版本、结果、签发者声明和密钥标识。
- [ ] 明确 Canonicalization、Hash、Signature、域分离、密钥轮换/撤销。
- [ ] 建立有效、无效、边界、重放、歧义和恶意输入测试向量。
- [ ] 定义跨语言一致性测试套件。
验收：第三方可仅依据公开规范实现相同 Intent/Receipt 编解码和确定性验证；弱证据不得升级为 VERIFIED。

## 4. Phase 2 — Independent Verifier（战略核心）

任务：
- [ ] 实现与官方 API 解耦的验证核心库。
- [ ] 支持离线 Schema、Canonicalization、Hash、Signature 和关联校验。
- [ ] 输出逐项验证结果和验证范围，而非单一布尔值。
- [ ] 定义链证据验证插件接口。
- [ ] 支持可替换 RPC Endpoint，显示来源和数据时间。
- [ ] 缺少证据、Provider 冲突、RPC 不可用或最终性不足时返回 INDETERMINATE。
- [ ] 提供 CLI；随后提供 Web UI 和 SDK 封装。
- [ ] 编写“官方 API 完全不可用”演练。
验收：官方 API 关闭时，第三方仍能验证导出 Receipt 的可验证部分；链上事实无法确认时明确降级，不伪造完整验证。

## 5. Phase 3 — Evidence & Observer Foundation

任务：
- [ ] 定义 Observer 输入/输出契约和 Chain Adapter 接口。
- [ ] 先实现有限目标网络的 Adapter，不按链数量追求覆盖。
- [ ] 为 Provider/Operator 记录独立性元数据和共同依赖风险。
- [ ] 记录原始交易/日志引用、区块高度/哈希、查询时间和最终性策略。
- [ ] 处理链重组、RPC 分歧、历史数据缺失、索引延迟和超时。
- [ ] 支持第三方独立运行 Observer 并导出 Evidence。
- [ ] 定义证据等级：RPC 声明、独立节点交叉检查、密码学证明/轻客户端验证等。
验收：替换 Provider 可重取证据或明确返回 INDETERMINATE；第三方 Observer 输出可被独立 Verifier 检查。

## 6. Phase 4 — Rebuild Payment Infrastructure

只有 Phase 1 的契约达到冻结条件后，才开始重建 API 和后端。Java 21+ / Spring Boot 可作为目标生产后端候选，但应通过技术评审确定，不因旧仓库已有 Java 或 Python 而自动继承。

任务：
- [ ] 设计 RESTful API、OpenAPI、版本策略、错误模型、幂等和分页。
- [ ] 采用模块化单体，明确 Merchant、Intent、Evidence、Verification、Receipt、Webhook 边界。
- [ ] 设计 PostgreSQL 数据模型和迁移策略。
- [ ] 实现商户注册、身份声明和 Merchant Authority 门禁。
- [ ] 实现 Intent 创建/查询/过期/取消/替换。
- [ ] 实现 Observer 接入与验证流程。
- [ ] 实现 Receipt 导出和公开验证 API，但公开验证核心不依赖此 API。
- [ ] 实现 Webhook 签名、重试、防重放和幂等。
- [ ] 提供 Docker Compose、健康检查、测试数据和自动化测试。
验收：真实链证据驱动支付验证闭环；API 不是唯一信任根；商户数据和 Receipt 可导出。

## 7. Phase 5 — Merchant & Checkout

任务：
- [ ] 设计 Merchant Authority、Operator Account 和钱包会话分离模型。
- [ ] 实现域名控制、钱包控制、授权密钥轮换/撤销和审计。
- [ ] 构建 Merchant Portal：资料、密钥、订单、支付、Receipt、Webhook 和导出。
- [ ] 构建 Hosted Checkout 与嵌入式 Widget。
- [ ] 提供自托管配置和第三方 Checkout 兼容规范。
- [ ] 用户钱包直接支付，不托管资金；前端回调不得作为成功依据。
验收：商户可更换 Portal/Checkout/API 服务提供方；用户无需为付款而创建 CloudChainPay 账户。

## 8. Phase 6 — Developer Ecosystem

任务：
- [ ] 发布 TypeScript SDK 和可运行示例。
- [ ] 按目标集成需求发布 Java SDK；其他语言按使用量决定。
- [ ] 发布 OpenAPI、Webhook、Checkout、Verifier 和自托管指南。
- [ ] 建立兼容性测试套件和第三方实现认证/声明流程。
验收：第三方能独立创建 Intent、收集证据、生成/验证 Receipt 和集成 Checkout。

## 9. Phase 7 — Registry 与开放参与机制

前置条件：独立验证闭环已运行；Merchant Authority 的链上锚定有明确需求；威胁模型、治理、升级/迁移、权限和审计方案已经评审。

任务：
- [ ] 重新论证 Registry 的最小必要功能。
- [ ] 审查 Namespace、部署者权限、Merchant Authority、撤销和迁移机制。
- [ ] 评估链上成本、可用性、治理与合约风险。
- [ ] 只有获得明确授权且完成独立审计后才部署主网。
- [ ] Observer Network 先采用开放规范和多运营者参与；不预设 Token、质押或复杂共识。
- [ ] Relay Network、通用 DID 和索引网络必须通过独立需求评审才立项。
验收：链上组件解决了明确的跨主体协调问题，且不成为支付事实的唯一来源。

## 10. 商业化并行工作流

允许在不破坏 P0/P1 核心的前提下准备：
- 官方 API 套餐和用量计费；
- 高可用 Observer/RPC 服务；
- Hosted Checkout 和 Portal 高级功能；
- Webhook 高级投递；
- Analytics、企业部署、SLA 和集成支持。

商业化红线：Protocol、基础 Schema、测试向量、基础验证规则、Receipt 导出和独立验证能力不能被付费墙封锁；停止订阅不能使历史 Receipt 失效。

## 11. 每阶段交付模板

每个任务必须记录：目标、现状、事实依据、差距、威胁/信任影响、修改文件、协议/API/Schema 影响、测试命令与结果、Docker/CI 结果、未完成项、状态和下一步。没有可复现验收证据不得标记 TESTED 或 RELEASED。

## 12. 当前建议的执行顺序

1. 主仓库文档和官网产品目录的一致性修订。
2. Protocol、Evidence、Payment Binding 和 Receipt 契约设计。
3. 独立 Verifier 与 CLI。
4. Observer/Adapter 证据规范与独立数据源。
5. 重建 Core API。
6. 重建 Merchant Portal 与 Checkout。
7. SDK 和第三方集成。
8. 依据真实需求评审 Registry、Observer Network、Relay 等扩展。

这份路线图是目标计划，不表示任何未验收任务已经开始或完成。
