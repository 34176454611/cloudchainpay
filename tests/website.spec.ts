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


test('homepage payment pipeline pins its visual and follows all five scroll stages',async({page})=>{
  await page.goto('/');
  const pipeline=page.getByRole('region',{name:'END-TO-END PAYMENT PIPELINE'});
  await expect(pipeline).toBeVisible();
  await expect(pipeline.locator('.pipeline-sticky')).toHaveCSS('position','sticky');
  for(const [id,title] of [['intent','Payment Intent'],['transfer','On-chain Transfer'],['evidence','Evidence Collection'],['verify','Independent Verification'],['receipt','Portable Receipt']]){
    await page.locator(`[data-pipeline-stage="${id}"]`).scrollIntoViewIfNeeded();
    await expect(pipeline.getByRole('heading',{name:title,exact:true})).toBeVisible();
  }
  await expect(page.getByRole('heading',{name:'Your payment history belongs to you.'})).toBeVisible();
  await expect(page.getByRole('heading',{name:'User-owned history'})).toBeVisible();
  await page.goto('/zh-CN/');
  const pipelineZh=page.getByRole('region',{name:'端到端支付流程'});
  await expect(pipelineZh.locator('.pipeline-sticky')).toHaveCSS('position','sticky');
  for(const [id,title] of [['intent','支付意图'],['transfer','链上转账'],['evidence','证据采集'],['verify','独立验证'],['receipt','可移植收据']]){
    await page.locator(`[data-pipeline-stage="${id}"]`).scrollIntoViewIfNeeded();
    await expect(pipelineZh.getByRole('heading',{name:title,exact:true})).toBeVisible();
  }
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

test('reduced-motion preference suppresses decorative animation and auto-play',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  const duration=await page.locator('button').first().evaluate(el=>getComputedStyle(el).transitionDuration);
  expect(parseFloat(duration)).toBeLessThanOrEqual(0.001);
  await page.getByRole('button',{name:'Auto play'}).click();
  await expect(page.getByText('Auto-play is disabled by your reduced-motion setting.')).toBeVisible();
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
  await nav.getByRole('button',{name:/Products/}).hover();
  const menu=page.getByRole('group',{name:'Product menu'});
  await expect(menu).toBeVisible();
  for(const label of ['P2P Payment','Merchant Payments','Payment Explorer']){
    await expect(menu.getByRole('link',{name:new RegExp(label)})).toBeVisible();
  }
});

test('interactive payment playground handles edge-case evidence conservatively',async({page})=>{
  await page.goto('/');
  const scenario=page.locator('#scenario');
  await expect(scenario).toBeVisible();
  const chooseScenario=async(label:string)=>{await scenario.click();await page.getByRole('option',{name:label}).click();};
  await chooseScenario('Exact payment');
  await expect(page.getByText('VERIFIED',{exact:true}).first()).toBeVisible();
  await chooseScenario('Partial payment');
  await expect(page.getByText('INDETERMINATE',{exact:true}).first()).toBeVisible();
  await chooseScenario('Overpayment');
  await expect(page.getByText('INDETERMINATE',{exact:true}).first()).toBeVisible();
  await chooseScenario('Duplicate transaction claim');
  await expect(page.getByText('INDETERMINATE',{exact:true}).first()).toBeVisible();
  await chooseScenario('Multiple transfers');
  await expect(page.getByText('INDETERMINATE',{exact:true}).first()).toBeVisible();
  await chooseScenario('Transfer after expiry');
  await expect(page.getByText('INVALID',{exact:true}).first()).toBeVisible();
  await chooseScenario('Possible chain reorganisation');
  await expect(page.getByText('INDETERMINATE',{exact:true}).first()).toBeVisible();
  await chooseScenario('Intent binding mismatch');
  await expect(page.getByText('INVALID',{exact:true}).first()).toBeVisible();
  await chooseScenario('Evidence sources disagree');
  await expect(page.getByText('INDETERMINATE',{exact:true}).first()).toBeVisible();
});

test('playground is localized and discloses the non-production protocol boundary',async({page})=>{
  await page.goto('/zh-CN/');
  await expect(page.getByRole('heading',{name:'交互式支付验证实验室'})).toBeVisible();
  await expect(page.getByText('尚未冻结',{exact:true})).toBeVisible();
  await expect(page.getByText(/不展示虚构的正式 JSON|当前主仓库已明确 Receipt/)).toBeVisible();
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
