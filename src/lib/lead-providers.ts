import type { LeadData } from "./validation";
export interface LeadProvider { send(data:LeadData,kind:"lead"|"support"):Promise<{id:string}> }
export class ConsoleLeadProvider implements LeadProvider { async send(data:LeadData,kind:"lead"|"support"){const safe={...data,email:data.email.replace(/^(.{2}).+(@.+)$/, "$1***$2"),phone:data.phone?"[provided]":""};console.info(`[VTV ${kind}]`,safe);return {id:`demo-${Date.now()}`}} }
export class WebhookLeadProvider implements LeadProvider { async send(data:LeadData,kind:"lead"|"support"):Promise<{id:string}>{void data;void kind;throw new Error("Webhook provider requires explicit endpoint configuration.")} }
export class CRMLeadProvider implements LeadProvider { async send(data:LeadData,kind:"lead"|"support"):Promise<{id:string}>{void data;void kind;throw new Error("CRM provider is an integration interface only; no CRM is configured.")} }
export function getLeadProvider():LeadProvider { const p=process.env.LEAD_PROVIDER||"console";if(p==="console")return new ConsoleLeadProvider();if(p==="webhook")return new WebhookLeadProvider();if(p==="crm")return new CRMLeadProvider();return new ConsoleLeadProvider() }
