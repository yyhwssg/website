import type { Locale } from "@/types";

const copy = {
  de: {
    demoNotice:"Interne Demo-Version. Markenbeziehungen, Modelle, Spezifikationen und Verfügbarkeit müssen noch bestätigt werden.",
    productNotice:"Internes Demo-Produkt. Modell, Spezifikationen, Zertifizierungen, Verfügbarkeit und Vertriebsstatus müssen noch bestätigt werden.",
    compareNotice:"Nur für die interne Demonstration – nicht als Grundlage für Beschaffungsentscheidungen verwenden.",
    brands:"Marken", robots:"Roboter", applications:"Einsatzbereiche", search:"Suche", compare:"Vergleichen", contact:"Kontakt",
    brandTitle:"Robotermarken im Demo-Portfolio", brandText:"Marken, Serien und Modelle strukturiert prüfen. Die Darstellung begründet keine Vertriebs- oder Partnerbeziehung.",
    appTitle:"Roboter nach Einsatzbereich", appText:"Starten Sie mit der betrieblichen Aufgabe und vergleichen Sie passende Kategorien, Marken und Demo-Modelle.",
    catalogTitle:"Multi-Brand Roboterkatalog", catalogText:"Filtern Sie das interne Demo-Portfolio nach Marke, Serie, Kategorie, Einsatzbereich und Schnittstellen.",
    homeTitle:"Multi-Brand Robotiklösungen für Europa", homeText:"Produktauswahl, Softwareintegration, europäische Inbetriebnahme und Service – projektbezogen aus einer Hand koordiniert.",
    browseBrands:"Nach Marke", browseApps:"Nach Einsatzbereich", allRobots:"Alle Roboter", project:"Projekt anfragen", models:"Demo-Modelle", viewBrand:"Marke ansehen", viewProduct:"Produkt ansehen", inquiry:"Anfrage", results:"Ergebnisse", all:"Alle", clear:"Zurücksetzen", featured:"Ausgewählte Demo-Produkte", findRobot:"Passende Roboter finden", services:"Projektleistungen", series:"Produktserien", categories:"Kategorien", scenes:"Einsatzbereiche", capabilities:"Kernfunktionen", specifications:"Technische Daten", interfaces:"Software & Schnittstellen", related:"Weitere passende Produkte", addCompare:"Zum Vergleich", removeCompare:"Entfernen", openCompare:"Vergleich öffnen", quote:"Angebot anfragen", demo:"Demo anfragen", noResults:"Keine passenden Einträge.", filter:"Filter", sort:"Sortierung", recommended:"Empfohlen", brand:"Marke", model:"Modell", products:"Produkte", tasks:"Typische Aufgaben", challenge:"Ausgangslage", implementation:"Projektumsetzung", productComparison:"Produktvergleich", unifiedSearch:"Marken, Produkte und Einsatzbereiche durchsuchen", searchPlaceholder:"Marke, Modell, Aufgabe oder Einsatzbereich", software:"Software & Integration", installation:"Installation & Service", manufacturers:"Für Hersteller", support:"Support", indoor:"Innen", outdoor:"Außen", both:"Innen & Außen", pending:"Zu bestätigen", yes:"Ja · Demo-Angabe", no:"Nein / offen", status:"Datenstatus"
  },
  en: {
    demoNotice:"Internal demo version. Brand relationships, models, specifications and availability are pending confirmation.",
    productNotice:"Internal demo product. Model, specifications, certifications, availability and distribution status are pending confirmation.",
    compareNotice:"Internal demonstration only — not for procurement decisions.",
    brands:"Brands", robots:"Robots", applications:"Applications", search:"Search", compare:"Compare", contact:"Contact",
    brandTitle:"Robot brands in the demo portfolio", brandText:"Review brands, series and models in one structure. Display does not imply a distribution or partner relationship.",
    appTitle:"Find robots by application", appText:"Start with the operational task and compare suitable categories, brands and demo models.",
    catalogTitle:"Multi-brand robot catalogue", catalogText:"Filter the internal demo portfolio by brand, series, category, application and interface capability.",
    homeTitle:"Multi-brand robotics solutions for Europe", homeText:"Product selection, software integration, European field deployment and service — coordinated around each project.",
    browseBrands:"Browse brands", browseApps:"Browse applications", allRobots:"All robots", project:"Discuss a project", models:"Demo models", viewBrand:"View brand", viewProduct:"View product", inquiry:"Enquire", results:"results", all:"All", clear:"Clear", featured:"Featured demo products", findRobot:"Find the right robot", services:"Project delivery", series:"Product series", categories:"Categories", scenes:"Applications", capabilities:"Core capabilities", specifications:"Technical specifications", interfaces:"Software & interfaces", related:"Related products", addCompare:"Add to compare", removeCompare:"Remove", openCompare:"Open comparison", quote:"Request quote", demo:"Request demo", noResults:"No matching entries.", filter:"Filters", sort:"Sort", recommended:"Recommended", brand:"Brand", model:"Model", products:"Products", tasks:"Typical tasks", challenge:"Operational challenge", implementation:"Project delivery", productComparison:"Product comparison", unifiedSearch:"Search brands, products and applications", searchPlaceholder:"Brand, model, task or application", software:"Software & Integration", installation:"Installation & Service", manufacturers:"For Manufacturers", support:"Support", indoor:"Indoor", outdoor:"Outdoor", both:"Indoor & outdoor", pending:"Pending confirmation", yes:"Yes · demo data", no:"No / pending", status:"Data status"
  },
  zh: {
    demoNotice:"内部演示版本。品牌合作关系、型号、参数和可售状态仍待确认。",
    productNotice:"内部演示产品。型号、参数、认证、可售状态和代理关系仍待确认。",
    compareNotice:"仅用于内部演示，不用于采购决策。",
    brands:"机器人品牌", robots:"全部产品", applications:"应用场景", search:"搜索", compare:"产品对比", contact:"联系我们",
    brandTitle:"内部演示品牌组合", brandText:"统一查看品牌、系列与型号；展示不代表代理、授权或合作关系。",
    appTitle:"按应用场景选择机器人", appText:"从实际业务任务出发，比较适合的产品类别、品牌和演示型号。",
    catalogTitle:"多品牌机器人产品目录", catalogText:"按品牌、系列、类别、应用场景和接口能力筛选内部演示产品。",
    homeTitle:"面向欧洲的多品牌机器人解决方案", homeText:"从产品选型、软件集成到欧洲现场部署与售后，围绕具体项目协调完整交付。",
    browseBrands:"按品牌浏览", browseApps:"按场景选型", allRobots:"查看全部机器人", project:"项目咨询", models:"演示型号", viewBrand:"查看品牌", viewProduct:"查看产品", inquiry:"咨询", results:"项结果", all:"全部", clear:"清除", featured:"精选演示产品", findRobot:"按场景找机器人", services:"项目交付服务", series:"产品系列", categories:"产品类别", scenes:"应用场景", capabilities:"核心能力", specifications:"技术参数", interfaces:"软件与接口", related:"相关产品", addCompare:"加入对比", removeCompare:"移除", openCompare:"打开对比", quote:"获取报价", demo:"申请演示", noResults:"没有符合条件的结果。", filter:"筛选", sort:"排序", recommended:"推荐", brand:"品牌", model:"型号", products:"产品", tasks:"典型任务", challenge:"场景问题", implementation:"项目实施", productComparison:"产品对比", unifiedSearch:"搜索品牌、产品和应用场景", searchPlaceholder:"输入品牌、型号、功能或场景", software:"软件与集成", installation:"安装与售后", manufacturers:"厂商合作", support:"售后支持", indoor:"室内", outdoor:"室外", both:"室内与室外", pending:"待确认", yes:"是 · 演示数据", no:"否 / 待确认", status:"数据状态"
  }
} as const;

export function getCatalogCopy(locale:Locale){return copy[locale]}
export type CatalogCopy=ReturnType<typeof getCatalogCopy>;
