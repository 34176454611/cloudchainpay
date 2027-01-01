'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowDownToLine, Code2, RefreshCw, ShieldCheck, Wallet, Workflow } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle, Badge, Card, CardDescription, CardHeader, CardTitle } from '@/components/primitives';

type Stage = {
  id: string; title: string; eyebrow: string; summary: string;
  points: string[]; codeTitle: string; code: string; visualTitle: string;
};

const sample = (lines: string[]) => lines.join('\n');

function buildStages(zh: boolean): Stage[] {
  const shared = [
    {
      id: 'intent',
      title: zh ? '商户定义支付条件。' : 'The merchant defines the payment conditions.',
      eyebrow: zh ? '01 · 创建支付意图' : '01 · CREATE PAYMENT INTENT',
      summary: zh
        ? '商户通过自己的业务系统创建并授权 Payment Intent（支付意图），明确支付义务及其约束条件。它描述商户期望收到什么资产、在哪条网络上完成支付，以及如何识别对应订单；支付意图本身不是付款证明。'
        : 'The merchant creates and authorizes a Payment Intent in its own business system. It defines the asset, network, recipient and order relationship expected for the obligation. An Intent describes what should be paid; it is not proof that payment occurred.',
      points: zh ? [
        'Merchant Identity：商户身份及授权关系。',
        'Payment ID：标识一笔支付义务，在指定 Registry Namespace 范围内唯一。',
        'Asset Reference：明确网络与资产身份，不能只依赖 USDC、USDT 等资产简称。',
        'Recipient & Amount：指定预期收款方与精确金额。',
        'Order Commitment：按协议规则形成订单关联承诺，而非仅凭普通订单号文本。',
      ] : [
        'Merchant Identity: merchant identity and authorization relationship.',
        'Payment ID: unique within its designated Registry Namespace.',
        'Asset Reference: identifies the network and asset, not merely a ticker such as USDC or USDT.',
        'Recipient & Amount: specifies the expected recipient and exact amount.',
        'Order Commitment: binds the order under protocol rules, not plain order-number text alone.',
      ],
      codeTitle: 'payment-intent · illustrative shape',
      code: sample([
        '{','  "type": "PAYMENT_INTENT",','  "mode": "ILLUSTRATIVE",','  "merchant_id": "MERCHANT-DEMO",','  "payment_id": "PAY-DEMO-001",',
        '  "payment_conditions": {','    "network": "NETWORK-REF-DEMO",','    "asset": "ASSET-REF-DEMO",','    "amount": "19.00",','    "recipient": "RECIPIENT-DEMO"','  },',
        '  "order_commitment": "COMMITMENT-DEMO",','  "merchant_signature": {','    "algorithm": "Ed25519",','    "purpose": "AUTHENTICATE_PAYMENT_INTENT"','  }','}'
      ]),
      visualTitle: zh ? '商户授权一组明确的付款条件，等待付款方通过自托管钱包完成转账。' : 'The merchant authorizes explicit payment conditions before the payer acts.',
    },
    {
      id: 'transfer',
      title: zh ? '付款方通过自己的钱包完成转账。' : 'The payer transfers funds from their own wallet.',
      eyebrow: zh ? '02 · 链上转账' : '02 · ON-CHAIN TRANSFER',
      summary: zh
        ? '付款人使用自托管钱包向支付意图指定的收款方转账。交易由对应区块链网络处理并记录，资金直接进入收款方地址。CloudChainPay 不托管资金、不持有私钥，也不代替用户签署交易。'
        : 'The payer uses a self-custody wallet to transfer funds to the recipient specified by the Intent. The blockchain processes and records the transaction, sending funds directly to the recipient. CloudChainPay does not custody funds, hold private keys or sign transactions for users.',
      points: zh ? [
        'Self-Custody Wallet：付款人控制自己的钱包与私钥。',
        'Transaction Hash：用于定位链上交易，不单独证明它属于哪笔订单。',
        'Sender / Recipient：从链上交易或事件中解析实际付款人与收款方。',
        'Asset / Amount：核对实际资产身份及原始数量。',
        'Block / Finality：记录区块定位，并按网络规则评估最终性。',
      ] : [
        'Self-Custody Wallet: the payer controls the wallet and private keys.',
        'Transaction Hash: locates a chain transaction; it does not bind the transfer to an order.',
        'Sender / Recipient: parsed from the transaction or on-chain events.',
        'Asset / Amount: verify the actual asset identity and raw quantity.',
        'Block / Finality: assess finality under network-specific rules.',
      ],
      codeTitle: 'on-chain-transfer · illustrative shape',
      code: sample([
        '{','  "network": "NETWORK-REF-DEMO",','  "transaction_hash": "0xDEMO...",','  "sender": "SENDER-DEMO",','  "recipient": "RECIPIENT-DEMO",',
        '  "asset_reference": "ASSET-REF-DEMO",','  "amount": "19.00",','  "block_reference": "BLOCK-DEMO",','  "execution_status": "SUCCESS",','  "mode": "ILLUSTRATIVE"','}'
      ]),
      visualTitle: zh ? '钱包签署并广播交易；区块链网络负责执行与记录，平台不接触支付资金。' : 'The wallet signs and broadcasts; the blockchain executes and records the transfer.',
    },
    {
      id: 'evidence',
      title: zh ? '将支付意图与实际转账建立关联。' : 'Bind the payment intent to the actual transfer.',
      eyebrow: zh ? '03 · 支付绑定与证据登记' : '03 · PAYMENT BINDING & REGISTRY',
      summary: zh
        ? '交易哈希本身不能证明付款属于哪笔订单。Payment Binding 根据原始支付意图检查网络、资产、收款方、金额及订单关联承诺，再将支付义务与具体转账定位信息关联。Registry 记录商户授权的声明，不是外部链转账真实性的最终证明。'
        : 'A transaction hash alone cannot prove which order a payment belongs to. Payment Binding checks the network, asset, recipient, amount and order commitment against the original Intent. The Registry records a merchant-authorized claim; it is not final proof that an external transfer occurred.',
      points: zh ? [
        'Payment Binding：关联 Payment ID 与 Transaction Locator。',
        'Asset / Recipient / Amount：依据链上证据核对资产、收款方和精确金额。',
        'Order Commitment：按协议规则检查订单关联，防止仅凭订单号文本认领。',
        'Registry Claim：记录商户授权声明，不充当外部链转账预言机。',
        'Namespace：Payment ID 的唯一性限定在指定 Registry Namespace 内。',
      ] : [
        'Payment Binding: associates the Payment ID with a Transaction Locator.',
        'Asset / Recipient / Amount: compare against chain evidence.',
        'Order Commitment: check the order relationship under protocol rules.',
        'Registry Claim: records a merchant-authorized assertion; it is not an external-chain oracle.',
        'Namespace: Payment ID uniqueness is scoped to the designated Registry Namespace.',
      ],
      codeTitle: 'payment-binding · illustrative shape',
      code: sample([
        '{','  "payment_id": "PAY-DEMO-001",','  "transaction_locator": {','    "network": "NETWORK-REF-DEMO",','    "transaction_hash": "0xDEMO..."','  },',
        '  "binding_checks": {','    "network": "PENDING",','    "asset": "PENDING",','    "recipient": "PENDING",','    "amount": "PENDING",','    "order_commitment": "PENDING"','  },',
        '  "registry_claim": {','    "issuer": "MERCHANT-DEMO",','    "meaning": "MERCHANT_AUTHORIZED_CLAIM"','  }','}'
      ]),
      visualTitle: zh ? '支付绑定关联意图与转账证据；Registry 只记录商户声明，不替代独立链上核验。' : 'Binding links the Intent to transfer evidence; the Registry records a claim, not chain truth.',
    },
    {
      id: 'verify',
      title: zh ? '验证者依据协议规则独立检查证据。' : 'A verifier independently checks the evidence.',
      eyebrow: zh ? '04 · 独立验证' : '04 · INDEPENDENT VERIFICATION',
      summary: zh
        ? 'Independent Verifier 根据协议规则、商户授权信息、支付意图、Registry 声明及实际区块链证据，独立评估支付是否满足约定条件。不能仅依赖 CloudChainPay API 的状态，也不能把单一 RPC 服务的数据自动视为可信事实。'
        : 'An Independent Verifier evaluates the payment against protocol rules, merchant authorization, the Intent, Registry claim and actual blockchain evidence. It must not rely solely on a CloudChainPay API status or automatically treat one RPC provider as authoritative.',
      points: zh ? [
        'Intent & Authorization：检查支付意图内容及商户授权。',
        'Registry：检查声明及其 Namespace 上下文。',
        'Chain Evidence：独立检查交易执行结果、事件、资产与收款方。',
        'Finality：按具体网络规则评估确认与重组风险。',
        'Fail-closed：关键证据缺失、冲突或无法验证时，不得判定为 VERIFIED。',
      ] : [
        'Intent & Authorization: validate the Intent and merchant authorization.',
        'Registry: inspect the claim and its Namespace context.',
        'Chain Evidence: independently inspect execution, events, asset and recipient.',
        'Finality: assess confirmations and reorganization risk under network-specific rules.',
        'Fail-closed: missing, conflicting or unverifiable critical evidence must not produce VERIFIED.',
      ],
      codeTitle: 'verification-report · illustrative shape',
      code: sample([
        '{','  "payment_id": "PAY-DEMO-001",','  "checks": {','    "intent_authorization": "PENDING",','    "registry_claim": "PENDING",',
        '    "chain_evidence": "PENDING",','    "finality": "PENDING",','    "source_independence": "PENDING"','  },','  "result": "NOT_VERIFIED",','  "mode": "ILLUSTRATIVE"','}'
      ]),
      visualTitle: zh ? '验证器执行可复核的规则；证据不足或来源冲突时保持未验证状态。' : 'The verifier applies reproducible rules and remains unverified when evidence is insufficient or conflicting.',
    },
    {
      id: 'receipt',
      title: zh ? '形成可保存、传递和重新检查的收据。' : 'Create a receipt that can be retained, shared and re-checked.',
      eyebrow: zh ? '05 · 可携带支付收据' : '05 · PORTABLE PAYMENT RECEIPT',
      summary: zh
        ? 'Protocol 定义可携带 Payment Receipt 的结构与验证目标，包含支付标识、支付意图关联、交易定位、证据清单及完整性材料。现有仓库包含收据完整性规范与参考组件；完整生产级收据签发和独立验证服务仍在建设中。收据是证据载体，不会自动保证链上真实性。'
        : 'The Protocol defines a portable Payment Receipt structure and verification goals, including payment identity, Intent linkage, transaction location, an evidence manifest and integrity material. The repository includes receipt-integrity specifications and reference components; a complete production receipt-issuance and independent-verification service remains under development. A receipt is an evidence container, not an automatic guarantee of on-chain truth.',
      points: zh ? [
        'Payment ID：关联原始支付义务。',
        'Transaction Locator：定位对应网络上的交易。',
        'Evidence Manifest：描述收据引用的证据材料。',
        'Receipt Integrity：检查收据内容完整性；不等同于链上交易真实性验证。',
        '不将 Ed25519 表述为 Receipt 签名算法；它用于认证 Payment Intent 的商户授权。',
        'Independent Re-verification：第三方需使用兼容工具和可获取的链上证据重新检查。',
      ] : [
        'Payment ID: links back to the original payment obligation.',
        'Transaction Locator: locates the transaction on its network.',
        'Evidence Manifest: describes the evidence referenced by the receipt.',
        'Receipt Integrity: checks receipt-content integrity; distinct from on-chain transaction verification.',
        'Ed25519 is not presented as the Receipt signature algorithm; it authenticates the merchant Payment Intent authorization.',
        'Independent Re-verification: third parties need compatible tools and available chain evidence.',
      ],
      codeTitle: 'payment-receipt · illustrative shape',
      code: sample([
        '{','  "receipt_id": "RECEIPT-DEMO-001",','  "payment_id": "PAY-DEMO-001",','  "transaction_locator": {','    "network": "NETWORK-REF-DEMO",',
        '    "transaction_hash": "0xDEMO..."','  },','  "evidence_manifest": ["EVIDENCE-REF-DEMO"],','  "integrity_material": "INTEGRITY-MATERIAL-DEMO",',
        '  "portability": "DESIGN_TARGET"','}'
      ]),
      visualTitle: zh ? '收据可以脱离原平台保存和传递；第三方能否重新验证，取决于工具兼容性与证据可获取性。' : 'A receipt can be retained and shared outside the platform; re-verification depends on compatible tools and accessible evidence.',
    },
  ];
  return shared;
}

export function PaymentPipeline({ zh }: { zh: boolean }) {
  const stages = useMemo(() => buildStages(zh), [zh]);
  const [active, setActive] = useState('intent');
  const index = Math.max(0, stages.findIndex((item) => item.id === active));
  const stage = stages[index];
  const labels = zh ? ['支付意图', '链上转账', '支付绑定与证据登记', '独立验证', '可移植收据'] : ['Payment Intent', 'On-chain Transfer', 'Payment Binding & Registry', 'Independent Verification', 'Portable Receipt'];

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-pipeline-stage]'));
    if (!nodes.length) return;
    let frame = 0;
    const update = () => {
      if (window.innerWidth < 1024) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const marker = window.innerHeight * 0.38;
        let current = nodes[0];
        let distance = Number.POSITIVE_INFINITY;
        for (const node of nodes) {
          const rect = node.getBoundingClientRect();
          const next = marker < rect.top ? rect.top - marker : marker > rect.bottom ? marker - rect.bottom : 0;
          if (next < distance) { distance = next; current = node; }
        }
        const id = current.dataset.pipelineStage;
        if (id) setActive(id);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const activate = (id: string) => {
    setActive(id);
    const target = document.querySelector<HTMLElement>('[data-pipeline-stage="' + id + '"]');
    if (target && window.innerWidth >= 1024) {
      target.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  };

  return (
    <section className="container py-24 sm:py-28" aria-label={zh ? '端到端支付流程' : 'END-TO-END PAYMENT PIPELINE'} aria-labelledby="payment-pipeline-title">
      <div className="max-w-4xl">
        <p className="v1-kicker">{zh ? '端到端支付流程' : 'END-TO-END PAYMENT PIPELINE'}</p>
        <h2 id="payment-pipeline-title" className="mt-5 text-3xl font-semibold tracking-[-.045em] sm:text-5xl">
          {zh ? '从支付意图到可独立验证的收据' : 'From payment intent to an independently verifiable receipt.'}
        </h2>
        <p className="muted mt-5 text-base leading-8">
          {zh
            ? '五个连续阶段，展示支付条件、链上转账、支付绑定与证据登记、独立验证和可携带收据如何衔接。验证应依据协议规则与可检查的链上证据，而不是仅依赖 CloudChainPay API 的单方面状态。'
            : 'Five connected stages show how payment conditions, on-chain transfer, payment binding and evidence registration, independent verification and portable receipts fit together. Verification relies on protocol rules and inspectable chain evidence—not a CloudChainPay API status alone.'}
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,.92fr)_minmax(0,1.08fr)] lg:items-start">
        <div className="order-2 min-w-0 lg:order-1">
          <div className="story-steps divide-y divide-[var(--line)]">
            {stages.map((item) => (
              <article key={item.id} id={'pipeline-' + item.id} data-pipeline-stage={item.id} aria-labelledby={'pipeline-' + item.id + '-title'} className={'sstep min-w-0 py-12 lg:min-h-[54vh] lg:py-16 ' + (active === item.id ? 'sstep-active' : '')}>
                <p className="font-mono text-[11px] font-bold tracking-[.16em] text-blue-700 dark:text-blue-300">{item.eyebrow}</p>
                <h3 id={'pipeline-' + item.id + '-title'} className="mt-4 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">{item.title}</h3>
                <p className="mt-3 text-[10px] font-semibold tracking-[.12em] text-[var(--muted)]">{active === item.id ? (zh ? '当前阶段 · VISUALIZED ABOVE' : 'VISUALIZED ABOVE') : (zh ? '滚动查看此阶段' : 'SCROLL TO ACTIVATE')}</p>
                <p className="muted mt-4 max-w-2xl text-sm leading-8 sm:text-base">{item.summary}</p>
                <ul className="mt-5 space-y-2.5">
                  {item.points.map((point) => <li key={point} className="flex gap-3 text-sm leading-7"><span aria-hidden="true" className="mt-[11px] size-1.5 shrink-0 rounded-full bg-blue-600/70" /><span>{point}</span></li>)}
                </ul>
                <div className="mobile-code mt-7 lg:hidden">
                  <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)]">
                    <div className="border-b border-[var(--line)] bg-[var(--accent-surface)] px-4 py-3 font-mono text-[10px] font-semibold tracking-wide text-[var(--muted)]">{item.codeTitle}</div>
                    <pre className="max-w-full overflow-x-auto p-4 text-[11px] leading-6 sm:text-xs"><code>{item.code}</code></pre>
                    <p className="border-t border-[var(--line)] px-4 py-3 text-[11px] leading-5 text-[var(--muted)]">{zh ? '示意结构 · 非正式 Schema / API 响应 · 不代表真实链上交易' : 'ILLUSTRATIVE SHAPE · NOT A FORMAL SCHEMA OR API RESPONSE · NOT A REAL ON-CHAIN TRANSACTION'}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="pipeline-sticky order-1 z-10 lg:order-2 lg:sticky lg:top-24 lg:self-start" aria-label={zh ? '支付流程动态图与技术示例' : 'Payment flow diagram and technical examples'}>
          <div className="sv-frame overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_18px_55px_rgba(15,23,42,.07)]">
            <div className="sv-diagram border-b border-[var(--line)] bg-[var(--surface)] px-3 pb-3 pt-5 sm:px-5">
              <svg className="dg block h-auto w-full" viewBox="0 0 612 240" role="img" aria-label={zh ? '五阶段支付流程：支付意图、链上转账、支付绑定、独立验证、可携带收据' : 'Five stages: Payment Intent, on-chain transfer, payment binding, independent verification and portable receipt'}>
                <path className="link" d="M114 110 H132 M236 110 H254 M358 110 H376 M480 110 H498" fill="none" stroke="var(--line)" strokeWidth="1.5" />
                <path className="flow f0" d="M114 110 H132 M236 110 H254 M358 110 H376 M480 110 H498" fill="none" stroke="#2563eb" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="5 9" />
                <g className={'node' + (index === 0 ? ' active' : '')} transform="translate(10 54)">
                  <rect width="104" height="112" rx="14" /><g className="ic" transform="translate(36 14)"><rect x="8" y="4" width="16" height="24" rx="2" /><path d="M12 11h8M12 16h8M12 21h5" /></g>
                  <text className={zh ? 'stage-id' : ''} x="52" y="72" textAnchor="middle">{zh ? 'payment-intent' : 'Intent'}</text><text className="sub" x="52" y="91" textAnchor="middle">{zh ? '（支付意图）' : 'Amount · Asset · To'}</text><text className="sub detail" x="52" y="108" textAnchor="middle">{zh ? '金额 · 资产 · 地址' : ''}</text>
                </g>
                <g className={'node' + (index === 1 ? ' active' : '')} transform="translate(132 54)">
                  <rect width="104" height="112" rx="14" /><g className="ic" transform="translate(36 14)"><path d="M8 14h16l-4-4M28 22H12l4 4" /></g>
                  <text className={zh ? 'stage-id' : ''} x="52" y="72" textAnchor="middle">{zh ? 'on-chain-transfer' : 'Transfer'}</text><text className="sub" x="52" y="91" textAnchor="middle">{zh ? '（链上转账）' : 'Network · Tx'}</text><text className="sub detail" x="52" y="108" textAnchor="middle">{zh ? '网络 · 交易' : ''}</text>
                </g>
                <g className={'node' + (index === 2 ? ' active' : '')} transform="translate(254 54)">
                  <rect width="104" height="112" rx="14" /><g className="ic" transform="translate(36 14)"><path d="M14 22l8-8M11 18l-2 2a5 5 0 007 7l3-3M25 18l2-2a5 5 0 00-7-7l-3 3" /></g>
                  <text className={zh ? 'stage-id' : ''} x="52" y="72" textAnchor="middle">{zh ? 'payment-binding' : 'Binding'}</text><text className="sub" x="52" y="91" textAnchor="middle">{zh ? '（支付绑定）' : 'Intent ↔ Tx'}</text><text className="sub detail" x="52" y="108" textAnchor="middle">{zh ? '意图 ↔ 转账' : ''}</text>
                </g>
                <g className={'node' + (index === 3 ? ' active' : '')} transform="translate(376 54)">
                  <rect width="104" height="112" rx="14" /><g className="ic" transform="translate(36 14)"><circle cx="16" cy="16" r="10" /><path d="M24 24l8 8M12 16l3 3 5-5" /></g>
                  <text className={zh ? 'stage-id' : ''} x="52" y="72" textAnchor="middle">{zh ? 'independent-verification' : 'Verify'}</text><text className="sub" x="52" y="91" textAnchor="middle">{zh ? '（独立验证）' : 'Evidence · Rules'}</text><text className="sub detail" x="52" y="108" textAnchor="middle">{zh ? '公开证据 · 规则' : ''}</text>
                </g>
                <g className={'node' + (index === 4 ? ' active' : '')} transform="translate(498 54)">
                  <rect width="104" height="112" rx="14" /><g className="ic" transform="translate(36 14)"><path d="M8 4h16v24l-4-2.4-4 2.4-4-2.4-4 2.4z" /><path d="M13 15l3 3 5-6" /></g>
                  <text className={zh ? 'stage-id' : ''} x="52" y="72" textAnchor="middle">{zh ? 'payment-receipt' : 'Receipt'}</text><text className="sub" x="52" y="91" textAnchor="middle">{zh ? '（可移植收据）' : 'Portable · Integrity'}</text><text className="sub detail" x="52" y="108" textAnchor="middle">{zh ? '可携带 · 完整性' : ''}</text>
                </g>
                <text x="8" y="22" className="lbl">ILLUSTRATIVE</text><text x="604" y="228" textAnchor="end" className="lbl">PAY-DEMO-001</text>
              </svg>
            </div>

            <div className="sv-code bg-[var(--surface)]">
              <div className="sv-tabs flex gap-1 overflow-x-auto border-b border-[var(--line)] bg-[var(--surface)] px-3 pt-2" role="tablist" aria-label={zh ? '技术示例阶段' : 'Technical example stages'}>
                {stages.map((item, i) => (
                  <button key={item.id} type="button" role="tab" aria-selected={index === i} id={'pipeline-code-tab-' + item.id} tabIndex={index === i ? 0 : -1}
                    className={'sv-tab shrink-0 border-b-2 px-3 py-3 text-[10px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ' + (index === i ? 'border-blue-600 bg-[var(--surface)] text-[var(--fg)]' : 'border-transparent text-[var(--muted)] hover:text-[var(--fg)]')}
                    onClick={() => activate(item.id)}
                    onKeyDown={(event) => {
                      const next = event.key === 'ArrowRight' ? (i + 1) % stages.length : event.key === 'ArrowLeft' ? (i - 1 + stages.length) % stages.length : event.key === 'Home' ? 0 : event.key === 'End' ? stages.length - 1 : -1;
                      if (next >= 0) { event.preventDefault(); document.getElementById('pipeline-code-tab-' + stages[next].id)?.focus(); activate(stages[next].id); }
                    }}>
                    {['payment-intent', 'on-chain-transfer', 'payment-binding', 'verification-report', 'payment-receipt'][i]}
                  </button>
                ))}
              </div>
              <div className="sv-panel min-h-[300px] overflow-auto p-4 sm:min-h-[330px] sm:p-5" id={'pipeline-code-panel-' + stage.id} role="tabpanel" aria-labelledby={'pipeline-code-tab-' + stage.id}>
                <p className="mb-3 text-[10px] font-semibold tracking-wide text-[var(--muted)]">{stage.codeTitle}</p>
                <pre className="overflow-x-auto text-[11px] leading-6 sm:text-xs"><code>{stage.code}</code></pre>
                <p className="mt-4 border-t border-[var(--line)] pt-3 text-[11px] leading-5 text-[var(--muted)]">{zh ? '演示结构 · 非正式 Schema / API 响应 · 不连接实时 RPC · 不生成真实收据' : 'Illustrative shape · not a formal schema or API response · no live RPC · no real receipt is generated'}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 border-t border-[var(--line)] px-4 py-3 sm:px-5">
              {stages.map((item, i) => <span key={item.id} className={'h-1.5 flex-1 rounded-full transition-colors ' + (i <= index ? 'bg-blue-600' : 'bg-[var(--line)]')} />)}
              <span className="ml-2 shrink-0 font-mono text-[10px] text-[var(--muted)]">{String(index + 1).padStart(2, '0')} / 05</span>
            </div>
          </div>
          <h3 className="mt-4 text-lg font-semibold tracking-tight sm:text-xl" aria-live="polite">{labels[index]}</h3>
          <p className="muted mt-2 text-sm leading-7">
            {zh
              ? '说明：所有字段均为演示占位值，不代表正式协议 Schema 或真实 API 响应。Payment Intent 的 Ed25519 商户签名用于认证商户授权；它不应被描述为 Payment Receipt 的签名算法。'
              : 'Note: All fields are illustrative placeholders, not a formal protocol schema or live API response. The Ed25519 merchant signature authenticates the Payment Intent; Ed25519 is not presented as the Receipt signature algorithm.'}
          </p>
        </aside>
      </div>
    </section>
  );
}


export function PaymentHistoryPortability({zh}:{zh:boolean}){
 const items=zh?[
  ['历史导出','将支付意图、收据、证据引用和订单关联信息导出为开放格式。',ArrowDownToLine],
  ['历史导入','将备份导入兼容客户端或自建服务，避免锁定在单一平台。',RefreshCw],
  ['自主备份','付款方与商户分别保存自己的业务记录、收据和恢复材料。',Wallet],
  ['离线完整性验证','无需连接官方 API，即可检查已有收据的签名和内容完整性。',ShieldCheck],
  ['独立链上查询','通过独立 RPC 或区块浏览器重新取得公开交易证据。',Workflow],
  ['自托管历史','允许商户或第三方运行自己的历史索引与查询服务。',Workflow],
  ['开放数据格式','公开、版本化的数据结构支持第三方实现与长期迁移。',Code2]
 ]:[
  ['Export','Export payment intents, receipts, evidence references and order bindings in an open format.',ArrowDownToLine],
  ['Import','Restore backups in compatible clients or self-hosted services without platform lock-in.',RefreshCw],
  ['Own backups','Payers and merchants retain their own business records, receipts and recovery material.',Wallet],
  ['Offline integrity checks','Check receipt signatures and content integrity without calling the official API.',ShieldCheck],
  ['Independent chain lookup','Retrieve public transaction evidence through independent RPC providers or explorers.',Workflow],
  ['Self-hosted history','Run your own history index and query service as a merchant or third party.',Workflow],
  ['Open data format','Versioned, documented schemas support independent implementations and long-term migration.',Code2]
 ];
 return <section className="border-y py-24 sm:py-28" style={{borderColor:'var(--line)',background:'color-mix(in srgb,var(--surface) 62%,var(--bg))'}} aria-labelledby="history-portability-title">
  <div className="container">
   <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
    <div><Badge variant="secondary" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">{zh?'V1.0 强制验收目标':'V1.0 CORE REQUIREMENT'}</Badge><h2 id="history-portability-title" className="mt-5 text-3xl font-semibold tracking-[-.045em] sm:text-5xl">{zh?'你的支付历史，始终属于你。':'Your payment history belongs to you.'}</h2><p className="muted mt-5 text-base leading-8">{zh?'即使 CloudChainPay 官方平台停止运营，付款方和收款方仍可使用自己保存的数据、开放协议和公共区块链，恢复可恢复的历史并独立验证支付。':'If CloudChainPay stops operating, payers and merchants can still use their own records, open specifications and public blockchains to restore recoverable history and independently verify payments.'}</p><p className="muted mt-4 text-sm leading-7">{zh?'平台不应成为支付历史的唯一所有者、唯一存储位置或永久验证依赖。':'The platform must not be the sole owner, storage location or permanent verification dependency for payment history.'}</p><p className="muted mt-3 text-xs leading-6">{zh?'这是 V1.0 强制验收目标；各项工具只有完成实现和测试后才会标记为可用。':'This is a mandatory V1.0 acceptance target; individual tools will be marked available only after implementation and testing.'}</p><div className="mt-7 flex flex-wrap gap-2">{(zh?['导出','导入','备份','离线验证','独立链上查询','自托管','开放数据格式']:['Export','Import','Backup','Offline Verify','Independent Lookup','Self-hosted','Open Data Format']).map(x=><Badge key={x} variant="secondary">{x}</Badge>)}</div></div>
    <div className="grid gap-3 sm:grid-cols-2">{items.map(([title,desc,Icon],i)=>{const I=Icon as typeof Wallet;return <Card key={title as string} className="h-full transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-lg"><CardHeader className="gap-3"><div className="flex items-center justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"><I size={19}/></span><span className="text-xs font-mono text-[var(--muted)]">0{i+1}</span></div><CardTitle className="text-base">{title as string}</CardTitle><CardDescription>{desc as string}</CardDescription></CardHeader></Card>})}</div>
   </div>
   <Alert role="note" className="mt-8 border-amber-500/25 bg-amber-500/[.045]"><ShieldCheck size={17}/><AlertTitle><h3 className="font-semibold">{zh?'平台退出边界':'Platform shutdown boundary'}</h3></AlertTitle><AlertDescription><p className="leading-7">{zh?'公共链上交易仍可查询；已保存的收据可检查签名与完整性；订单与业务关系只有在付款方或商户保存了对应数据时才能恢复。未备份的私有数据库内容无法保证恢复。':'Public on-chain transfers remain queryable; saved receipts can be checked for signature and integrity; order/business relationships can only be restored when the payer or merchant retained the relevant data. Unbacked private database contents cannot be guaranteed recoverable.'}</p></AlertDescription></Alert>
  </div>
 </section>;
}
