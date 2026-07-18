import type { Localized, Robot } from "@/types";
const l = (de:string,en:string,zh:string): Localized => ({de,en,zh});
const raw = [
  ["aqua-floor","cleaning","Aqua Floor Demo","Autonome Bodenpflege für definierte Gewerbeflächen.","Autonomous floor care for defined commercial areas.","适用于指定商业区域的自主地面清洁。",["retail","office"]],
  ["welcome-service","service","Welcome Service Demo","Mobile Unterstützung für Empfang und Orientierung.","Mobile support for reception and wayfinding.","用于接待和导览的移动辅助。",["hospitality","public"]],
  ["human-flex","humanoid","Human Flex Demo","Humanoide Demonstrationsplattform für Prozessstudien.","Humanoid demonstration platform for process studies.","用于流程研究的人形演示平台。",["industry","public"]],
  ["med-assist","medical","Med Assist Demo","Assistive Plattform für nicht-klinische Transportaufgaben.","Assistive platform for non-clinical transport tasks.","用于非临床运输任务的辅助平台。",["healthcare"]],
  ["care-companion","care","Care Companion Demo","Interaktionskonzept für Betreuung und Aktivierung.","Interaction concept for care and engagement.","用于照护互动和活动引导的概念平台。",["care"]],
  ["flow-carrier","logistics","Flow Carrier Demo","Materialtransport zwischen definierten Übergabepunkten.","Material transport between defined handover points.","在指定交接点之间进行物料运输。",["logistics","industry"]],
  ["work-cell","industrial","Work Cell Demo","Modulares Automationskonzept für wiederkehrende Abläufe.","Modular automation concept for repetitive processes.","面向重复流程的模块化自动化概念。",["industry"]],
  ["vision-node","smart-systems","Vision Node Demo","Vernetztes Sensorsystem zur Prozessbeobachtung.","Connected sensor system for process observation.","用于流程观察的互联传感系统。",["industry","logistics"]]
] as const;

export const demoRobots: Robot[] = raw.map(([slug,category,name,de,en,zh,industries],i) => ({
  id:`demo-${i+1}`, slug, name:l(name,name,name), category,
  shortDescription:l(de,en,zh), fullDescription:l(`${de} Dieses Profil dient ausschließlich zur Demonstration der Plattformstruktur.`,`${en} This profile demonstrates the planned platform structure only.`,`${zh} 本资料仅用于演示平台结构。`),
  applications:["transport","interaction","automation"], industries:[...industries],
  features:[l("Projektbezogen konfigurierbar","Project-specific configuration","按项目配置"),l("Lokalisierung vorgesehen","Localization planned","规划本地化"),l("Servicekonzept vorgesehen","Service concept planned","规划服务方案")],
  specifications:[{label:l("Status","Status","状态"),value:l("Demonstrationsdaten","Demo data","演示数据")},{label:l("Technische Werte","Technical values","技术参数"),value:l("Vom Hersteller zu bestätigen","To be confirmed by manufacturer","待制造商确认")}],
  images:[],videos:[],documents:[],serviceOptions:["installation","training","after-sales"],demo:true,featured:i<6,status:"demo"
  ,manufacturer:l("Nicht bestätigt","Not confirmed","未确认"),brand:l("Demonstrationsmarke","Demonstration brand","演示品牌"),model:l("Kein reales Modell","Not a real model","非真实型号"),primaryUse:l(de,en,zh),
  interfaceCapabilities:[l("Schnittstellen nicht bestätigt","Interfaces not confirmed","接口能力未确认")],
  certificationStatus:l("Nicht geprüft","Not reviewed","未审核"),salesRegions:l("Keine Verkaufsfreigabe","No sales approval","未获得销售确认"),
  installationRequirements:[l("Erst nach Auswahl eines realen Produkts zu bewerten","Assess after a real product is selected","选择真实产品后评估")],
  softwareCustomization:l("Abhängig von Herstellerzugriff","Subject to manufacturer access","取决于制造商接口权限"),
  afterSalesModel:l("Für reales Produkt projektbezogen festzulegen","Define per project for a real product","真实产品需按项目确定"),
  warranty:l("Keine – Demonstrationsdaten","None — demonstration data","无，仅为演示数据"),demoAvailable:false,quoteAvailable:false
}));
