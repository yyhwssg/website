import { test,expect } from "@playwright/test";

test("home explains the operating model",async({page})=>{await page.goto("/de");await expect(page.getByRole("heading",{level:1})).toContainText("Roboter. Software. Einsatz vor Ort.");await expect(page.getByRole("navigation",{name:"Main navigation"}).getByRole("link",{name:"Softwareentwicklung",exact:true})).toBeVisible();await expect(page.getByText("Ein Projekt. Drei technische Ebenen.")).toBeVisible()});
test("desktop mega menu closes with Escape",async({page})=>{await page.setViewportSize({width:1440,height:900});await page.goto("/de");await page.getByTestId("robots-menu").click();await expect(page.getByTestId("mega-menu")).toBeVisible();await page.keyboard.press("Escape");await expect(page.getByTestId("mega-menu")).toBeHidden()});
test("mobile menu",async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto("/de");await page.getByTestId("mobile-menu-button").click();await expect(page.getByTestId("mobile-menu")).toBeVisible();await expect(page.getByTestId("mobile-menu").getByText("Softwareentwicklung")).toBeVisible()});
test("language switch",async({page})=>{await page.goto("/de");const link=page.getByTestId("lang-en");await expect(link).toHaveAttribute("href","/en");await Promise.all([page.waitForURL(/\/en$/,{timeout:15000}),link.click()]);await expect(page.getByRole("heading",{level:1})).toContainText("Robots. Software. On-site delivery.")});
test("robot filtering",async({page})=>{await page.goto("/de/robots");await page.getByTestId("robot-search").fill("Aqua");await expect(page.getByTestId("robot-grid").getByRole("article")).toHaveCount(1);await expect(page.getByText("Entwicklungsansicht:")).toBeVisible()});
test("product details expose non-commercial status",async({page})=>{await page.goto("/de/robots/aqua-floor");await expect(page.getByText("Entwicklungsprofil – nicht bestellbar")).toBeVisible();await expect(page.getByRole("heading",{level:1})).toContainText("Aqua Floor");await expect(page.getByTestId("product-facts").getByText("Keine Verkaufsfreigabe")).toBeVisible()});
test("software and installation pages exist",async({page})=>{await page.goto("/de/software-development");await expect(page.getByRole("heading",{level:1})).toContainText("Der Roboter muss in Ihren Prozess passen");await page.goto("/de/installation-service");await expect(page.getByRole("heading",{level:1})).toContainText("Vor Ort geplant")});
test("contact validation",async({page})=>{await page.goto("/de/contact?topic=software");const form=page.getByTestId("lead-form");await expect(form.locator("select[name=topic]")).toHaveValue("software");await form.getByRole("button",{name:"Anfrage technisch übermitteln"}).click();await expect(form.getByRole("alert")).toBeVisible()});
test("support validation",async({page})=>{await page.goto("/de/support");const form=page.getByTestId("support-form");await form.getByRole("button",{name:"Anfrage technisch übermitteln"}).click();await expect(form.getByRole("alert")).toBeVisible();await expect(form.getByText("Upload ist erst")).toBeVisible()});
test("development API is explicitly non-persistent",async({request})=>{const response=await request.post("/api/leads",{data:{company:"VTV Test",name:"Test Contact",email:"test@example.com",topic:"software",message:"Technical integration test request",privacy:true,website:""}});expect(response.status()).toBe(202);const body=await response.json();expect(body.persisted).toBe(false);expect(body.channel).toBe("console")});
test("404 page",async({page})=>{await page.goto("/de/does-not-exist");await expect(page.getByRole("heading",{level:1})).toContainText("Page not found")});

test("acceptance screenshots",async({page})=>{
  test.setTimeout(120000);
  await page.setViewportSize({width:1440,height:900});
  const routes=[
    ["/de","vtv-home-desktop.png"],
    ["/de/robots","vtv-robots-catalog.png"],
    ["/de/robots/aqua-floor","vtv-product-detail.png"],
    ["/de/software-development","vtv-software-development.png"],
    ["/de/installation-service","vtv-installation-service.png"],
    ["/de/for-manufacturers","vtv-for-manufacturers.png"],
    ["/de/contact","vtv-contact.png"],
    ["/de/support","vtv-support.png"]
  ] as const;
  for(const [route,file] of routes){await page.goto(route);await page.screenshot({path:`outputs/${file}`,fullPage:true})}
  await page.setViewportSize({width:360,height:800});await page.goto("/de");await page.screenshot({path:"outputs/vtv-home-mobile.png",fullPage:true});
});
