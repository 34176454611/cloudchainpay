'use client';

import {useEffect,useMemo,useState} from 'react';
import {ArrowDownToLine,ArrowRight,CheckCircle2,Code2,Copy,Pause,Play,RefreshCw,ShieldCheck,Wallet,Workflow} from 'lucide-react';
import {Badge} from '@/components/ui/badge';
import {Button} from '@/components/ui/button';
import {Card,CardContent,CardDescription,CardHeader,CardTitle} from '@/components/ui/card';
import {Tabs,TabsContent,TabsList,TabsTrigger} from '@/components/ui/tabs';
import {Progress} from '@/components/ui/progress';
import {toast} from 'sonner';
import {Alert,AlertDescription,AlertTitle} from '@/components/ui/alert';

type Stage = {id:string;title:string;short:string;summary:string;input:string;checks:string[];output:string;code:string;log:string};

export function PaymentPipeline({zh}:{zh:boolean}){
 const stages=useMemo<Stage[]>(()=>zh?[
  {id:'intent',title:'支付意图',short:'Intent',summary:'先声明这笔支付应该满足什么条件。',input:'商户、订单、网络、资产、精确金额、收款地址和有效期。',checks:['字段完整且格式正确','金额精度与资产标识明确','订单绑定与有效期明确'],output:'结构化 Payment Intent；它不是付款证明。',code:'{\n  "type": "PaymentIntent",\n  "merchant": "merchant.example",\n  "chain": "base",\n  "asset": "USDC",\n  "amount": "19.00",\n  "order_id": "order_demo_1042",\n  "expires_at": "2030-01-01T00:00:00Z"\n}',log:'POST /payment-intents\n→ Intent created\n→ awaiting on-chain transfer'},
  {id:'transfer',title:'链上转账',short:'Transfer',summary:'付款方通过自己的钱包直接向商户地址转账。',input:'钱包签名并广播的链上交易；资金不经过 CloudChainPay 托管。',checks:['网络与收款地址匹配','资产合约或原生资产正确','实际转账金额可从链上解析'],output:'公共区块链上的交易哈希与转账事件。',code:'{\n  "chain": "base",\n  "tx_hash": "0x…illustrative",\n  "from": "0x…payer",\n  "to": "0x…merchant",\n  "asset": "USDC",\n  "amount": "19.00"\n}',log:'Wallet broadcast\n→ transaction observed\n→ waiting for block inclusion'},
  {id:'evidence',title:'证据采集',short:'Evidence',summary:'从公共网络收集可复核的交易证据。',input:'交易回执、区块哈希、事件日志、Token 合约和数据来源。',checks:['交易执行成功且区块规范','核对 Transfer 事件与合约','记录确认深度和来源信息'],output:'带来源与区块位置的原始证据集合。',code:'{\n  "receipt_status": "success",\n  "block_hash": "0x…",\n  "log": {\n    "event": "Transfer",\n    "token": "0x…canonical-token",\n    "to": "0x…merchant",\n    "amount": "19000000"\n  }\n}',log:'Observer / Adapter\n→ receipt parsed\n→ evidence bundle assembled'},
  {id:'verify',title:'独立验证',short:'Verify',summary:'将链上证据与支付意图逐项比对。',input:'Intent、证据集合、版本化规则、最终性策略和独立数据源。',checks:['网络、资产、收款方和金额匹配','订单绑定、唯一性和有效期成立','重组或来源冲突不会被忽略'],output:'VERIFIED、INVALID 或 INDETERMINATE。',code:'{\n  "status": "VERIFIED",\n  "checks": {\n    "network": true,\n    "asset": true,\n    "recipient": true,\n    "amount": true,\n    "intent_binding": true,\n    "finality": true\n  }\n}',log:'Independent verifier\n→ rules evaluated\n→ result: VERIFIED (demo)'},
  {id:'receipt',title:'可移植收据',short:'Receipt',summary:'生成可以保存、转交和重新检查的支付凭证。',input:'Intent 标识、证据引用、验证结论、协议版本和完整性材料。',checks:['收据内容完整且版本明确','签名按正式协议规则验证','重新查询链上证据验证事实'],output:'可导出、迁移并由第三方独立复核的收据。',code:'{\n  "type": "PortablePaymentReceipt",\n  "protocol_version": "draft",\n  "verification": "VERIFIED",\n  "evidence_ref": "chain:base/tx:0x…",\n  "signature": "defined-by-frozen-protocol"\n}',log:'Receipt exported\n→ offline integrity check\n→ independent chain re-check'}
 ]:[
  {id:'intent',title:'Payment Intent',short:'Intent',summary:'Declare the conditions this payment is expected to satisfy.',input:'Merchant, order, network, asset, exact amount, recipient and expiry.',checks:['Required fields and formats are valid','Asset identity and amount precision are explicit','Order binding and validity window are defined'],output:'A structured Payment Intent—not proof of payment.',code:'{\n  "type": "PaymentIntent",\n  "merchant": "merchant.example",\n  "chain": "base",\n  "asset": "USDC",\n  "amount": "19.00",\n  "order_id": "order_demo_1042",\n  "expires_at": "2030-01-01T00:00:00Z"\n}',log:'POST /payment-intents\n→ Intent created\n→ awaiting on-chain transfer'},
  {id:'transfer',title:'On-chain Transfer',short:'Transfer',summary:'The payer sends funds directly to the merchant from their own wallet.',input:'A blockchain transaction broadcast by the payer; CloudChainPay never takes custody.',checks:['Network and recipient match the Intent','Token contract or native asset is correct','Actual transferred amount is parsed from chain data'],output:'A public transaction hash and transfer event.',code:'{\n  "chain": "base",\n  "tx_hash": "0x…illustrative",\n  "from": "0x…payer",\n  "to": "0x…merchant",\n  "asset": "USDC",\n  "amount": "19.00"\n}',log:'Wallet broadcast\n→ transaction observed\n→ waiting for block inclusion'},
  {id:'evidence',title:'Evidence Collection',short:'Evidence',summary:'Collect independently inspectable transaction evidence from public networks.',input:'Transaction receipt, block hash, event logs, token contract and source provenance.',checks:['Execution succeeded in a canonical block','Transfer event and token contract are checked','Confirmations, finality and source provenance are recorded'],output:'A raw evidence bundle with source and block location.',code:'{\n  "receipt_status": "success",\n  "block_hash": "0x…",\n  "log": {\n    "event": "Transfer",\n    "token": "0x…canonical-token",\n    "to": "0x…merchant",\n    "amount": "19000000"\n  }\n}',log:'Observer / Adapter\n→ receipt parsed\n→ evidence bundle assembled'},
  {id:'verify',title:'Independent Verification',short:'Verify',summary:'Compare chain evidence against the Payment Intent, field by field.',input:'Intent, evidence bundle, versioned rules, finality policy and independent data sources.',checks:['Network, asset, recipient and amount match','Order binding, uniqueness and expiry hold','Reorgs and source conflicts are handled conservatively'],output:'VERIFIED, INVALID or INDETERMINATE.',code:'{\n  "status": "VERIFIED",\n  "checks": {\n    "network": true,\n    "asset": true,\n    "recipient": true,\n    "amount": true,\n    "intent_binding": true,\n    "finality": true\n  }\n}',log:'Independent verifier\n→ rules evaluated\n→ result: VERIFIED (demo)'},
  {id:'receipt',title:'Portable Receipt',short:'Receipt',summary:'Create a payment record that can be retained, transferred and re-checked.',input:'Intent reference, evidence references, verification result, protocol version and integrity material.',checks:['Receipt content and version are explicit','Signature follows the frozen protocol rules','Chain evidence can be independently retrieved'],output:'An exportable receipt for independent third-party review.',code:'{\n  "type": "PortablePaymentReceipt",\n  "protocol_version": "draft",\n  "verification": "VERIFIED",\n  "evidence_ref": "chain:base/tx:0x…",\n  "signature": "defined-by-frozen-protocol"\n}',log:'Receipt exported\n→ offline integrity check\n→ independent chain re-check'}
 ],[zh]);
 const snippets=useMemo<Record<string,string>>(()=>zh?{
  intent:'const intent = {\n  merchant: merchantId,\n  recipient: merchantWallet,\n  chain: "base",\n  asset: "USDC",\n  amount: "19.00",\n  orderId\n};',
  transfer:'const txHash = await wallet.sendTransfer({\n  to: intent.recipient,\n  asset: intent.asset,\n  amount: intent.amount\n});',
  evidence:'const evidence = await observer.getEvidence({\n  chain: intent.chain,\n  txHash\n});',
  verify:'const result = await independentVerifier.verify({\n  intent,\n  evidence,\n  policyVersion\n});\nif (result.status !== "VERIFIED") {\n  // Do not fulfill on uncertainty.\n}',
  receipt:'const receipt = createPortableReceipt({\n  intent, evidence, result, protocolVersion\n});\nawait verifyReceiptIntegrityOffline(receipt, retainedPublicKeys);'
 }:{
  intent:'const intent = {\n  merchant: merchantId,\n  recipient: merchantWallet,\n  chain: "base",\n  asset: "USDC",\n  amount: "19.00",\n  orderId\n};',
  transfer:'const txHash = await wallet.sendTransfer({\n  to: intent.recipient,\n  asset: intent.asset,\n  amount: intent.amount\n});',
  evidence:'const evidence = await observer.getEvidence({\n  chain: intent.chain,\n  txHash\n});',
  verify:'const result = await independentVerifier.verify({\n  intent,\n  evidence,\n  policyVersion\n});\nif (result.status !== "VERIFIED") {\n  // Never fulfill on uncertainty.\n}',
  receipt:'const receipt = createPortableReceipt({\n  intent, evidence, result, protocolVersion\n});\nawait verifyReceiptIntegrityOffline(receipt, retainedPublicKeys);'
 },[zh]);
 const [active,setActive]=useState('intent');
 const [playing,setPlaying]=useState(false);
 useEffect(()=>{const media=window.matchMedia('(prefers-reduced-motion: reduce)');if(!playing||media.matches)return;const timer=window.setInterval(()=>setActive(id=>{const index=stages.findIndex(s=>s.id===id);return stages[(index+1)%stages.length].id;}),5200);const stop=()=>{if(media.matches)setPlaying(false);};media.addEventListener('change',stop);return()=>{window.clearInterval(timer);media.removeEventListener('change',stop);};},[playing,stages]);
 const index=stages.findIndex(s=>s.id===active);
 return <section className="container py-24 sm:py-28" aria-label={zh?"支付流程":"END-TO-END PAYMENT PIPELINE"} aria-labelledby="payment-pipeline-title">
  <div className="max-w-3xl"><p className="v1-kicker">{zh?'端到端支付流程':'END-TO-END PAYMENT PIPELINE'}</p><h2 id="payment-pipeline-title" className="mt-5 text-3xl font-semibold tracking-[-.045em] sm:text-5xl">{zh?'从支付意图到可独立验证的收据':'From payment intent to an independently verifiable receipt.'}</h2><p className="muted mt-5 text-base leading-8">{zh?'五个连续阶段，展示支付条件、链上转账、证据采集、独立验证和可移植收据如何衔接。':'Five connected stages show how payment conditions, on-chain transfer, evidence collection, independent verification and portable receipts fit together.'}</p></div>
  <Card className="mt-10 overflow-hidden border-[var(--line)] shadow-xl shadow-slate-950/[.04]">
   <CardHeader className="border-b border-[var(--line)] bg-[var(--surface)] sm:flex-row sm:items-center sm:justify-between">
    <div><div className="flex items-center gap-2"><Workflow size={17}/><CardTitle className="text-base">{zh?'交互式支付管道':'Interactive payment pipeline'}</CardTitle><Badge variant="secondary">{zh?'概念演示':'Concept demo'}</Badge></div><CardDescription className="mt-2">{zh?'示例数据，不连接实时 RPC，不创建真实收据。自动播放需手动启动，并遵循系统减少动态效果设置。':'Illustrative data only. No live RPC calls or real receipts are produced. Auto-play is opt-in and respects reduced-motion preferences.'}</CardDescription></div>
    <div className="flex items-center gap-2">
     <Button type="button" size="sm" variant="outline" onClick={()=>setActive('intent')}><RefreshCw size={14}/>{zh?'重播':'Restart'}</Button>
     <Button type="button" size="sm" onClick={()=>{if(!playing&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){toast.info(zh?"系统已启用减少动态效果，自动播放已关闭。":"Auto-play is disabled by your reduced-motion setting.");return;}setPlaying(v=>!v);}}>{playing?<Pause size={14}/>:<Play size={14}/>} {playing?(zh?'暂停':'Pause'):(zh?'自动播放':'Auto play')}</Button>
    </div>
   </CardHeader>
   <CardContent className="p-4 sm:p-7">
    <Tabs value={active} onValueChange={setActive}>
     <TabsList className="grid h-auto w-full grid-cols-5 gap-1 bg-[var(--bg)] p-1">
      {stages.map((stage,i)=><TabsTrigger key={stage.id} value={stage.id} className="min-w-0 flex-col gap-1 rounded-md px-1 py-3 text-[10px] sm:text-xs"><span className="font-mono text-[9px] text-foreground">0{i+1}</span><span className="text-center leading-tight">{stage.short}</span></TabsTrigger>)}
     </TabsList>
     {stages.map((stage,i)=><TabsContent key={stage.id} value={stage.id} className="mt-6 animate-in fade-in slide-in-from-bottom-2 duration-300 motion-reduce:animate-none focus-visible:outline-none">
      <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
       <div className="space-y-5">
        <div><div className="flex items-center gap-2"><Badge variant="secondary">STEP 0{i+1}</Badge>{i===index?<Badge variant="secondary" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">{zh?'当前阶段':'ACTIVE'}</Badge>:null}</div><h3 className="mt-4 text-2xl font-semibold tracking-tight">{stage.title}</h3><p className="muted mt-2 text-sm leading-7">{stage.summary}</p></div>
        <div><p className="text-[10px] font-bold tracking-[.14em] text-[var(--muted)]">{zh?'输入':'INPUT'}</p><p className="mt-2 text-sm leading-6">{stage.input}</p></div>
        <div><p className="text-[10px] font-bold tracking-[.14em] text-[var(--muted)]">{zh?'关键检查':'KEY CHECKS'}</p><ul className="mt-2 space-y-2">{stage.checks.map(item=><li key={item} className="flex items-start gap-2 text-sm leading-6"><CheckCircle2 size={15} className="mt-1 shrink-0 text-emerald-600"/><span>{item}</span></li>)}</ul></div>
        <div className="rounded-xl border border-blue-500/20 bg-blue-500/[.05] p-4"><p className="text-[10px] font-bold tracking-[.14em] text-blue-700 dark:text-blue-300">{zh?'输出':'OUTPUT'}</p><p className="mt-2 text-sm leading-6">{stage.output}</p></div>
       </div>
       <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0b1220] text-slate-100">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3"><div className="flex items-center gap-2 text-xs font-semibold"><Code2 size={14}/>{zh?'技术数据 / JSON':'TECHNICAL DATA / JSON'}</div><div className="flex items-center gap-2"><Badge variant="outline" className="border-slate-700 bg-slate-800 text-slate-200">{zh?'示例':'ILLUSTRATIVE'}</Badge><Button type="button" size="sm" variant="ghost" className="h-7 gap-1 px-2 text-[10px] text-slate-300 hover:bg-white/10 hover:text-white" onClick={async()=>{try{await navigator.clipboard.writeText(stage.code);toast.success(zh?'示例 JSON 已复制':'Example JSON copied');}catch{toast.error(zh?'无法访问剪贴板':'Clipboard unavailable');}}}><Copy size={12}/>{zh?'复制':'Copy'}</Button></div></div>
        <pre className="min-h-[220px] overflow-x-auto p-4 text-[11px] leading-6 text-sky-100 sm:p-5 sm:text-xs"><code>{stage.code}</code></pre>
        <div className="border-t border-white/10 px-4 py-4"><p className="mb-2 flex items-center gap-2 text-[10px] font-bold tracking-[.13em] text-blue-300"><Code2 size={13}/>{zh?'集成伪代码 · 非已发布 SDK/API':'INTEGRATION PSEUDOCODE · NOT A RELEASED SDK/API'}</p><pre className="overflow-x-auto whitespace-pre-wrap text-[11px] leading-5 text-slate-200">{snippets[stage.id]}</pre></div>
        <div className="border-t border-white/10 px-4 py-4"><p className="mb-2 flex items-center gap-2 text-[10px] font-bold tracking-[.13em] text-emerald-300"><Wallet size={13}/>{zh?'传输日志':'PROCESS LOG'}</p><pre className="whitespace-pre-wrap text-[11px] leading-5 text-slate-300">{stage.log}</pre></div>
       </div>
      </div>
     </TabsContent>)}
    </Tabs>
    <Progress value={(index+1)*20} aria-label={zh?"进度":"Pipeline progress"} className="mt-6 h-1.5"/>
    <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-5"><p className="muted text-xs">{zh?'收据签名完整性与链上交易真实性是两种不同的验证。':'Receipt signature integrity and on-chain transaction truth are separate verification tasks.'}</p><Button variant="ghost" size="sm" onClick={()=>setActive(stages[(index+1)%stages.length].id)}>{zh?'下一阶段':'Next stage'}<ArrowRight size={14}/></Button></div>
   </CardContent>
  </Card>
 </section>;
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
