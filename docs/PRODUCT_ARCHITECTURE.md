# CloudChainPay 产品体系与目标架构

- 版本：1.0
- 日期：2026-12-31
- 状态：目标架构基线，不代表全部功能已实现
- 范围：全生态产品设计；当前唯一审计入口为本主仓库

## 1. 产品定位

CloudChainPay 是面向 Web3 的开放式、非托管支付意图与支付事实验证基础设施。它不仅帮助商户发起收款流程，更要让商户、付款方和第三方能够依据公开协议、链上证据和可复现规则，独立判断某笔交易是否满足某个 Payment Intent。

必须分离四个对象：

1. **Payment Intent**：商户或其授权主体对预期支付条件的声明。
2. **Evidence**：来自指定公链的交易、日志、区块和数据来源证据。
3. **Verification**：依据指定协议版本、链配置和规则对 Intent 与 Evidence 执行的确定性判断。
4. **Receipt**：绑定 Intent、Evidence、验证规则、验证结果和签发者声明的可携带记录。

官方 API 可以提供采集、计算、存储和通知服务，但不能成为支付事实或历史 Receipt 有效性的唯一信任来源。

## 2. 不可妥协原则

- 非托管：用户使用自有钱包直接支付；CloudChainPay 不接管资金、私钥或助记词。
- 开放协议：Intent、Evidence、Receipt、状态机、签名和验证规则公开、版本化、可跨语言实现。
- 独立验证：公开验证无需官方账户；离线可完成的步骤不得依赖官方服务器。
- 可替代运营：官方 API、Observer、Portal 和 Checkout 可以收费，但第三方可实现兼容服务。
- 可迁移：商户可以导出 Intent、Receipt、配置和必要审计数据；停止订阅不能导致历史凭证失效。
- 诚实状态：未知、来源冲突、证据不足或无法确认最终性的情况必须为 INDETERMINATE。
- 无 Token 依赖：不发行项目 Token，不以挖矿、质押奖励或代币补贴作为核心网络成立条件。
- 不滥用链上：只将需要公共共识、公开可验证或跨主体协调的数据上链；业务索引、日志和报表不应为了 Web3 叙事而上链。

## 3. 最终产品组合

产品组合按用户价值和职责划分，不等同于独立仓库数量。

### 3.1 CloudChainPay Protocol — 开放协议（战略核心）

定义术语、威胁模型、Payment Intent、Payment Binding、状态机、Evidence Manifest、Receipt、Canonicalization、Hash、Signature、Chain/Asset Profile、兼容性和版本治理。提供公开 Schema、规范文本、跨语言测试向量及参考实现。第三方应能不依赖官方 API 创建兼容 Intent、解析 Receipt 并执行协议定义的验证。

Registry 是可选的身份/声明锚定组件，不是协议本身的信任根，也不证明其他链上的转账事实。

### 3.2 CloudChainPay Verifier — 独立验证产品（战略核心）

一个共享验证核心，多种交付形态：Web Verifier、CLI、SDK/库和可自托管服务。至少区分：
- 凭证完整性：Schema、Canonicalization、Hash、Signature、关联关系。
- 支付事实：链、交易、资产、地址、金额、区块、确认/最终性和 Payment Binding。
- 证据来源：RPC/节点/第三方 Observer 的来源、时间、完整性和已知限制。

验证器必须逐项报告验证范围，区分 VALID、INVALID、INDETERMINATE。离线模式只声明实际能验证的部分；不能把签名有效表述为链上支付已确认。

### 3.3 Payment Infrastructure — 支付基础设施（官方商业服务 + 可替代实现）

包含 RESTful Core API、Payment Intent Service、Chain Adapter、Observer Service、Verification Engine、Receipt Service、Webhook 和业务存储。优先模块化单体，不因模块名称而提前拆分微服务。

官方可以提供高可用 API 和观察服务；第三方可以替代其中任一服务。API 数据库是业务索引和运营存储，不是支付事实的最终来源。

### 3.4 Merchant & Checkout — 商户和支付体验

包含 Merchant Authority、商户管理界面、Hosted Checkout、嵌入式 Widget、API Key、团队权限、订单管理和数据导出。官方 Portal/Checkout 可中心化托管；商户必须能够管理自己的授权密钥、导出数据，并选择兼容的第三方 API/Checkout。

### 3.5 Developer Ecosystem — 开发者生态

包含 TypeScript/Java SDK、按实际需求提供的其他语言 SDK、OpenAPI 客户端、示例、测试向量、集成指南和兼容性测试套件。SDK 是工具，不是独立信任层；调用官方 API 不等于独立验证。

### 3.6 Official Website — 官方网站

品牌、产品说明、生态导航、协议/开发者文档、路线图和公开工具入口。官网不是支付验证后端。公开文档和验证功能不应强制登录。

## 4. 官网现有 12 项生态目录的收敛方案

官网当前代码列出的 12 项是：P2P Payments、Merchant Payments、Payment Protocol、Wallet Adapter、Verification Engine、Payment Proof、Verifier Network、Relay Network、Identity、Developer Platform、Explorer、Infrastructure。它们不是 12 个同等层级的独立产品。

| 当前条目 | 目标归属 | 处理意见 |
|---|---|---|
| P2P Payments | 可选支付体验/集成场景 | 先验证真实需求；不是协议核心，不单独立项 |
| Merchant Payments | Merchant & Checkout + Payment Infrastructure | 业务入口，不包装成协议核心 |
| Payment Protocol | Protocol | 保留战略核心 |
| Wallet Adapter | Developer Ecosystem / Merchant & Checkout | 钱包连接和签名适配模块 |
| Verification Engine | Payment Infrastructure + Verifier | 业务服务与独立验证库共享规则，运行边界分开 |
| Payment Proof | Protocol + Verifier | 不是独立产品，由 Evidence Manifest 和 Receipt 规范承载 |
| Verifier Network | 未来开放参与机制 | 先交付单机独立 Verifier，不立即建设网络 |
| Relay Network | 暂缓/待需求证明 | 尚无明确核心问题证明需要专用中继网络 |
| Identity | Merchant Authority / 身份绑定模块 | 不立即建设通用身份平台 |
| Developer Platform | Official Website + Developer Ecosystem | 文档、SDK、工具整合 |
| Explorer | Verifier / 公共查询界面 | 先做 Receipt/Evidence 查询，避免成为依赖官方索引的通用浏览器 |
| Infrastructure | 横向运行能力 | Docker、数据库、节点和部署不是独立产品 |

收敛规则：
- Receipt Verification 是能力；Public Verifier 是产品入口；CLI/SDK 是分发形态，共享验证核心。
- Observer 是运行服务；Adapter 是链特定实现；Evidence 是输出，不拆成多个早期产品。
- Hosted Checkout 与 Payment Widget 是同一支付体验的托管/嵌入形态。
- Webhook、Analytics、API Key 和团队管理属于商户运营能力。
- Documentation 是横向文档体系，不是业务产品。

## 5. 信任架构与数据流

Merchant Authority 授权 Intent → Checkout 展示支付条件 → 用户钱包直接向目标网络转账 → 一个或多个 Observer 获取链上 Evidence → Verifier 根据 Intent、Evidence 和规则版本重算结果 → Receipt 固化输入、证据引用/证明、规则版本、结果和签发者声明 → 商户、付款方和第三方独立验证。

每份 Receipt 必须回答：Intent 签名者是谁、是否有权代表 Merchant ID；Evidence 来自哪个网络、节点/Provider、区块高度和区块哈希；使用哪个规则版本和 Chain Profile；证据是否足以独立重算，还是仍依赖 RPC 提供者的诚实性。

Receipt 签名只证明对应签名主体签发/认可了数据，不自动证明链上转账真实。普通 RPC 返回的交易 JSON 不自动等于密码学包含证明。各链应定义证据等级，例如可信 RPC 查询、独立节点交叉核对、轻客户端/包含证明或链特定状态证明。不能假设所有链具备相同的无信任验证能力。

## 6. Payment Binding 是协议必需设计

必须明确链上交易如何关联到 Payment Intent。按网络能力提供绑定 Profile，例如合约调用/事件携带 Payment ID、链原生 Memo/Reference、每单独立收款地址，或地址+资产+金额+时间窗口等弱绑定方式。

每种方式必须定义重放、重复认领、并发订单、部分付款、超额付款、重复付款和歧义处理，并标明保证等级。弱绑定产生歧义时返回 INDETERMINATE，不得把启发式匹配宣传为强密码学绑定。

## 7. Merchant Authority 与身份

分离以下概念：
- Domain Control：某主体在特定时间能够控制域名 DNS/HTTPS 配置。
- Wallet Control：某主体能够对指定钱包完成挑战签名。
- Merchant Authority：哪些密钥/主体有权创建或签发某 Merchant 的 Intent、轮换或撤销授权。
- Operator Account：谁可以登录官方 Portal 执行业务操作。
- Legal/KYC Identity：如未来需要，作为独立可选合规层。

DNS 验证不等于法律实体认证；钱包登录不自动等于商户所有权；登录签名不等于支付授权或 Token Allowance。密钥轮换、撤销、恢复、授权范围和历史签名验证必须有明确规则。

## 8. 去中心化边界

| 类别 | 能力 | 目标 |
|---|---|---|
| 开放/可独立运行 | Protocol、Schema、测试向量、确定性验证、CLI/SDK、兼容实现 | 无官方账户/服务器依赖，可复制和自托管 |
| 部分去中心化 | Observer、Evidence、Registry、Merchant Authority、多方验证 | 多运营主体、证据可复核、依赖透明、单点可替代 |
| 可中心化运营 | 官网、官方 API、Portal、Checkout、Webhook、报表、计费、SLA | 官方可收费，但不能控制协议和独立验证 |

每个组件必须说明控制权、数据来源、运营依赖、替代路径、故障影响和验证者是否需要信任单一主体。

## 9. 商业化边界

可收费：官方 API、托管 Observer、高可用数据、Checkout/Portal 高级功能、Webhook、Analytics、企业部署、SLA 和技术支持。

必须开放：协议、Schema、测试向量、基础验证规则、Receipt 导出、离线验证能力和公开验证入口。商业收费购买运营便利、性能、可用性和支持，不购买对支付事实的定义权。

商户应能导出 Intent、Receipt、Merchant 配置、Webhook 配置和必要审计数据。停止订阅不能使历史凭证失效。

## 10. 明确暂缓事项

在独立验证闭环和真实用户需求得到证明前，不优先建设需要代币/质押/复杂治理的 Observer/Verifier Network、专用 Relay Network、通用 DID 平台、专用支付链或索引链、过早微服务拆分、重复的 Proof/Verifier 产品、以及未证明必要性的多链扩张。

## 11. 成功标准

CloudChainPay 只有在以下场景通过可复现测试后，才能声称实现独立验证核心：
1. 官方 API 完全不可用时，第三方仍能使用导出的 Receipt 和公开规范验证可验证部分。
2. 更换 RPC Provider 后，Verifier 能重新获取并核验所需证据，或明确返回 INDETERMINATE。
3. 不同语言实现对相同测试向量得到一致结果。
4. Receipt 明确区分签名有效、证据完整和支付事实已验证。
5. 商户可以迁移数据、密钥和服务提供者，不丢失历史凭证。
6. 至少存在一个不由官方 API 控制的兼容验证实现。

本文件定义目标架构，不表示上述标准已实现。
