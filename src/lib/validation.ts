import { z } from "zod";
const clean=(min=0)=>z.string().trim().min(min).max(200).transform(v=>v.replace(/[<>]/g,""));
export const leadSchema=z.object({company:clean(2),name:clean(2),email:z.string().trim().email().max(200),phone:clean().optional().default(""),country:clean().optional().default(""),city:clean().optional().default(""),topic:clean(2),message:z.string().trim().min(10).max(5000).transform(v=>v.replace(/[<>]/g,"")),privacy:z.literal(true),website:z.string().max(0).optional().default("")});
export const supportSchema=leadSchema.extend({product:clean().optional().default(""),serial:clean().optional().default(""),urgency:z.enum(["normal","urgent"]).optional().default("normal"),onsite:z.union([z.literal("on"),z.literal(true)]).optional().transform(Boolean)});
export type LeadData=z.infer<typeof leadSchema>;
