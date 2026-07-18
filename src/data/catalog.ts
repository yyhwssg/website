import type { Industry, Localized, Service } from "@/types";

const l = (de:string,en:string,zh:string): Localized => ({de,en,zh});
export const categories = [
  {slug:"cleaning", icon:"sparkles", name:l("Reinigungsroboter","Cleaning robots","清洁机器人"), text:l("Autonome Reinigung für gewerbliche Flächen.","Autonomous cleaning for commercial spaces.","面向商业空间的自主清洁。")},
  {slug:"service", icon:"concierge", name:l("Serviceroboter","Service robots","服务机器人"), text:l("Unterstützung bei Service- und Empfangsaufgaben.","Support for service and reception tasks.","协助服务与接待任务。")},
  {slug:"humanoid", icon:"bot", name:l("Humanoide Roboter","Humanoid robots","人形机器人"), text:l("Flexible Plattformen für Erprobung und Interaktion.","Flexible platforms for trials and interaction.","用于试验和交互的灵活平台。")},
  {slug:"medical", icon:"heart", name:l("Medizinroboter","Medical robots","医疗机器人"), text:l("Assistive Systeme für klinische Prozesse.","Assistive systems for clinical workflows.","辅助临床工作流程。")},
  {slug:"care", icon:"hand", name:l("Pflegeroboter","Care robots","养老机器人"), text:l("Unterstützung in Pflege- und Betreuungssituationen.","Support in care environments.","协助照护与陪伴场景。")},
  {slug:"logistics", icon:"boxes", name:l("Logistikroboter","Logistics robots","物流机器人"), text:l("Materialfluss in Lager und Produktion.","Material flow in warehouses and production.","用于仓储与生产的物料流转。")},
  {slug:"industrial", icon:"factory", name:l("Industrieroboter","Industrial robots","工业机器人"), text:l("Automatisierung wiederkehrender Produktionsaufgaben.","Automation of repetitive production tasks.","自动执行重复性生产任务。")},
  {slug:"smart-systems", icon:"cpu", name:l("Intelligente Systeme","Intelligent systems","智能装备"), text:l("Sensorik und vernetzte Ausrüstung.","Sensors and connected equipment.","传感器与互联智能装备。")}
] as const;

export const industries: Industry[] = [
  ["logistics","Logistik & Lager","Logistics & warehousing","物流与仓储","Planbare Materialflüsse bei schwankender Auslastung.","Predictable material flows under changing utilization.","在波动负载下保持可规划的物料流。",["logistics","cleaning"]],
  ["industry","Industrie","Industry","工业","Wiederholbare Aufgaben sicher in Prozesse integrieren.","Integrate repeatable tasks safely into operations.","将重复任务安全集成到生产流程。",["industrial","logistics"]],
  ["healthcare","Gesundheitswesen","Healthcare","医疗健康","Personal bei Transport- und Assistenzaufgaben entlasten.","Relieve staff from transport and support tasks.","减轻工作人员在运输和辅助任务上的负担。",["medical","service"]],
  ["care","Pflege","Care","养老护理","Unterstützung respektvoll in den Alltag einbinden.","Integrate support respectfully into daily care.","将辅助能力有尊严地融入日常照护。",["care","service"]],
  ["hospitality","Hotellerie","Hospitality","酒店","Servicequalität über wechselnde Schichten stabilisieren.","Maintain service quality across changing shifts.","在轮班变化中保持稳定服务质量。",["service","cleaning"]],
  ["retail","Einzelhandel","Retail","零售","Kundenflächen sauber und Abläufe sichtbar halten.","Keep customer areas clean and operations visible.","保持顾客区域整洁和运营可见。",["cleaning","service"]],
  ["office","Bürogebäude","Office buildings","办公楼","Routineaufgaben außerhalb produktiver Zeiten organisieren.","Organize routine tasks outside productive hours.","在非办公时段组织日常任务。",["cleaning","service"]],
  ["public","Öffentliche Einrichtungen","Public facilities","公共机构","Zugängliche, nachvollziehbare Automatisierung planen.","Plan accessible and transparent automation.","规划可访问、可追踪的自动化。",["service","cleaning"]]
].map((x) => ({ id:x[0] as string, slug:x[0] as string, name:l(x[1] as string,x[2] as string,x[3] as string), description:l(x[4] as string,x[5] as string,x[6] as string), challenges:[l("Personalkapazität und Prozessstabilität","Staff capacity and process stability","人员能力与流程稳定性")], recommendedCategories:x[7] as string[], useCases:[l("Wiederkehrende Transporte und Routinen","Recurring transport and routines","重复运输与日常任务"),l("Dokumentierte Einführung im laufenden Betrieb","Documented rollout during operations","在持续运营中完成可记录的部署")] }));

export const services: Service[] = [
  ["market-entry","Markteintritt Europa","European market entry","欧洲市场进入"], ["sales","Vertrieb & Geschäftsentwicklung","Sales & business development","销售与业务拓展"], ["projects","Projektvermittlung","Project matching","项目对接"], ["localization","Lokalisierung","Localization","产品本地化"], ["installation","Installation & Inbetriebnahme","Installation & commissioning","安装与调试"], ["training","Schulung","Training","使用培训"], ["after-sales","Wartung & After-Sales","Maintenance & after-sales","维护与售后"], ["spares","Ersatzteilservice","Spare parts service","备件服务"]
].map(([slug,de,en,zh]) => ({id:slug,slug,title:l(de,en,zh),description:l("Leistungsumfang wird projektbezogen definiert.","Scope is defined per project.","服务范围按项目定义。"),deliverables:[l("Bedarfsanalyse und abgestimmter Projektplan","Needs analysis and aligned project plan","需求分析与项目计划")],targetCustomers:["B2B","manufacturer"]}));

export const processSteps = [
  l("Produkt- & Marktprüfung","Product & market assessment","产品与市场评估"), l("Positionierung in Europa","European positioning","欧洲市场定位"), l("Kanäle & Projekte","Channels & projects","渠道与项目对接"), l("Produktlokalisierung","Product localization","产品本地化"), l("Lieferung & Einsatz","Delivery & deployment","交付与现场部署"), l("Langfristiger Support","Long-term support","长期售后支持")
];

export const whyPoints = [
  l("Verbindung zwischen China und Europa","Connection between China and Europe","连接中国与欧洲"), l("Geplanter lokaler Ansprechpartner in Deutschland","Planned local contact in Germany","规划中的德国本地联系人"), l("Technisches Verständnis","Technical understanding","技术理解能力"), l("Unterstützung vor und nach dem Kauf","Support before and after purchase","购前与购后支持"), l("Flexible Zusammenarbeit mit Herstellern","Flexible manufacturer cooperation","与制造商灵活合作"), l("Projektbezogene Lösungen","Project-based solutions","按项目组织解决方案")
];
