import { test,expect } from "@playwright/test";

const routes=["","brands","brands/unitree","applications","applications/healthcare","robots","robots/unitree-g1","compare?ids=unitree-g1,unitree-go2","search?q=Unitree","software-development","installation-service","for-manufacturers","support","about","contact","impressum","datenschutz","missing-page"];
const forbidden={
  de:["Internal demo version","Product showroom","Application showroom","Side-by-side demo data","Inquiry context","Demo gallery placeholder","Development scope depends","May be delivered jointly","PDFs, videos"],
  en:["Cookie-Einstellungen","Information wird ergänzt","Vor Veröffentlichung","Menü schließen","Zurücksetzen"],
  zh:["Interne Demo-Version","Cookie-Einstellungen","Product showroom","Application showroom","Inquiry context","Side-by-side demo data","Legal placeholder"]
} as const;

for(const locale of ["de","en","zh"] as const){test(`${locale} core pages do not leak other-language UI`,async({page})=>{test.setTimeout(120000);for(const route of routes){await page.goto(`/${locale}${route?`/${route}`:""}`);const text=await page.locator("body").innerText();for(const phrase of forbidden[locale])expect(text,`${locale}/${route} contains ${phrase}`).not.toContain(phrase)}})}

test("legal page titles are localized",async({page})=>{await page.goto("/en/impressum");await expect(page.getByRole("heading",{level:1})).toHaveText("Legal notice");await page.goto("/zh/datenschutz");await expect(page.getByRole("heading",{level:1})).toHaveText("隐私政策");await page.goto("/de/impressum");await expect(page.getByRole("heading",{level:1})).toHaveText("Impressum")});

test("German product labels are localized",async({page})=>{await page.goto("/de/robots/unitree-g1");for(const label of ["Abmessungen","Gewicht","Laufzeit","Geschwindigkeit","Nutzlast","Konnektivität","Anpassung","Bereitstellung","Dokumentation"]){await expect(page.getByText(label,{exact:true}).first()).toBeVisible()}});

test("Chinese support urgency is localized",async({page})=>{await page.goto("/zh/support");await expect(page.locator('select[name="urgency"] option[value="normal"]')).toHaveText("普通");await expect(page.locator('select[name="urgency"] option[value="urgent"]')).toHaveText("紧急")});
