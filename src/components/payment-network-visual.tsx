'use client';

import {useTranslations} from 'next-intl';
import {ArrowDownLeft,ArrowUpRight,Check,CheckCircle2,FileCheck2,Globe2,ShieldCheck} from 'lucide-react';

export function PaymentNetworkVisual(){
  const t=useTranslations('hero');
  return <div className="network-visual" role="img" aria-label={t('visualLabel')}>
    <div className="network-visual__ambient network-visual__ambient--one"/>
    <div className="network-visual__ambient network-visual__ambient--two"/>
    <div className="network-visual__topline"><span className="network-visual__eyebrow">CLOUDCHAINPAY / NETWORK</span><span className="network-visual__live"><i/> {t('visualLive')}</span></div>
    <svg className="network-visual__wires" viewBox="0 0 560 440" fill="none" aria-hidden="true">
      <defs><linearGradient id="wire-gradient" x1="70" y1="220" x2="490" y2="220" gradientUnits="userSpaceOnUse"><stop stopColor="#60A5FA" stopOpacity=".12"/><stop offset=".5" stopColor="#3B82F6" stopOpacity=".9"/><stop offset="1" stopColor="#34D399" stopOpacity=".25"/></linearGradient></defs>
      <path className="network-visual__wire" d="M90 220H195M365 220H470M280 85V150M280 290V355M90 220L160 110M470 220L400 110M90 220L160 330M470 220L400 330" stroke="url(#wire-gradient)" strokeWidth="1.5" strokeDasharray="5 7"/>
      <path className="network-visual__wire network-visual__wire--flow" d="M90 220H195M365 220H470" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="90" cy="220" r="4" fill="#60A5FA"/><circle cx="470" cy="220" r="4" fill="#34D399"/>
    </svg>
    <div className="network-visual__orbit network-visual__orbit--outer"/><div className="network-visual__orbit network-visual__orbit--inner"/>
    <div className="network-visual__core"><div className="network-visual__core-ring"><div className="network-visual__core-icon"><ShieldCheck size={34}/></div></div><span className="network-visual__core-label">CCP / VERIFY</span></div>
    <div className="network-visual__node network-visual__node--merchant"><span className="network-visual__node-icon"><Globe2 size={17}/></span><span><b>{t('visualMerchant')}</b><small>IDENTITY</small></span></div>
    <div className="network-visual__node network-visual__node--chain"><span className="network-visual__node-icon network-visual__node-icon--green"><CheckCircle2 size={17}/></span><span><b>{t('visualNetwork')}</b><small>ON-CHAIN</small></span></div>
    <div className="network-visual__node network-visual__node--intent"><span className="network-visual__node-icon"><FileCheck2 size={17}/></span><span><b>{t('visualIntent')}</b><small>STRUCTURED</small></span></div>
    <div className="network-visual__node network-visual__node--receipt"><span className="network-visual__node-icon network-visual__node-icon--green"><Check size={17}/></span><span><b>{t('visualReceipt')}</b><small>PORTABLE PROOF</small></span></div>
    <div className="network-visual__packet network-visual__packet--one"/><div className="network-visual__packet network-visual__packet--two"/>
    <div className="network-visual__proof-card"><div className="network-visual__proof-icon"><CheckCircle2 size={15}/></div><div><b>{t('visualVerified')}</b><small>{t('visualVerifiedNote')}</small></div><ArrowUpRight size={15} className="network-visual__proof-arrow"/></div>
    <div className="network-visual__caption"><span>{t('visualCaption')}</span><span className="network-visual__caption-mark">01 — 04</span></div>
  </div>;
}
