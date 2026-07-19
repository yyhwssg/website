import { test,expect } from "@playwright/test";
import { brands } from "../src/data/brands";
import { products } from "../src/data/products";
import { applicationScenes } from "../src/data/application-scenes";

const locales=["de","en","zh"];
const staticPaths=["","brands","robots","applications","compare","search","industries","software-development","installation-service","for-manufacturers","support","about","contact","impressum","datenschutz"];
const allRoutes=locales.flatMap(locale=>[...staticPaths.map(path=>`/${locale}${path?`/${path}`:""}`),...brands.map(x=>`/${locale}/brands/${x.slug}`),...applicationScenes.map(x=>`/${locale}/applications/${x.slug}`),...products.map(x=>`/${locale}/robots/${x.slug}`)]);

test("every static, brand, application and product route responds",async({request},testInfo)=>{test.setTimeout(180000);const failures:{url:string;status:number}[]=[];for(let i=0;i<allRoutes.length;i+=12){const chunk=allRoutes.slice(i,i+12);await Promise.all(chunk.map(async url=>{const response=await request.get(url);if(response.status()>=400)failures.push({url,status:response.status()})}))}await testInfo.attach("route-count",{body:String(allRoutes.length),contentType:"text/plain"});expect(failures).toEqual([])});

test("desktop navigation, mega-menu, footer and CTA links are healthy",async({page,request},testInfo)=>{test.setTimeout(120000);await page.setViewportSize({width:1440,height:900});const hrefs=new Set<string>();for(const locale of locales){await page.goto(`/${locale}`);await page.getByTestId("brands-menu").click();await page.getByTestId("applications-menu").click();for(const href of await page.locator('a[href^="/"]').evaluateAll(nodes=>nodes.map(node=>(node as HTMLAnchorElement).getAttribute("href")||"")))hrefs.add(href)}const failures:{url:string;status:number}[]=[];for(const href of hrefs){const response=await request.get(href);if(response.status()>=400)failures.push({url:href,status:response.status()})}await testInfo.attach("link-count",{body:String(hrefs.size),contentType:"text/plain"});expect(failures).toEqual([])});

test("mobile navigation links keep the active locale",async({page})=>{await page.setViewportSize({width:390,height:844});for(const locale of locales){await page.goto(`/${locale}`);await page.getByTestId("mobile-menu-button").click();await page.getByTestId("mobile-brands").click();const hrefs=await page.getByTestId("mobile-menu").locator('a[href^="/"]:not([hreflang])').evaluateAll(nodes=>nodes.map(node=>(node as HTMLAnchorElement).getAttribute("href")||""));expect(hrefs.length).toBeGreaterThan(10);expect(hrefs.every(href=>href.startsWith(`/${locale}`))).toBeTruthy();await page.getByTestId("mobile-menu").getByRole("button",{name:locale==="de"?"Menü schließen":locale==="en"?"Close menu":"关闭菜单"}).click()}});

test("query-bearing routes do not error",async({request})=>{for(const url of ["/de/robots?brand=unitree&scene=inspection-security&sdk=1&sort=model","/en/search?q=A%26B%20%231","/zh/compare?ids=unitree-g1,invalid,unitree-g1,unitree-go2","/de/contact?topic=demo&brand=A%26B&product=Unitree%20G1"]){const response=await request.get(url);expect(response.status(),url).toBeLessThan(400)}});
