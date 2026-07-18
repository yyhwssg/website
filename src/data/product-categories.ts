import type { ProductCategory,Localized } from "@/types";
const l=(de:string,en:string,zh:string):Localized=>({de,en,zh});
export const productCategories:ProductCategory[]=[
  ["humanoid","Humanoide Roboter","Humanoid robots","人形机器人","humanoid"],
  ["quadruped","Vierbeinige Roboter","Quadruped robots","四足机器人","quadruped"],
  ["delivery","Lieferroboter","Delivery robots","配送机器人","delivery"],
  ["cleaning","Reinigungsroboter","Cleaning robots","清洁机器人","cleaning"],
  ["amr","Autonome mobile Roboter","Autonomous mobile robots","AMR 物流机器人","amr"],
  ["medical","Medizinische Transportroboter","Medical transport robots","医疗运输机器人","medical"],
  ["reception","Empfangs- und Serviceroboter","Reception and service robots","迎宾服务机器人","reception"],
  ["inspection","Inspektionsroboter","Inspection robots","巡检机器人","inspection"]
].map(([id,de,en,zh,visualType])=>({id,slug:id,name:l(de,en,zh),description:l(`${de} – interne Demo-Kategorie.`,`${en} — internal demo category.`,`${zh}，内部演示分类。`),visualType}));
