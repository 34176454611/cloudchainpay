import type {MetadataRoute} from 'next';

const base='https://cloudchainpay.com';
const routes=['','products','docs','docs/payment-evidence-flow','protocol','developers','about','security','roadmap'];

export default function sitemap():MetadataRoute.Sitemap{
  return routes.flatMap(route=>{
    const path=route?'/'+route:'/';
    const zhPath='/zh-CN'+(route?'/'+route:'');
    return [
      {url:base+path,alternates:{languages:{en:base+path,'zh-CN':base+zhPath}}},
      {url:base+zhPath,alternates:{languages:{en:base+path,'zh-CN':base+zhPath}}}
    ];
  });
}
