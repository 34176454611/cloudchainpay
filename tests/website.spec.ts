import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes=['/','/products','/protocol','/developers','/about','/security','/roadmap'];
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
  const visual=page.getByRole('region',{name:'CloudChainPay multi-chain payment evidence network visualization'});
  await expect(visual).toBeVisible();
  for(const label of ['Ethereum','TRON','BNB Chain','Independent verifier','Portable Receipt']){
    await expect(visual.getByText(label,{exact:label!=='Independent verifier'})).toBeVisible();
  }
  await page.goto('/zh-CN/');
  await expect(page.getByRole('region',{name:'CloudChainPay 多链支付证据网络动态示意'})).toBeVisible();
  await expect(page.getByText('多链支付证据网络')).toBeVisible();
  await expect(page.getByText('Ethereum')).toBeVisible();
  await expect(page.getByText('BNB Chain')).toBeVisible();
});

test('hero network animation respects reduced motion',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  await expect(page.locator('.pcp-flow').first()).toHaveCSS('animation-name','none');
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
  for(const label of ['Products','Protocol','Developers','About','Security','Roadmap']){
    await expect(nav.getByRole('link',{name:label,exact:true})).toBeVisible();
  }
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth);
  expect(overflow).toBe(false);
  await page.keyboard.press('Escape');
  await expect(nav).toBeHidden();
  await expect(page.locator('button[aria-controls="mobile-navigation"]')).toBeFocused();
});

test('reduced-motion preference suppresses decorative animation',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  const duration=await page.locator('button').first().evaluate(el=>getComputedStyle(el).transitionDuration);
  expect(parseFloat(duration)).toBeLessThanOrEqual(0.001);
});

test('public pages pass automated WCAG accessibility checks',async({page})=>{
  const failures=[];
  for(const route of routes){
    for(const localePath of [route, `/zh-CN${route==='/'?'':route}`]){
      await page.goto(localePath);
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
      }).filter(path=>!['/','/products','/protocol','/developers','/about','/security','/roadmap','/sitemap.xml'].includes(path)));
      expect(invalid, `unexpected internal links on ${localePath}`).toEqual([]);
    }
  }
});

test('dark theme pages pass automated WCAG accessibility checks',async({page})=>{
  await page.goto('/');
  await page.evaluate(()=>localStorage.setItem('theme','dark'));
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/dark/);
  const failures=[];
  for(const route of routes){
    for(const localePath of [route, `/zh-CN${route==='/'?'':route}`]){
      await page.goto(localePath);
      await expect(page.locator('html')).toHaveClass(/dark/);
      const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
      if(results.violations.length)failures.push({route:localePath,violations:results.violations.map(v=>({id:v.id,impact:v.impact,description:v.help,nodes:v.nodes.map(n=>({target:n.target,html:n.html,failureSummary:n.failureSummary}))}))});
    }
  }
  expect(failures,'dark theme WCAG violations').toEqual([]);
});

test('product catalogue exposes the six target product boundaries',async({page})=>{
  await page.goto('/products');
  for(const label of ['Protocol','Independent Verifier','Payment Infrastructure','Merchant & Checkout','Developer Ecosystem','Official Website']){
    await expect(page.locator('main').getByRole('heading',{name:label,exact:true})).toBeVisible();
  }
});

test('public pages do not link to legacy subproject implementation branches',async({page})=>{
  for(const route of ['/','/products','/protocol','/developers','/roadmap']){
    await page.goto(route);
    const legacy=await page.locator('a[href*="cloudchainpay-api"],a[href*="cloudchainpay-merchant"],a[href*="cloudchainpay-protocol"]').count();
    expect(legacy, `legacy subproject links on ${route}`).toBe(0);
  }
});

test('desktop product menu exposes all six product anchors',async({page})=>{
  await page.goto('/');
  const nav=page.getByRole('navigation',{name:'Primary navigation'});
  await nav.getByRole('link',{name:'Products'}).hover();
  const menu=page.getByRole('group',{name:'Product links'});
  await expect(menu).toBeVisible();
  for(const label of ['Protocol','Independent Verifier','Payment Infrastructure','Merchant & Checkout','Developer Ecosystem','Official Website']){
    await expect(menu.getByRole('link',{name:new RegExp(label)})).toBeVisible();
  }
});

test('interactive payment playground handles edge-case evidence conservatively',async({page})=>{
  await page.goto('/');
  const scenario=page.locator('#scenario');
  await expect(scenario).toBeVisible();
  await scenario.selectOption('exact');
  await expect(page.getByText('VERIFIED',{exact:true})).toBeVisible();
  await scenario.selectOption('partial');
  await expect(page.getByText('INDETERMINATE',{exact:true})).toBeVisible();
  await scenario.selectOption('over');
  await expect(page.getByText('INDETERMINATE',{exact:true})).toBeVisible();
  await scenario.selectOption('duplicate');
  await expect(page.getByText('INDETERMINATE',{exact:true})).toBeVisible();
  await scenario.selectOption('split');
  await expect(page.getByText('INDETERMINATE',{exact:true})).toBeVisible();
  await scenario.selectOption('expired');
  await expect(page.getByText('INVALID',{exact:true})).toBeVisible();
  await scenario.selectOption('reorg');
  await expect(page.getByText('INDETERMINATE',{exact:true})).toBeVisible();
  await scenario.selectOption('binding');
  await expect(page.getByText('INVALID',{exact:true})).toBeVisible();
  await scenario.selectOption('conflict');
  await expect(page.getByText('INDETERMINATE',{exact:true})).toBeVisible();
});

test('playground is localized and discloses the non-production protocol boundary',async({page})=>{
  await page.goto('/zh-CN/');
  await expect(page.getByRole('heading',{name:'交互式支付验证实验室'})).toBeVisible();
  await expect(page.getByText('尚未冻结',{exact:true})).toBeVisible();
  await expect(page.getByText(/不展示虚构的正式 JSON|当前主仓库已明确 Receipt/)).toBeVisible();
});
