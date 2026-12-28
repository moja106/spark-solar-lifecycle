import { validClient, validOpportunity, validSite, validScenario, validPrincipalCompany, validMandate, validateWorkspaceRelations, validateMandateRelations, hasVerifiedSignatory } from "./consulting";
import type { Client, Opportunity, Site, FinancialScenario, RegulatoryChecklist, ConsultingReport, PrincipalCompany, Mandate } from "./consulting";
export const stages=["OPPORTUNITY","RESOURCE_ASSESSMENT","REGIONAL_SCREENING","SITE_DUE_DILIGENCE","GRID_FEASIBILITY","TECHNICAL_FEASIBILITY","LEGAL_PERMITS","FINANCIAL_FEASIBILITY","PROCUREMENT_EPC","CONSTRUCTION","COMMISSIONING","OPERATIONS_MAINTENANCE","REPOWERING","DECOMMISSIONING"] as const;
export type Stage=typeof stages[number];
export interface Project{id:string;title:string;jurisdiction:"IR";locationNote:string;capacityMWp:number|null;technology:string;stage:Stage;clientId?:string;opportunityId?:string;createdAt:string;updatedAt:string}
export interface BackupV1{format:"SPARK-BACKUP";schemaVersion:1;exportedAt:string;projects:Project[]}
export interface BackupV2{format:"SPARK-BACKUP";schemaVersion:2;exportedAt:string;projects:Project[];clients:Client[];opportunities:Opportunity[];sites:Site[];scenarios:FinancialScenario[];checklists:RegulatoryChecklist[];reports:ConsultingReport[];principalCompanies:PrincipalCompany[];mandates:Mandate[]}
export type Backup=BackupV1|BackupV2
export function validProject(v:unknown):v is Project{if(!v||typeof v!=="object")return false;const p=v as Record<string,unknown>;return typeof p.id==="string"&&!!p.id&&typeof p.title==="string"&&!!p.title.trim()&&p.jurisdiction==="IR"&&typeof p.locationNote==="string"&&(p.capacityMWp===null||(typeof p.capacityMWp==="number"&&Number.isFinite(p.capacityMWp)&&p.capacityMWp>0))&&typeof p.technology==="string"&&stages.includes(p.stage as Stage)&&typeof p.createdAt==="string"&&!Number.isNaN(Date.parse(p.createdAt))&&typeof p.updatedAt==="string"&&!Number.isNaN(Date.parse(p.updatedAt))&&(p.clientId===undefined||(typeof p.clientId==="string"&&p.clientId.length>0))&&(p.opportunityId===undefined||(typeof p.opportunityId==="string"&&p.opportunityId.length>0))}
export function validBackup(v:unknown):v is Backup{
 if(!v||typeof v!=="object")return false;const b=v as Record<string,unknown>;
 if(b.format!=="SPARK-BACKUP"||typeof b.exportedAt!=="string"||Number.isNaN(Date.parse(b.exportedAt)))return false;
 if(b.schemaVersion===1)return Array.isArray(b.projects)&&(b.projects as unknown[]).every(validProject)&&new Set((b.projects as Project[]).map(p=>p.id)).size===(b.projects as Project[]).length;
 if(b.schemaVersion!==2)return false;
 const arrays=["projects","clients","opportunities","sites","scenarios","checklists","reports","principalCompanies","mandates"];
 if(!arrays.every(k=>Array.isArray(b[k])))return false;
 const projects=b.projects as Project[],clients=b.clients as Client[],opportunities=b.opportunities as Opportunity[],sites=b.sites as Site[],scenarios=b.scenarios as FinancialScenario[],checklists=b.checklists as RegulatoryChecklist[],reports=b.reports as ConsultingReport[],companies=b.principalCompanies as PrincipalCompany[],mandates=b.mandates as Mandate[];
 const unique=(items:unknown[])=>items.every(x=>!!x&&typeof x==="object"&&typeof (x as Record<string,unknown>).id==="string")&&new Set(items.map(x=>(x as Record<string,unknown>).id)).size===items.length;
 if(![projects,clients,opportunities,sites,scenarios,checklists,reports,companies,mandates].every(unique))return false;
 if(!projects.every(validProject)||!clients.every(validClient)||!opportunities.every(validOpportunity)||!sites.every(validSite)||!scenarios.every(validScenario)||!companies.every(validPrincipalCompany)||!mandates.every(validMandate)||companies.length>1)return false;
 if(checklists.some(x=>!x||typeof x.id!=="string"||!Array.isArray(x.items))||reports.some(x=>!x||typeof x.id!=="string"||typeof x.clientId!=="string"||typeof x.projectId!=="string"||typeof x.title!=="string"))return false;
 const clientIds=new Set(clients.map(x=>x.id)),opportunityIds=new Set(opportunities.map(x=>x.id));
 if(projects.some(p=>(p.clientId!==undefined&&!clientIds.has(p.clientId))||(p.opportunityId!==undefined&&!opportunityIds.has(p.opportunityId))))return false;
 const workspaceErrors=validateWorkspaceRelations({clients,opportunities,sites,scenarios,checklists,reports},new Set(projects.map(p=>p.id)));
 if(workspaceErrors.length)return false;
 const companyIds=new Set(companies.map(x=>x.id)),projectIds=new Set(projects.map(x=>x.id));
 const companyById=new Map(companies.map(c=>[c.id,c]));
 return mandates.every(m=>{const company=companyById.get(m.principalCompanyId);if(!company||validateMandateRelations(m,companyIds,projectIds).length!==0)return false;const approvalRequired=["APPROVED","EXECUTED","ACTIVE","SUSPENDED","COMPLETED","TERMINATED","EXPIRED"].includes(m.status);const executionRequired=["EXECUTED","ACTIVE","SUSPENDED","COMPLETED","TERMINATED","EXPIRED"].includes(m.status);return (!approvalRequired||hasVerifiedSignatory(company,m.approvedAt!,"APPROVE_MANDATE",m.approvedBySignatoryId))&&(!executionRequired||hasVerifiedSignatory(company,m.executedAt!,"EXECUTE_MANDATE",m.executedBySignatoryId));});
}
export async function checksum(s:string){const d=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return Array.from(new Uint8Array(d),x=>x.toString(16).padStart(2,"0")).join("")}
