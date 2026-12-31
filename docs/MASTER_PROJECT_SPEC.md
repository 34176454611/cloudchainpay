# CloudChainPay — Master Project Specification
**全项目总需求、子项目功能清单与 AI 开发执行规范**

- 版本：1.0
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

# 2. 12 个生态组成部分、四层架构与仓库边界

CloudChainPay 正式规划保留 **12 个生态组成部分**，编号固定为 01–12。它们按职责归入四层架构：产品层、开发者层、协议与验证层、网络与基础设施层。12 项是生态能力边界，不代表 12 个独立仓库、微服务或部署单元。

| 架构层 | 编号与组成部分 | 性质 |
|---|---|---|
| 产品层 | 01 P2P 支付；02 商户支付；11 支付浏览器 | 面向个人、商户和公共查询用户的产品 |
| 开发者层 | 10 开发者平台 | 面向开发者和第三方集成方的产品与工具 |
| 协议与验证层 | 03 支付协议；05 验证引擎；06 付款证明；09 标识 | 定义开放规则、验证事实、携带证据和身份声明 |
| 网络与基础设施层 | 04 钱包适配器；07 验证网络；08 中继网络；12 基础设施 | 钱包兼容、独立运营、发现中继和自托管运行能力 |

## 2.1 12 项当前阶段与实现映射

状态截至 2026-12-31。状态代表仓库、代码、测试和部署证据，不是营销标签。

| 编号 | 组成部分 | 当前阶段 | 主要实现映射与边界 |
|---|---|---|---|
| 01 | P2P 支付 | 计划中 | 尚无独立验收的 P2P 产品；复用协议、验证引擎和付款证明，不另建重复支付引擎。 |
| 02 | 商户支付 | 已有仓库，部分实现 | `cloudchainpay-merchant` 与 `cloudchainpay-api`；商户管理和支付工作流仍需完成验收，不能宣称生产支付验证已就绪。 |
| 03 | 支付协议 | 已有仓库，规范与参考实现开发中 | `cloudchainpay-protocol`；Schema、状态规则和参考工程存在，但协议冻结及 Registry 生产部署尚未完成。 |
| 04 | 钱包适配器 | 计划中 | 尚无独立验收的适配器产品；优先建设可复用客户端/库模块，不默认拆成服务。 |
| 05 | 验证引擎 | API 中部分实现 | 主要映射到 `cloudchainpay-api`；需从 API 传输和编排逻辑中形成可独立测试、可复现的核心引擎。生产验证门槛尚未全部解决。 |
| 06 | 付款证明 | 协议中部分实现 | 格式与验证规则映射到 `cloudchainpay-protocol`，签发/导出集成映射到 API；跨语言契约冻结和独立验证仍是验收条件。 |
| 07 | 验证网络 | 研究 | 尚无生产级多运营者网络；需要先完成运营者模型、发现、故障处理和信任最小化设计。 |
| 08 | 中继网络 | 研究 | 尚无已部署的点对点中继网络；需要研究发现、拓扑、抗滥用、隐私和抗审查/故障行为。 |
| 09 | 标识 | 计划中 | Core API 已有域名控制挑战相关工作，但完整商户/运营者身份与可移植声明模型尚未验收。域名控制不等于 KYC 或法律身份认证。 |
| 10 | 开发者平台 | GitHub 文档与入口已存在，平台未完成 | 官网开发者入口及 GitHub 文档存在；完整 SDK 套件、CLI、开发者控制台和完整 API 参考尚无发布验收证据。 |
| 11 | 支付浏览器 | 计划中 | 尚无验收通过的公共浏览器；必须区分索引/发现数据与独立验证的支付事实。 |
| 12 | 基础设施 | 部分实现 | API 容器化运行与早期链观察工作已存在；完整自托管方案、生产级链适配器、多 RPC 容错和运营文档尚未验收。 |

状态词汇统一使用：计划中、研究、GitHub/文档已存在、已有仓库、部分实现、开发中、测试通过、生产验证。仓库存在、页面存在、README 存在或架构设计完成，均不能单独证明产品完成。

完整职责、去中心化边界、依赖关系和验收要求以 [PRODUCT_ARCHITECTURE.md](PRODUCT_ARCHITECTURE.md) 为准。每次更新状态必须注明日期、证据、测试版本和已知缺口。

## 2.2 产品与开发者边界

- **产品是产品：**01 P2P 支付、02 商户支付、11 支付浏览器分别面向个人支付、商户收款和公共查询，拥有独立用户流程和产品验收标准。
- **开发者是开发者：**10 开发者平台面向集成方，负责 API/OpenAPI、SDK、CLI、示例、Webhook 工具、沙箱、测试向量和兼容性套件。它不属于商户支付产品，也不等同于 Merchant Portal。
- **技术能力共享：**03 协议、05 验证引擎、06 付款证明、09 标识，以及链适配器和运行基础设施由多个产品共同使用。
- **产品不复制引擎：**P2P 与商户支付保持独立产品体验，但共享 Payment Intent、状态机、Chain Adapter、Verification Engine 和 Receipt。
- **仓库按工程需要拆分：**只有语言、独立发布、权限、安全边界、扩展或部署要求确实需要时才拆分仓库/服务。模块成熟前优先采用模块化单体与明确包边界。

## 2.3 当前仓库映射

| GitHub 仓库 | 主要职责 | 服务的生态组成部分 |
|---|---|---|
| `34176454611/cloudchainpay` | 官网、产品架构展示、项目文档和开发者入口 | 01、02、03、10、11（展示与文档，不代表后端已实现） |
| `34176454611/cloudchainpay-api` | Core API、商户流程、Intent、链观察/验证编排、Receipt、Webhook | 02、05、06、09、12 |
| `34176454611/cloudchainpay-protocol` | 开放规范、Schema、状态机、Registry 设计和参考验证测试向量 | 03、06、09 |
| `34176454611/cloudchainpay-merchant` | 商户 Portal 与商户操作体验 | 02、10（商户集成入口，不等同完整开发者平台） |
| 后续 SDK/适配器/Verifier 仓库 | 仅在独立语言、发布或部署确有必要时建立 | 04、05、06、10、12 |
| 后续独立网络运营节点 | 独立验证与中继运营 | 07、08、12 |

一个组成部分可以跨多个仓库，一个仓库也可以承载多个组成部分。不得为了编号一一对应而创建 12 个仓库或 12 个微服务。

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
- **动态表现目标：高质量、丰富、流畅且有层次的动效体验。** 不得把“减少动态效果”作为默认设计目标；应通过有目的的页面转场、滚动进入、分层视差/景深、环境光与渐变变化、数据/流程可视化动效、微交互、悬停反馈、状态切换和自然缓动，提升网站的高级感、简约感与操作反馈。
- 动效必须服务于信息层级、空间关系、状态变化或操作反馈；丰富不等于堆砌。避免无意义循环、过度弹跳、闪烁、持续抢焦点的动画和妨碍阅读的运动。
- 优先使用 transform/opacity 等合成友好属性，避免动画引起布局抖动、内容位移或明显主线程阻塞；在目标设备上以流畅接近 60fps 为设计目标，并以 Lighthouse/真实浏览器测试验证性能。
- 为 `prefers-reduced-motion` 提供完整替代体验：关闭非必要视差、自动循环和大幅位移，保留必要状态信息、可访问反馈与操作结果；不得因此让默认体验变成静态或低品质。
- 统一设计 Token、组件和图标规范。
- 无障碍：键盘操作、焦点状态、语义化结构、合理对比度。
- SEO：Metadata、Open Graph、Canonical、Sitemap、Robots。
- 性能：图片/字体优化、代码分割、缓存、Core Web Vitals。
- 测试：Playwright E2E、axe 或等效无障碍检查、lint、typecheck、build。

## 已知技术基线（须重新核实）
Next.js 15、React 19、TypeScript 5、Tailwind CSS v4、官方 shadcn/ui new-york 组件源码（Radix primitive base）、next-intl、next-themes、Lucide、Playwright 和 axe。官网 V1.0 必须统一采用 shadcn/ui；所有通用交互优先使用官方组件源码，不接受仅引入 Button/Card/Badge 的半套集成。特殊 Web3 数据可视化可以自定义，但必须复用官方基础交互组件。

## 验收
所有链接和按钮有效；中英文、浅/深色、移动端通过测试；公开功能无需登录；产品状态与真实实现一致；Docker 构建和 CI 通过。未经授权不得部署正式域名。

---

# 4. 子项目 B：Core API（cloudchainpay-api）

## 定位
Core API 是支付业务、链上观察与验证服务，向 Portal、SDK、Checkout 和第三方集成提供稳定 RESTful API。API 不是协议真实性的唯一来源；Receipt 必须具备独立验证所需的数据和规则。

## 4.1 后端语言路线（重要）

**当前：**保留现有 Python 3.12+ / FastAPI MVP，先完成支付验证、Receipt 和第三方验证闭环。

**目标：**Java 21+ + Spring Boot 作为主要生产后端开发技术栈，PostgreSQL 为关系数据库。Java 逐步接管生产 API 和业务模块。Python 在迁移期继续运行；未来是否保留为工具或 worker，由架构评审决定。

**迁移要求：**
1. 先稳定 OpenAPI、JSON Schema、错误码、状态机和跨语言测试向量。
2. Java 采用模块化单体，业务逻辑与 Web 框架分离。
3. 逐模块迁移，不做无依据的大爆炸式重写。
4. Python 与 Java 对相同 API 的字段、枚举、精度、时间、排序、签名、哈希和错误语义保持兼容。
5. 数据库迁移向前兼容；先扩展、迁移、切换，再移除旧结构。
6. 完成双实现契约测试、数据核对和回退方案后，才能切换生产流量。
7. 不得为迁移破坏现有 API、数据库数据或协议兼容性。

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
- Python / Java 对 Schema、Canonicalization、Hash、Signature 和状态机使用相同测试向量。
- 同一输入必须得到一致规范化字节、哈希和验证结论。
- 提供第三方参考验证器和测试向量。

验收：Schema、状态机和跨语言测试通过；Receipt 脱离官方 API 可独立验证；Registry 部署状态准确。

---

# 6. 子项目 D：Merchant Portal（cloudchainpay-merchant）

## 定位
独立商户管理前端和业务服务，通过 RESTful API / OpenAPI 对接 Core API。不得绕过 Core API 的商户状态、认证和权限门禁。

## 技术基线
- 前端：React + TypeScript + Vite。
- 后端：Java 21+ + Spring Boot。
- API：RESTful API，消费 Core API OpenAPI 契约。
- Docker / Docker Compose；前端可由 Nginx 提供服务。
- 当前仓库曾采用 Java 21 / Spring Boot 3.4.5，必须重新审计后再决定升级。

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

## Phase 0 — 全项目审计与契约冻结
审计所有仓库；确认架构、依赖、分支、测试、Docker 和 CI；冻结 Intent、Receipt、Schema、状态机、错误模型和 OpenAPI；建立差距清单。
**验收：**所有仓库有现状报告，关键契约有版本和测试。

## Phase 1 — Core API MVP（最高优先级）
商户注册/DNS 验证、状态门禁、API Key、Intent/幂等、Ethereum/TRON 观察与验证、Receipt、第三方验证、Webhook 基础、OpenAPI、PostgreSQL 迁移、Docker、CI、测试。
**验收：**可复现完成商户 → Intent → 链上观察/匹配 → VERIFIED 或 INDETERMINATE → Receipt → 第三方验证闭环。

## Phase 2 — Java 主生产后端迁移
Java 21+ / Spring Boot 模块化单体；稳定契约；逐模块迁移；数据库兼容；Python/Java 双实现测试；数据核对与回退。
**验收：**API、Schema、状态机、哈希、签名一致，迁移无损。

## Phase 3 — Merchant Portal
登录、商户资料/DNS、Dashboard、API Key、Orders/Payments、Receipt、Webhook 基础管理。
**验收：**独立容器运行，核心流程真实联通 API，权限门禁有效。

## Phase 4 — 官网与开发者体验
官网与真实功能一致；API/协议文档；公开 Receipt 验证入口；SDK Quick Start 和可运行示例。
**验收：**文档可随代码更新，公开工具可用，状态准确。

## Phase 5 — Checkout / SDK / 商业化
Hosted Checkout、TypeScript SDK、Java SDK、Webhook 完整重试、团队权限、报表、配额和商业服务 SLA。
**验收：**真实商户集成测试通过；商业计费不改变开放协议验证规则。

## Phase 6 — Registry 与扩展网络
Registry 合约测试/审计；授权后部署；BNB Chain 等网络；按 ADR 决定 DID/VC、智能账户或 Passkey。
**验收：**每个新网络/链上模块都有规范、测试、风险评估和准确部署状态。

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
- 不得将官方账户数据库作为协议或 Receipt 独立验证的信任根。
- 不得把 Registry 描述为外部链支付事实的直接验证者。
- 不得把用户提交 Tx Hash 等同于支付成功。
- 不得把未知状态显示为 VERIFIED。
- 不得伪造商户、订单、支付、统计、链上交易或 Receipt。
- 不得未经 ADR/授权改变 Payment ID、Nonce、Receipt、Hash、Signature 或状态机语义。
- 不得为 Java 迁移破坏 API 契约或丢失数据库数据。
- 不得在前端暴露 API Secret、私钥或内部管理凭证。
- 不得默认部署生产、部署主网合约、切换 DNS、合并 PR 或清理 Git 历史。
- 不得仅以页面能打开作为项目完成标准。

---

# 16. 首轮 AI 执行任务

第一轮只做全项目审计与实施计划，不进行大规模重写：

1. 检查官网、Core API、Protocol、Merchant Portal 四个仓库。
2. 检查 README、目录、技术栈、分支、未提交变更、CI、Docker、测试和部署配置。
3. 将本文件要求映射到真实代码路径和测试。
4. 输出功能矩阵：已完成 / 部分完成 / 未开始 / 有风险 / 不适用。
5. 重点审计 API 的 Python MVP、RESTful 设计、OpenAPI 完整性和 Java 迁移缺口。
6. 重点审计 Portal 与 API 的联通、认证和商户门禁。
7. 重点审计 Protocol 的 Schema、Receipt、跨语言确定性和 Registry 未部署边界。
8. 输出按依赖排序的实施计划、风险和可并行任务。
9. 审计完成后，按 Phase 1 优先级连续推进无需用户操作的工作。

**最终目标：交付开放、非托管、可验证、可扩展、可商业化，并且不依赖 CloudChainPay 官方平台持续在线才能验证历史支付凭证的 Web3 支付基础设施。**

## Website information architecture and documentation

The public website's primary navigation is **Products → Docs → Developers → Protocol & Ecosystem → Security → Roadmap**. About is a supporting introduction route and does not displace the six primary entries.

- **Docs** is the knowledge and technical specification center: product concepts, architecture, protocol, evidence, verification, security, operations and contribution guidance.
- **Developers** is the integration/tooling center: API Reference, OpenAPI, SDKs, Quickstart, Webhooks, CLI, Sandbox and independent verifier resources. Each resource must carry a truthful implementation status.
- The current API MVP is Python/FastAPI. Java 21+ / Spring Boot is the target production backend direction. Do not describe the target stack as already implemented.
- An illustrative purchase flow documents Payment Intent → On-chain Transfer → Evidence Binding → Deterministic Verification → Portable Receipt → Independent Verification.
- Registry is an optional claim-anchoring facility. It is not an external-chain oracle and must not be a mandatory dependency for Receipt creation or third-party verification by default.
- Receipt signatures establish issuer attribution and content integrity under the relevant protocol rules; they do not independently establish the truth or finality of external-chain transactions.
- Docs content must be bilingual, responsive, searchable within the published index, and sourced from versioned repository documents/contracts where possible. Do not claim full-text search or version switching until implemented.


---

# 14. V1.0 强制能力：Payment History Portability

Payment History Portability 是 CloudChainPay V1.0 的一级核心能力，不是可选的未来增强，也不是第 13 个生态组件。它横跨 Payment Protocol、Payment Proof、Verification Engine、Developer Platform 和 Infrastructure，由 P2P Payment、Merchant Payments 等产品共同使用。

必须实现并验收以下能力：

1. 用户/商户可导出 Payment Intent、Receipt、验证结果、链上证据引用和自己持有的订单关联数据。
2. 使用公开、版本化、语言无关的数据格式，支持兼容客户端导入、校验、冲突报告和迁移。
3. 支持自主备份与恢复，不要求官方账户或 API 在线。
4. 支持离线验证 Receipt 的 Schema、签名与内容完整性；明确离线验签不等于证明链上付款真实发生。
5. 支持通过独立 RPC、全节点或公共链数据源重新查询并验证历史交易。
6. 提供自托管历史记录/索引服务的接口与运行文档。
7. 导出文件不得包含私钥、助记词、API Secret 或其他认证秘密。
8. 订单关联、商品信息和私有业务元数据只有在付款方或商户自行保存/导出后才承诺可恢复；不得承诺从公共链自动恢复未备份的私有数据。

### Platform Shutdown Test（V1.0 验收）

模拟 CloudChainPay 官网、官方 API、数据库和托管服务全部不可用。付款方、收款方和第三方仍必须能对已保存的数据进行导入、恢复、收据完整性验证，并通过独立链数据源重新核验交易。缺失或冲突证据必须保持 INDETERMINATE。测试范围仅覆盖用户/商户实际保留的数据，不包括未备份的私有数据库内容。

详细数据模型、职责映射和验收边界见 `docs/PRODUCT_ARCHITECTURE.md` 的 Payment History Portability 章节。
