# CloudChainPay — Master Project Specification
**全项目总需求、子项目功能清单与 AI 开发执行规范**

- 版本：1.1
- 日期：2026-12-31
- 官方域名：`cloudchainpay.com`
- 展示站：`https://showcase.cloudchainpay.com/`
- 用途：上传至 GitHub，作为 AI 编程代理审计、开发、测试和交付 CloudChainPay 的统一需求基线。
- 说明：本文件定义目标与验收标准，不代表所有功能已经实现，也不授权生产部署。

---

## 0. AI 总执行指令

你是 CloudChainPay 工程实施代理。必须基于仓库真实代码完成审计、实现、测试、修复和文档更新，不得只给建议或生成占位代码。

每次开发前：
1. 阅读本文件、README、架构文档、ADR、OpenAPI、Schema、测试和部署配置。
2. 检查分支、工作区、最近提交和未提交变更；不得覆盖或丢弃用户工作。
3. 记录每项功能的现状、目标、差距、风险、修改文件和验收证据。
4. 优先复用现有实现；不得无理由重写或升级技术栈。
5. 不得伪造测试、支付、链上交易、Receipt、统计或部署状态。
6. 不得将密钥、私钥、助记词、生产凭证写入代码、日志或 Git。
7. 未经明确授权，不得合并 PR、强制改写主分支历史、删除分支、发布正式版本、部署生产、切换 DNS 或部署主网合约。
8. 无需用户操作的安全步骤应连续推进，不要反复询问是否继续。

每项功能交付必须包含真实实现、测试、权限与安全校验、错误处理、文档、环境变量示例、Docker 运行方式和验收结果。项目进度必须依据可验证任务计算。

---

# 1. 项目定位与不可妥协原则

CloudChainPay 是面向 Web3 生态的非托管支付验证基础设施，不只是普通收款网关或中心化支付处理器。核心闭环是：商户创建支付意图 → 观察指定公链交易 → 按明确规则匹配和验证 → 生成可导出 Receipt → 第三方独立验证。

核心原则：
- Web3 优先、开放优先、非托管；不要求用户将支付资产交由平台保管。
- 协议、链上数据和 Receipt 验证与官方账户、商户后台及商业服务分离。
- 即使官方平台停止服务，历史 Receipt 仍应尽可能依据公开规范、链上数据和凭证独立验证。
- 浏览官网、阅读文档、查看公开协议、使用开源 SDK、查询公开数据和公开 Receipt 验证，在可行范围内无需注册。
- 商户管理、API Key、私有订单、Webhook、团队权限和商业服务需要认证及授权。
- 不发行项目 Token，不依赖挖矿或代币激励作为核心商业模式。
- 不为商业化牺牲去中心化，也不以去中心化为由放弃商业化。
- 无法确认的支付必须返回 `INDETERMINATE`，不得误报 `VERIFIED`。
- 数据格式、哈希、签名、Schema 和验证规则尽可能语言无关。
- 钱包登录只证明地址控制权，不代表支付授权、Token 授权或商户身份自动通过。

## 1.1 注册与开放访问边界

无需注册：官网、公开文档、协议规范、开源 SDK、公开 Receipt 验证、公开链上数据查询（在资源和安全允许时）。

需要注册/认证：创建商户、管理商户资料、域名验证、API Key、私有订单、Webhook、团队成员、配额和商业服务。

账户不是协议的信任根。钱包可作为主要 Web3 身份凭证，邮箱或 Passkey 可作为可选辅助能力；任何认证系统故障都不应阻断公开 Receipt 验证。

---

# 2. 子项目与仓库边界

| 子项目 | GitHub 仓库 | 职责 |
|---|---|---|
| 官方网站 | `34176454611/cloudchainpay` | 品牌官网、产品介绍、生态入口、开发者文档入口、公开工具入口 |
| Core API | `34176454611/cloudchainpay-api` | 商户 API、支付意图、链上观察/验证、Receipt、Webhook |
| Protocol | `34176454611/cloudchainpay-protocol` | 协议规范、Intent/Receipt Schema、Registry、状态机和验证规则 |
| Merchant Portal | `34176454611/cloudchainpay-merchant` | 独立商户管理前端和商户业务服务 |
| SDK / Integrations | 后续独立仓库或按语言拆分 | TypeScript/Java SDK、示例和商户集成 |
| Public Verifier | 可先在现有仓库内模块化 | 无需登录的 Receipt 验证界面、CLI/验证库 |
| Documentation | 先分布于各仓库 | API、协议、SDK、部署和运维文档 |

各产品可由独立仓库承载，但产品边界不等于仓库边界。通过 REST API、OpenAPI、Schema、SDK 和协议版本协作。规划中的 SDK、Verifier 不代表仓库已经建立，AI 不得擅自创建重复仓库。

### 当前审计与重建边界（强制）
- 当前唯一审计、规划和文档维护入口为主仓库 `34176454611/cloudchainpay`。
- `cloudchainpay-api`、`cloudchainpay-protocol`、`cloudchainpay-merchant` 等既有仓库不属于当前审计范围；除非用户另行授权，不得读取、修改或以其旧代码作为当前实施依据。
- 这些子项目是未来需要重新设计/重建的产品目标。旧仓库的技术栈、目录结构、数据库模型和实现方式均不构成约束。
- 历史协议决策和产品资料可以作为参考，但必须先通过本主仓库的产品架构、协议契约和 ADR 重新确认。
- 未来重建时应先冻结跨项目契约，再分别确定语言、框架、部署形态和仓库结构；不得机械延续 Python MVP、Vue、React 或其他旧技术选型。
- 本主仓库官网的现有实现仍需维护和验收；上述边界不意味着重写官网。

---

# 3. 子项目 A：官方网站（cloudchainpay）

## 目标
官方网站是品牌、产品说明、生态导航、开发者入口和公开工具入口，不是支付验证唯一后端，也不能将公开功能强制绑定登录。

## 功能清单
### 品牌与产品
- 清楚说明 CloudChainPay 的定位、解决的问题、与传统支付网关的区别。
- 展示非托管、可验证、开放协议、多链支付验证和信任边界。
- 展示真实支持网络、功能状态和产品路线；未实现功能必须标注 Planned / In Development。
- 不得使用未经证实的安全、去中心化或兼容性宣传。

### 生态导航
- 展示产品、子项目、开发者工具、协议和第三方集成。
- 每个项目说明用途、状态、入口、依赖和去中心化程度。
- 导航信息架构清晰，避免生态菜单过度拥挤；所有链接有效。

### 开发者中心
- API / OpenAPI 文档入口。
- Protocol、ADR、Intent/Receipt Schema 文档。
- SDK、Quick Start、集成示例。
- 认证、错误码、Webhook、幂等、分页、速率限制说明。
- 测试环境与生产环境区别。

### 公开工具
- Public Receipt Verifier。
- 公开支付数据查询（具备可靠数据源时）。
- Schema、Hash、Signature 验证。
- 明确显示验证范围、证据来源、时间和不确定性。

### 账户入口
- 提供 Sign In / Create Account / Connect Wallet 入口。
- 未登录仍可浏览官网、文档和公开验证工具。
- 登录后进入统一账户或 Merchant Portal，不得在官网另建不一致的权限体系。

### 视觉、体验与质量
- 高级金融科技 + Web3 技术表达。
- 中英文双语；默认浅色主题，支持全站深色主题并记住选择。
- 响应式，适配桌面、平板、移动端。
- 动效丰富但克制，支持 `prefers-reduced-motion`。
- 统一设计 Token、组件和图标规范。
- 无障碍：键盘操作、焦点状态、语义化结构、合理对比度。
- SEO：Metadata、Open Graph、Canonical、Sitemap、Robots。
- 性能：图片/字体优化、代码分割、缓存、Core Web Vitals。
- 测试：Playwright E2E、axe 或等效无障碍检查、lint、typecheck、build。

## 已知技术基线（须重新核实）
Next.js 15、React 19、TypeScript 5、Tailwind CSS v4、next-intl、next-themes、Lucide、Playwright、axe。官网 V1.0 仓库曾整理为单根提交 `1cc324784ac5090df1ea0fb9ec858a9175e1d822`。已知 `src/components/ui/` 当时仅包含 Button，不得宣称已全面采用 shadcn/ui。

## 验收
所有链接和按钮有效；中英文、浅/深色、移动端通过测试；公开功能无需登录；产品状态与真实实现一致；Docker 构建和 CI 通过。未经授权不得部署正式域名。

---

# 4. 子项目 B：Core API（cloudchainpay-api）

## 定位
Core API 是支付业务、链上观察与验证服务，向 Portal、SDK、Checkout 和第三方集成提供稳定 RESTful API。API 不是协议真实性的唯一来源；Receipt 必须具备独立验证所需的数据和规则。

## 4.1 后端语言路线（重要）

**目标方向：**Java 21+ / Spring Boot 是未来生产后端的优先候选方案，但必须在协议契约冻结后进行独立技术评审。当前不要求保留旧 Python MVP，也不要求渐进迁移旧实现；旧 API 仓库属于未来重建目标，不构成技术继承义务。

**选型与实施要求：**
1. 先冻结 OpenAPI、JSON Schema、错误码、状态机、Evidence、Receipt 和跨语言测试向量。
2. 评估 Java 21+ / Spring Boot 与其他合理方案，按团队维护能力、性能、安全、部署和生态兼容性作出记录化决策。
3. 优先模块化单体，业务逻辑与 Web 框架分离；没有明确理由不得过早微服务化。
4. 通过协议契约和测试向量保证不同语言实现一致，不以兼容旧代码为理由限制新设计。
5. 新数据库模型从规范化领域模型出发；如需导入旧数据，单独制定可验证的数据迁移方案。
6. 不得将任何旧仓库的语言、框架、数据库结构或接口缺陷当成必须保留的约束。

## 4.2 RESTful API 规范（强制）
- 统一版本前缀：`/api/v1`。
- 资源导向 URL；GET 查询、POST 创建/执行、PATCH 局部更新、PUT 完整替换、DELETE 删除/撤销（按资源语义使用）。
- 正确使用 HTTP 状态码，不用 HTTP 200 包装所有业务失败。
- JSON 请求/响应；字段命名采用全项目统一规范，禁止混用。
- 时间使用 ISO 8601 UTC；金额不得使用浮点数，使用最小单位整数或精确十进制字符串。
- 创建 Intent 等可重复提交操作必须支持 `Idempotency-Key`。
- 列表接口优先 cursor pagination，明确 `limit`、`cursor`、`next_cursor`。
- 统一错误格式，建议兼容 RFC 9457 Problem Details，并包含稳定业务错误码、message、request_id 和字段错误。
- OpenAPI 是契约来源；文档、客户端类型和契约测试必须同步。
- 破坏性 API 变更必须升级版本并提供迁移窗口。
- API Key 仅用于服务端，不得暴露到浏览器。
- Webhook 使用签名、时间戳、事件 ID、重试和消费端幂等。
- 明确速率限制、请求大小、超时和重试边界。

目标资源示例（先审计现有接口，不得机械照搬）：

```text
/api/v1
  /auth/wallet/nonce
  /auth/wallet/verify
  /merchants
  /merchants/me
  /merchants/me/status
  /merchants/me/api-keys
  /merchants/me/identity-challenges
  /merchants/me/webhooks
  /payment-intents
  /payment-intents/{payment_intent_id}
  /payment-intents/{payment_intent_id}/verify
  /payments
  /payments/{payment_id}
  /payments/{payment_id}/status
  /receipts/{receipt_id}
  /receipts/verify
  /public/receipts/verify
  /health
  /ready
```

## 4.3 核心业务模块

### 商户注册与身份
- 创建商户，支持域名型 Merchant ID，例如 `dns:example.com`。
- 商户资料读取和更新。
- DNS Challenge 生成、查询、验证、过期。
- 商户状态和合法状态转换：PENDING、ACTIVE、SUSPENDED 等。
- 未 ACTIVE 商户不得使用受限生产能力。
- 开发/测试管理员激活入口只能存在于受控开发环境，生产不得绕过门禁。
- 域名验证不等于 KYC；若未来引入 KYC，必须独立设计。

### 认证与 API Key
- 钱包优先认证，可采用 SIWE / 多链签名认证。
- 一次性 nonce、域名绑定、用途绑定、过期时间和签名校验。
- 登录签名不请求转账、Token allowance 或合约授权。
- Wallet Identity 与 Account ID 分离；一个账户可关联多个钱包。
- API Key 创建、列表、撤销、轮换；Secret 仅创建时完整展示，服务端只保存安全摘要/哈希。
- API Key 绑定 merchant、scope、状态、创建和撤销时间。

### Payment Intent
- 创建、查询、过期、取消和替换。
- 包含唯一 ID、Merchant ID、金额、资产、网络、收款地址、有效期、订单引用和元数据。
- 严格校验金额精度、资产和网络。
- 明确状态机与幂等。
- 替换时生成新的 Order Nonce 和 Payment ID；旧记录保留 replacement link，不覆盖历史。
- 过期 Intent 被替换后，旧记录仍为 EXPIRED。

### Chain Observer / Verification
- Chain Adapter 接入 RPC / 节点数据。
- 首期目标网络 Ethereum Mainnet、TRON Mainnet；BNB Chain 后续，未完成不得宣传已支持。
- 观察交易、确认数、区块重组和最终性。
- 匹配网络、资产、收款地址、金额、交易状态、时间窗口及确认数。
- 防止同一转账被多个 Intent 重复认领。
- 分类处理 RPC 故障、索引延迟、链重组和证据不完整。
- 状态至少考虑 CREATED、PENDING、OBSERVED、CONFIRMING、VERIFIED、EXPIRED、FAILED、INDETERMINATE；转换必须文档化。
- 不得仅凭商户提交 Tx Hash 判定支付成功；未知必须是 INDETERMINATE。

### Receipt
- 为已验证支付生成标准化 Receipt。
- 包含 Intent 摘要、支付事实、链信息、交易标识、规则/版本、时间、状态和验证所需签名/哈希字段。
- 支持 JSON 导出、查询、下载和第三方验证。
- 采用协议规定的 canonicalization、hash 和 signature 规则。
- 历史 Receipt 不可静默修改；更正通过新版本/关联记录表达。
- 公开验证不要求登录。

### Webhook
- Endpoint 创建、更新、暂停、删除。
- 事件订阅、签名、时间戳、防重放、重试、退避、超时、失败记录和重放。
- 每个事件有唯一 event_id、时间、资源引用和 schema/version。
- 接收方可验证来源并实现幂等。

### 报表
- 订单、支付、验证和 Receipt 统计。
- 日期、网络、资产、状态过滤；CSV/JSON 导出。
- 数据必须来自真实业务记录；报表缓存不能成为支付事实来源。

## 4.4 数据与架构
- PostgreSQL；模块化单体优先。
- 领域模型至少覆盖 Merchant、WalletIdentity、ApiKey、PaymentIntent、PaymentObservation、VerificationResult、Receipt、WebhookEndpoint、WebhookDelivery、AuditEvent。
- 数据库迁移可追踪；唯一约束、外键、索引和检查约束合理。
- 事务边界清晰，避免支付验证、Receipt 和 Webhook 状态不一致。
- 敏感数据加密或安全摘要存储，日志脱敏。
- request_id、correlation_id 和审计追踪。

## 4.5 API MVP 验收
商户创建与 DNS 验证 → 商户状态门禁 → API Key → Intent 创建/幂等 → Ethereum/TRON 交易观察和匹配 → VERIFIED 或 INDETERMINATE → Receipt 生成/导出 → 第三方独立验证。还需具备 Webhook 基础、OpenAPI、错误码、Docker、迁移、CI 和自动化测试。

---

# 5. 子项目 C：Protocol（cloudchainpay-protocol）

## 定位
Protocol 是跨语言、跨实现、可独立验证的数据格式与规则，不是 Core API 内部实现说明。第三方应能依据公开规范生成和验证相同的数据。

## 已确定的关键决策
- Registry Host 为 Ethereum Mainnet；Registry 网络与支付网络分离。
- 初期支付网络目标 Ethereum、TRON；BNB Chain 后续。
- Registry 记录 claims，不直接验证外部链转账事实。
- Payment ID 在初始 Registry Namespace 内唯一。
- 替换 Intent 使用新 Order Nonce 和 Payment ID；旧记录保留 replacement link。
- 替换过期 Intent 后，旧记录仍保持 EXPIRED。
- Registry 不可升级、不使用 Proxy、无全局 Admin/Pause。
- 一次性部署者权限；Merchant Authority 仅能管理自己的 Merchant ID。
- 严重漏洞通过新 Namespace 迁移，不以隐藏式升级改变旧协议语义。
- Registry 尚未部署时，不得声称已经上线或已有链上注册。

## 功能清单
### 规范
- 术语、威胁模型、信任边界、协议版本和兼容政策。
- Payment Intent、Payment ID、Order Nonce、替换关系。
- Payment / Verification 状态机。
- Receipt 格式和验证规则。
- Registry 结构、权限、事件和声明规则。
- ADR 记录关键架构决策。

### Schema 与确定性
- 明确版本的 JSON Schema（例如 Draft 2020-12）。
- 必填字段、类型、格式、枚举、长度和边界。
- 明确 Canonical JSON；如采用 RFC 8785 JCS，必须有跨语言测试。
- Hash 算法、字节编码、签名算法、签名消息域分离和密钥轮换规则。
- 时间 UTC；金额禁止不确定精度浮点数。
- 提供有效、无效、边界和恶意输入测试向量。

### 独立 Receipt 验证
- Schema 校验、Canonicalization 重建、Hash 重算、Signature 验证。
- 核对签名者、Intent、Payment ID、Merchant ID 关联。
- 根据对应链证据验证交易事实。
- 返回 VALID、INVALID、INDETERMINATE 等明确结果。
- 不得默认信任 Core API 的 `verified=true`。

### Registry
- 合约接口、事件、Namespace、Merchant Authority 和 claim 规则。
- 不把外部链支付事实归因于 Registry。
- 部署脚本、测试、权限审查、Gas 和安全分析。
- 部署前独立安全审查并取得明确授权。
- 未部署时只提供规范、测试和部署准备，不伪造合约地址。

### 跨语言
- 所有独立实现（例如 Java、TypeScript、Python）对 Schema、Canonicalization、Hash、Signature 和状态机使用相同测试向量。
- 同一输入必须得到一致规范化字节、哈希和验证结论；语言组合由未来实现计划决定，不要求延续旧仓库语言。
- 提供第三方参考验证器和测试向量。

验收：Schema、状态机和跨语言测试通过；Receipt 脱离官方 API 可独立验证；Registry 部署状态准确。

---

# 6. 子项目 D：Merchant Portal（cloudchainpay-merchant）

## 定位
独立商户管理前端和业务服务，通过 RESTful API / OpenAPI 对接 Core API。不得绕过 Core API 的商户状态、认证和权限门禁。

## 技术选型原则
- 前端、后端和部署技术在重建阶段独立评审，不继承旧仓库技术栈。
- Java 21+ / Spring Boot 可作为商户业务后端候选；前端框架按可维护性、钱包生态和开发效率选择。
- API 必须遵守统一 RESTful / OpenAPI 契约。
- Docker / Docker Compose 是首选可复现运行与验收方式。
- 不得因旧 Portal 使用 Vue 或其他框架而强制沿用，也不得无依据地强制 React。

## 功能清单
### 登录与会话
- 钱包优先登录，按实际兼容能力开放 EVM / TRON。
- SIWE / 多链签名按阶段实现。
- 可选邮箱或 Passkey 辅助恢复。
- 登录签名不触发转账或授权。
- 安全会话、退出、过期、撤销。
- 一个账户关联多个钱包，新增钱包须独立签名证明。

### Dashboard
- 商户状态、身份验证状态。
- 订单总数、成功、待确认、失败数量。
- 最近订单、Receipt、API 使用情况和 Webhook 告警。
- 数据来自 Core API，注明数据时间和状态定义。

### 商户资料
- 商户名称、域名、Merchant ID、联系资料和业务描述。
- DNS Challenge 展示、验证和状态。
- 资料变更记录。
- PENDING / ACTIVE / SUSPENDED 状态提示。
- 未 ACTIVE 时展示受限原因，不能前端绕过 API 门禁。

### API Key
- 创建、列表、命名、权限范围、撤销、轮换。
- Secret 仅创建时显示一次。
- 展示创建时间、最后使用时间和状态。
- 不写入浏览器持久化、日志或错误追踪。

### Orders / Payments
- 创建支付请求，选择支持网络、资产、金额和收款配置。
- 显示 Payment ID、商户订单号、有效期、状态。
- 搜索、过滤、分页和详情。
- 展示链上交易、确认数、验证状态和失败原因。
- 取消/替换必须遵循协议，旧记录不可覆盖。

### Receipt
- 支付记录和详情。
- Receipt 查看、下载、分享和公开验证入口。
- 展示 Schema / 协议版本。
- 未知状态显示 INDETERMINATE。

### Webhook
- Endpoint、事件订阅、签名密钥轮换。
- 投递历史、失败原因、重试和重放。

### 后续团队能力
- 邀请成员、角色、权限范围、最小权限和审计。
- 不得阻塞第一版商户核心流程。

验收：Portal 独立 Docker 启动；真实调用 Core API；不使用假数据；商户门禁有效；Secret 不泄漏；登录、资料、API Key、订单、Receipt 核心 E2E 通过。

---

# 7. SDK、Checkout 与商户集成（规划）

## SDK
- 优先 TypeScript/JavaScript SDK；后续 Java SDK；Python SDK 按需求决定。
- 由 OpenAPI 契约生成或校验客户端。
- 封装认证、创建 Intent、查询状态、Receipt、Webhook 签名验证。
- 支持超时、有限重试、幂等键和结构化错误。
- 不在浏览器 SDK 暴露商户 Secret。
- 提供可运行 Quick Start、示例和版本兼容矩阵。

## Hosted Checkout
- 商户创建 Intent 后生成支付页面或嵌入式组件。
- 展示网络、资产、金额、收款地址、二维码、有效期和状态。
- 用户从自己的钱包发起转账，平台不托管资金。
- 明确提示网络/资产，防止错链。
- 成功状态必须来自后端验证，不可只凭前端回调。
- 在商户业务规则允许时，付款用户无需创建 CloudChainPay 账户。
- 处理过期、取消、替换和重新查询。

## 集成文档
- REST API、SDK、Webhook、Checkout 集成指南。
- 测试环境、模拟支付和端到端验收。
- 示例代码必须可以运行。

---

# 8. Public Verifier（开放验证）

目标：普通用户和第三方无需账户即可验证 Receipt 的结构、哈希、签名和可获取的链上依据。

功能：上传/粘贴 Receipt JSON；Schema 校验；Canonicalization 和 Hash 重算；Signature 验证；交易与网络信息核验；逐项显示结果、证据来源、验证时间和不确定性；导出报告；后续提供 CLI / 验证库。

可离线完成的验证步骤不得依赖官方 API；需要 RPC 的步骤必须明确显示外部数据依赖。RPC 不可用、历史数据缺失或签名者未知时不得默认成功。

---

# 9. 网络与 Chain Adapter

首期目标：Ethereum Mainnet、TRON Mainnet。BNB Chain 后续，必须在 Adapter、资产解析、交易观察、确认策略、测试和文档完成后才标记正式支持。

每条链 Adapter 负责：地址校验、网络标识、原生资产/Token 标识、交易查询、日志/事件解析、收款地址与金额匹配、确认数/最终性、重组、超时/RPC 错误、测试网/主网隔离和 Provider 健康状态。

不得用过度简化的通用模型丢失链特有证据和交易语义。

---

# 10. 全局安全要求

- 威胁建模覆盖账户接管、API Key 泄漏、重放、签名伪造、错链/错资产、重复认领、RPC 欺骗、Webhook 伪造、权限绕过和供应链风险。
- 钱包认证使用一次性 nonce、域名/用途绑定、过期时间和签名验证。
- 登录签名与支付授权、Token 授权分离。
- API Key 最小权限、可撤销、可轮换，安全摘要存储。
- 管理员权限最小化；生产不存在无保护的开发激活入口。
- Webhook 签名、时间戳、防重放和幂等。
- 输入校验、输出编码、SQL 参数化、CORS/CSRF 策略、速率限制和安全响应头。
- 不收集或记录用户私钥、助记词。
- 依赖漏洞、容器镜像、Secret scanning 和静态检查纳入 CI。
- 日志不得包含密钥和不必要的个人数据。
- 合约主网部署必须独立安全审查并取得明确授权。

---

# 11. Docker、CI/CD 与环境

- 本地、CI、未来部署统一优先 Docker / Docker Compose。
- 每个服务提供可复现 Dockerfile、健康检查、配置和环境变量示例。
- 提供 `.env.example`，禁止提交真实 `.env`。
- 数据库迁移可追踪；备份与恢复有文档。
- 容器尽可能使用非 root 用户。
- 提供 `/health`、`/ready` 或等效检查。
- CI 执行格式、Lint、类型检查、单元/集成/E2E 测试、构建、Docker build、Secret 和依赖扫描、API/Schema 兼容性测试。
- local / test / staging / production 隔离；测试凭证与生产凭证隔离。
- 不得将本地健康描述为公网生产可用。
- 生产部署、DNS 切换、主网合约部署和破坏性数据迁移必须获得授权。

---

# 12. 项目阶段与优先级

## Phase 0 — 主仓库基线与产品架构冻结
只审计本主仓库的分支、提交、工作区、官网源码、CI、Docker、产品页面和文档；确认产品边界、真实状态、授权边界和架构风险。其他子项目仅作为待重建目标，不进行代码审计。
**验收：**主仓库文档一致，产品架构、AI 路线图和事实状态明确。

## Phase 1 — Protocol / Evidence / Payment Binding 契约（最高优先级）
冻结 Intent、Merchant Authority、Payment Binding Profiles、Evidence Manifest、Receipt、状态机、Canonicalization、Hash、Signature、密钥轮换和跨语言测试向量。
**验收：**第三方可依据公开规范实现相同数据和确定性验证；歧义或证据不足时返回 INDETERMINATE。

## Phase 2 — Independent Verifier
建设与官方 API 解耦的验证核心、离线验证、CLI、链证据插件接口和可替换数据源。
**验收：**官方 API 不可用时，第三方仍能验证 Receipt 的可验证部分；链上事实无法确认时明确降级。

## Phase 3 — Observer / Chain Adapter 基础
定义 Observer 契约、证据来源元数据、链特定证据等级、重组和多源分歧处理；允许第三方独立运行。
**验收：**证据可追溯、可替换 Provider、可被独立 Verifier 复核。

## Phase 4 — 重建 Payment Infrastructure
在协议契约冻结后，重新评审 Java 21+ / Spring Boot 等技术方案，建设 RESTful API、模块化单体、商户/Intent/验证/Receipt/Webhook 服务和 Docker 验收环境。
**验收：**真实证据驱动完整支付闭环，API 不是唯一信任根，数据可导出。

## Phase 5 — 重建 Merchant & Checkout
实现 Merchant Authority、钱包/域名证明、Portal、Hosted Checkout、Widget、数据导出和第三方兼容入口。
**验收：**商户可更换服务提供方；用户钱包直接支付，平台不托管资金。

## Phase 6 — Developer Ecosystem
发布 SDK、OpenAPI、示例、集成文档和兼容性测试套件。
**验收：**第三方可构建兼容 API、Checkout、Observer 和 Verifier。

## Phase 7 — Registry 与开放参与机制
只有在独立验证闭环完成且有明确跨主体需求后，才重新论证 Registry、Observer Network 或其他链上参与机制；主网部署必须单独授权。
**验收：**链上组件解决明确问题，不成为外部链支付事实的唯一来源。

---

# 13. Definition of Done

功能只有在适用条件全部满足后才可标记完成：
1. 需求与行为已记录。
2. 有真实代码实现，不是占位。
3. 权限和安全边界有效。
4. 单元测试通过。
5. 集成测试通过；关键流程有 E2E。
6. 错误、超时、重试和异常状态已验证。
7. API / Schema / 文档同步。
8. Docker 构建和容器启动通过。
9. CI 通过。
10. 日志可追踪且不泄漏敏感信息。
11. 兼容性和迁移影响已评估。
12. 有可复现验收证据。

状态：
- `NOT_STARTED`：未开始
- `IN_PROGRESS`：开发中
- `BLOCKED`：阻塞
- `IMPLEMENTED`：已实现，未完成全部验收
- `TESTED`：测试通过，未必生产发布
- `RELEASED`：正式发布
- `DEPRECATED`：已弃用并提供迁移说明

不得把 IMPLEMENTED 或 TESTED 写成 RELEASED。

---

# 14. AI 每次任务报告模板

```text
任务：
目标：
对应子项目/功能编号：

开发前审计：
- 当前实现：
- 缺失项：
- 风险：
- 计划修改文件：

实施结果：
- 代码变更：
- 数据库/API/Schema 变更：
- 安全与兼容性处理：

验收：
- 执行命令：
- 测试结果：
- Docker 结果：
- CI 结果：
- 未通过项：

项目进度：
- 本任务完成度：
- 子项目完成度：
- 当前阶段：
- 阻塞项：
- 下一项可自动继续的工作：
```

遇到用户授权、生产密钥、真实资金、主网部署、DNS 切换、合约部署、PR 合并或破坏性数据操作时，停在授权边界并说明原因。其他安全且无需用户操作的步骤连续完成。

---

# 15. 明确禁止事项

- 不得把项目改造成必须登录才能浏览或验证公开数据的封闭 SaaS。
- 不得将官方账户数据库或官方 API 的 VERIFIED 响应作为协议/Receipt 独立验证的信任根。
- 不得把 Registry 描述为外部链支付事实的直接验证者。
- 不得把用户提交 Tx Hash 等同于支付成功。
- 不得把未知状态、来源冲突或证据不足显示为 VERIFIED。
- 不得伪造商户、订单、支付、统计、链上交易或 Receipt。
- 不得为追求去中心化而无依据增加 Token、质押、Relay Network、专用链或复杂治理。
- 不得把产品目录条目、规划文档或代码仓库存在描述为已上线服务。

## 16. 架构文档与执行路线

- [产品架构与目标产品体系](PRODUCT_ARCHITECTURE.md)
- [独立去中心化评估](DECENTRALIZATION_REVIEW.md)
- [AI 开发路线图](AI_DEVELOPMENT_ROADMAP.md)

发生冲突时：不可妥协原则优先；产品职责和信任边界以 PRODUCT_ARCHITECTURE 为准；阶段顺序以 AI_DEVELOPMENT_ROADMAP 为准；实际完成状态必须以代码、测试、CI 和可复现验收证据为准。
