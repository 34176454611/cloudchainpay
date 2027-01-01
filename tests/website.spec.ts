import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes=['/','/products','/docs','/docs/payment-evidence-flow','/protocol','/developers','/about','/security','/roadmap'];
for(const route of routes){
  test(`English route renders: ${route}`,async({page})=>{
    await page.goto(route);
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('h1')).toBeVisible();
    await expect(page).toHaveTitle(/CloudChainPay/);
  });
  test(`Simplified Chinese route renders: ${route}`,async({page})=>{
    await page.goto(`/zh-CN${route==='/'?'':route}`);
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('h1')).toBeVisible();
    await expect(page).toHaveTitle(/CloudChainPay/);
  });
}

test('hero visual presents multi-chain payment evidence in both locales',async({page})=>{
  await page.goto('/');
  const visual=page.getByRole('region',{name:'HOW PAYMENT VERIFICATION WORKS'});
  await expect(visual).toBeVisible();
  for(const label of ['Payment Intent','Public blockchain','Independent verification','Portable Receipt']){
    await expect(visual.getByText(label,{exact:true})).toBeVisible();
  }
  await page.goto('/zh-CN/');
  const visualZh=page.getByRole('region',{name:'支付验证如何工作'});
  await expect(visualZh).toBeVisible();
  for(const label of ['支付意图','公共区块链','独立验证','可移植收据']){
    await expect(visualZh.getByText(label,{exact:true})).toBeVisible();
  }
});


test('homepage removes redundant playground and product catalogue and synchronizes pipeline stages',async({page})=>{
  await page.setViewportSize({width:1440,height:1000});
  await page.goto('/');
  await expect(page.locator('#scenario')).toHaveCount(0);
  await expect(page.getByRole('heading',{name:'Three user-facing products. One open payment verification stack.'})).toHaveCount(0);
  const pipeline=page.locator('section[aria-labelledby="payment-pipeline-title"]');
  const visual=pipeline.locator('.pipeline-sticky');
  await expect(visual).toHaveCSS('position','sticky');
  for(const [id,title] of [['intent','Payment Intent'],['transfer','On-chain Transfer'],['evidence','Payment Binding & Registry'],['verify','Independent Verification'],['receipt','Portable Receipt']]){
    await page.locator(`[data-pipeline-stage="${id}"]`).scrollIntoViewIfNeeded();
    await expect(visual.getByRole('heading',{name:title,exact:true})).toBeVisible();
    await expect(page.locator(`[data-pipeline-stage="${id}"]`)).toContainText('VISUALIZED ABOVE');
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto('/');
  await expect(page.locator('.pipeline-sticky')).toHaveCSS('position','static');
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth);
  expect(overflow).toBe(false);
  await expect(pipeline.locator('.mobile-code p')).toHaveCount(5);
  await expect(pipeline.locator('[data-pipeline-stage="receipt"] li').filter({hasText:/^Ed25519 is not presented as the Receipt signature algorithm/})).toBeVisible();
  await expect(pipeline.locator('[data-pipeline-stage="receipt"]')).toContainText('complete production receipt-issuance and independent-verification service remains under development');
  await page.goto('/zh-CN/');
  await expect(page.locator('#scenario')).toHaveCount(0);
  await expect(page.getByRole('heading',{name:'三个面向用户的产品，共用一个开放支付验证底座。'})).toHaveCount(0);
  const pipelineZh=page.locator('section[aria-labelledby="payment-pipeline-title"]');
  await expect(pipelineZh.locator('.mobile-code p')).toHaveCount(5);
  await expect(pipelineZh.locator('[data-pipeline-stage="receipt"] li').filter({hasText:/^不将 Ed25519 表述为 Receipt 签名算法/})).toBeVisible();
  await expect(pipelineZh.locator('[data-pipeline-stage="receipt"]')).toContainText('完整生产级收据签发和独立验证服务仍在建设中');
  for(const [id] of [['intent'],['transfer'],['evidence'],['verify'],['receipt']]){
    const stage= pipelineZh.locator('[data-pipeline-stage="'+id+'"]');
    await stage.scrollIntoViewIfNeeded();
    await expect(stage.locator('.mobile-code')).toBeVisible();
    await expect(stage.locator('.mobile-code pre code')).toBeVisible();
  }
});
test('trust-boundary cards are distinct and height-aligned in both locales',async({page})=>{
  await page.setViewportSize({width:1440,height:1000});
  for(const locale of [
    {path:'/',heading:'Payment evidence and trust boundaries',labels:['Merchant claims','Public chain records','Independent verification','Receipt ownership']},
    {path:'/zh-CN/',heading:'支付证据模型与信任边界',labels:['商户声明','公共链记录','独立验证','收据持有']}
  ]){
    await page.goto(locale.path);
    const section=page.locator('section').filter({has:page.getByRole('heading',{name:locale.heading,exact:true})});
    const cards=section.locator('article > div');
    await expect(cards).toHaveCount(4);
    for(const label of locale.labels) await expect(section.getByRole('heading',{name:label,exact:true})).toBeVisible();
    const heights=await cards.evaluateAll(nodes=>nodes.map(node=>Math.round(node.getBoundingClientRect().height)));
    expect(Math.max(...heights)-Math.min(...heights)).toBeLessThanOrEqual(1);
  }
  await page.goto('/');
  const fontFamily=await page.locator('body').evaluate(node=>getComputedStyle(node).fontFamily);
  expect(fontFamily).toContain('PingFang SC');
});
test('hero network animation respects reduced motion',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  await expect(page.locator('.ccp-hv-step').first()).toHaveCSS('transition-duration','0s');
});

test('theme toggle switches between light and dark',async({page})=>{
  await page.goto('/');
  const toggle=page.getByRole('button',{name:'Toggle color theme'});
  await toggle.click();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await toggle.click();
  await expect(page.locator('html')).not.toHaveClass(/dark/);
});

test('mobile navigation exposes all primary pages',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto('/');
  const menu=page.getByRole('button',{name:'Open navigation menu'});
  await menu.click();
  const nav=page.locator('#mobile-navigation');
  await expect(nav).toBeVisible();
  for(const label of ['Products','Docs','Developers','Protocol & Ecosystem','Security','Roadmap']){
    await expect(nav.getByRole('link',{name:label,exact:true})).toBeVisible();
  }
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth);
  expect(overflow).toBe(false);
  await page.keyboard.press('Escape');
  await expect(nav).toBeHidden();
  await expect(menu).toBeFocused();
});

test('reduced-motion preference suppresses decorative and pipeline motion',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  const duration=await page.locator('button').first().evaluate(el=>getComputedStyle(el).transitionDuration);
  expect(parseFloat(duration)).toBeLessThanOrEqual(0.001);
  await expect(page.locator('.dg .flow')).toHaveCSS('animation-name','none');
});

test('public pages pass automated WCAG accessibility checks',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  const failures=[];
  for(const route of routes){
    for(const localePath of [route, `/zh-CN${route==='/'?'':route}`]){
      await page.goto(localePath);
      await page.waitForTimeout(400);
      const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
      if(results.violations.length)failures.push({route:localePath,violations:results.violations.map(v=>({id:v.id,impact:v.impact,description:v.help,nodes:v.nodes.map(n=>({target:n.target,html:n.html,failureSummary:n.failureSummary}))}))});
    }
  }
  expect(failures,'light theme WCAG violations').toEqual([]);
});

test('internal navigation targets only implemented public routes',async({page})=>{
  for(const route of routes){
    for(const localePath of [route, `/zh-CN${route==='/'?'':route}`]){
      await page.goto(localePath);
      const invalid=await page.locator('a[href^="/"]').evaluateAll(anchors=>anchors.map(anchor=>{
        const path=new URL(anchor.getAttribute('href')||'/',window.location.href).pathname;
        return path.replace(/^\/zh-CN(?=\/|$)/,'')||'/';
      }).filter(path=>!['/','/products','/docs','/docs/payment-evidence-flow','/protocol','/developers','/about','/security','/roadmap','/sitemap.xml'].includes(path)));
      expect(invalid, `unexpected internal links on ${localePath}`).toEqual([]);
    }
  }
});

test('dark theme pages pass automated WCAG accessibility checks',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  await page.evaluate(()=>localStorage.setItem('theme','dark'));
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/dark/);
  const failures=[];
  for(const route of routes){
    for(const localePath of [route, `/zh-CN${route==='/'?'':route}`]){
      await page.goto(localePath);
      await expect(page.locator('html')).toHaveClass(/dark/);
      await page.waitForTimeout(400);
      const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
      if(results.violations.length)failures.push({route:localePath,violations:results.violations.map(v=>({id:v.id,impact:v.impact,description:v.help,nodes:v.nodes.map(n=>({target:n.target,html:n.html,failureSummary:n.failureSummary}))}))});
    }
  }
  expect(failures,'dark theme WCAG violations').toEqual([]);
});

test('product catalogue exposes all twelve ecosystem components',async({page})=>{
  await page.goto('/products');
  for(const label of ['P2P Payment','Merchant Payments','Payment Explorer','Developer Platform','Payment Protocol','Verification Engine','Payment Proof','Identity','Wallet Adapters','Verification Network','Relay Network','Infrastructure']){
    await expect(page.locator('main').getByRole('heading',{name:label,exact:true})).toBeVisible();
  }
});

test('public pages do not link to legacy subproject implementation branches',async({page})=>{
  for(const route of ['/','/products','/docs','/protocol','/developers','/roadmap']){
    await page.goto(route);
    const legacy=await page.locator('a[href*="cloudchainpay-api"],a[href*="cloudchainpay-merchant"],a[href*="cloudchainpay-protocol"]').count();
    expect(legacy, `legacy subproject links on ${route}`).toBe(0);
  }
});

test('desktop product menu exposes the three user-facing products',async({page})=>{
  await page.goto('/');
  const nav=page.getByRole('navigation',{name:'Primary navigation'});
  await nav.getByRole('button',{name:/Products/}).click();
  const menu=page.getByRole('group',{name:'Product menu'});
  await expect(menu).toBeVisible();
  for(const label of ['P2P Payment','Merchant Payments','Payment Explorer']){
    await expect(menu.getByRole('link',{name:new RegExp(label)})).toBeVisible();
  }
});

test('Docs search filters the bilingual documentation catalogue',async({page})=>{
  await page.goto('/docs');
  const search=page.getByRole('textbox',{name:'Search documentation'});
  await search.fill('Registry');
  await expect(page.getByRole('heading',{name:'Open protocol & data model'})).toBeVisible();
  await expect(page.getByText('Showing 1 of 11 topics')).toBeVisible();
  await page.goto('/zh-CN/docs');
  await page.getByRole('textbox',{name:'搜索文档'}).fill('Registry');
  await expect(page.getByRole('heading',{name:'开放协议与数据模型'})).toBeVisible();
});


test('documentation explains portable history and offline verification boundaries',async({page})=>{
  await page.goto('/docs');
  await expect(page.getByRole('heading',{name:'What remains verifiable if the platform goes away?'})).toBeVisible();
  await page.getByRole('button',{name:/Does offline receipt verification prove the on-chain payment/}).click();
  await expect(page.getByText(/Offline signature verification checks the issuer, signature and receipt integrity/)).toBeVisible();
  await page.goto('/zh-CN/docs');
  await expect(page.getByRole('heading',{name:'平台退出后，哪些能力仍然成立？'})).toBeVisible();
});

test('payment evidence flow documents Registry as optional and non-authoritative',async({page})=>{
  await page.goto('/docs/payment-evidence-flow');
  await expect(page.getByRole('navigation',{name:'Documentation navigation'})).toBeVisible();
  await expect(page.getByRole('navigation',{name:'On this page'})).toBeVisible();
  await expect(page.getByText('Registry: an optional claim-anchoring layer',{exact:true})).toBeVisible();
  await expect(page.getByText(/must not require the Registry to be online or available/)).toBeVisible();
  await page.goto('/zh-CN/docs/payment-evidence-flow');
  await expect(page.getByText('Registry：可选的声明锚定层',{exact:true})).toBeVisible();
  await page.setViewportSize({width:390,height:844});
  await page.goto('/zh-CN/docs/payment-evidence-flow');
  const toc=page.getByRole('button',{name:'本页目录'});
  await expect(toc).toBeVisible();
  await toc.click();
  await expect(page.getByRole('link',{name:'01 · Payment Intent'})).toBeVisible();
});
