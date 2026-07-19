import type { Brand,Localized } from "@/types";
import { productSeries } from "@/data/product-series";
const l=(de:string,en:string,zh:string):Localized=>({de,en,zh});
const raw=[
  ["unitree","Unitree","宇树科技","Unitree Robotics","Robotikplattformen für Forschung, Inspektion und Entwicklung.","#155EEF",true],
  ["agibot","AGIBOT","智元机器人","AGIBOT","Humanoide, industrielle und serviceorientierte Demo-Produktlinien.","#7C3AED",true],
  ["pudu","Pudu Robotics","普渡机器人","Pudu Robotics","Service-, Liefer- und Reinigungsrobotik für gewerbliche Abläufe.","#0E7490",true],
  ["keenon","Keenon Robotics","擎朗智能","Keenon Robotics","Liefer- und Servicerobotik für Gastronomie, Hotel und Klinik.","#EA580C",true],
  ["gaussian","Gaussian Robotics","高仙机器人","Gaussian Robotics","Demo-Portfolio für gewerbliche und industrielle Reinigung.","#059669",true],
  ["orionstar","OrionStar","猎户星空","OrionStar","Interaktions-, Empfangs- und Beratungsrobotik im Demo-Portfolio.","#DB2777",false],
  ["ubtech","UBTECH","优必选","UBTECH Robotics","Humanoide, Bildungs-, Industrie- und Pflegerobotik im Demo-Portfolio.","#2563EB",true],
  ["vtw-selected","VTW Selected Robotics","其他演示品牌","VTW Selected Robotics","Generische Demo-Produkte für noch nicht bestätigte Hersteller.","#334155",false]
] as const;
export const brands:Brand[]=raw.map(([id,name,chineseName,legalName,de,color,featured])=>({id,slug:id,name,chineseName,legalName,shortDescription:l(de,`${name} products shown for internal portfolio evaluation.`,`${name} 内部产品组合演示。`),fullDescription:l(`${de} Markenbeziehung und Vertriebsstatus sind nicht bestätigt.`,`${name} is shown for internal evaluation. Brand relationship and distribution status are unconfirmed.`,`${name} 仅用于内部评估，品牌关系和销售状态均待确认。`),country:l("China · zu bestätigen","China · pending confirmation","中国 · 待确认"),website:null,logo:null,heroImage:null,brandColor:color,productSeries:productSeries.filter(series=>series.brandId===id).map(series=>series.id),featured,demo:true,relationshipStatus:"demo",relationshipLabel:l("Demo-Marke · keine Vertriebszusage","Demo brand · no distribution claim","演示品牌 · 无代理承诺"),verificationStatus:l("Nicht verifiziert","Unverified","未验证")}));
