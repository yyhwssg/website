import type { ProductSeries,Localized } from "@/types";
const l=(de:string,en:string,zh:string):Localized=>({de,en,zh});
const raw=[
  ["unitree-humanoid","unitree","Unitree Humanoid",["humanoid"],["research-education","industry-manufacturing"]],
  ["unitree-quadruped","unitree","Unitree Quadruped",["quadruped","inspection"],["inspection-security","research-education","industry-manufacturing"]],
  ["agibot-humanoid","agibot","AGIBOT Humanoid Series A",["humanoid"],["research-education","office-public"]],
  ["agibot-industrial","agibot","AGIBOT Industrial Series A",["humanoid"],["industry-manufacturing"]],
  ["agibot-service","agibot","AGIBOT Service Series A",["reception"],["shopping-retail","office-public"]],
  ["pudu-service","pudu","PUDU Service Demo Series",["delivery","reception"],["restaurant","hotel","shopping-retail"]],
  ["pudu-clean","pudu","PUDU Cleaning Demo Series",["cleaning"],["shopping-retail","office-public"]],
  ["keenon-delivery","keenon","Keenon Delivery Demo Series",["delivery"],["restaurant","hotel","healthcare"]],
  ["keenon-service","keenon","Keenon Service Demo Series",["reception"],["shopping-retail","hotel"]],
  ["gaussian-clean","gaussian","Gaussian Cleaning Demo Series",["cleaning"],["shopping-retail","industry-manufacturing","office-public"]],
  ["orion-service","orionstar","OrionStar Service Demo Series",["reception"],["shopping-retail","office-public"]],
  ["ubtech-humanoid","ubtech","UBTECH Humanoid Demo Series",["humanoid"],["industry-manufacturing","research-education"]],
  ["ubtech-care","ubtech","UBTECH Care Demo Series",["reception","medical"],["elderly-care"]],
  ["vtv-mobile","vtv-selected","VTV Mobile Robotics Demo",["amr","medical","delivery"],["logistics-warehouse","healthcare","hotel"]],
  ["vtv-inspection","vtv-selected","VTV Inspection Demo",["inspection"],["inspection-security","industry-manufacturing"]]
] as const;
export const productSeries:ProductSeries[]=raw.map(([id,brandId,name,categories,scenes])=>({id,slug:id,brandId,name,description:l(`${name} – Demo-Serie, Modell- und Produktstatus offen.`,`${name} — demo series; model and product status pending.`,`${name}，演示系列，型号与产品状态待确认。`),categoryIds:[...categories],sceneIds:[...scenes],demo:true,verified:false}));
