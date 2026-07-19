import type { LeadData } from "./validation";
export interface LeadDelivery { id:string; persisted:boolean; channel:"console"|"webhook"|"crm" }
export interface LeadProvider { send(data:LeadData,kind:"lead"|"support"):Promise<LeadDelivery> }
export class ConsoleLeadProvider implements LeadProvider { async send(data:LeadData,kind:"lead"|"support"){const safe={...data,email:data.email.replace(/^(.{2}).+(@.+)$/, "$1***$2"),phone:data.phone?"[provided]":""};console.info(`[VTW ${kind} development-only]`,safe);return {id:`demo-${Date.now()}`,persisted:false,channel:"console" as const}} }
export class WebhookLeadProvider implements LeadProvider { async send(data:LeadData,kind:"lead"|"support"):Promise<LeadDelivery>{void data;void kind;throw new Error("Webhook provider is not implemented. Configure and test it before selecting this provider.")} }
export class CRMLeadProvider implements LeadProvider { async send(data:LeadData,kind:"lead"|"support"):Promise<LeadDelivery>{void data;void kind;throw new Error("CRM provider is an integration interface only; no CRM is configured.")} }
export function getLeadProvider():LeadProvider { const p=process.env.LEAD_PROVIDER||"console";if(p==="console")return new ConsoleLeadProvider();if(p==="webhook")return new WebhookLeadProvider();if(p==="crm")return new CRMLeadProvider();return new ConsoleLeadProvider() }
