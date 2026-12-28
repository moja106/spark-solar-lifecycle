export type ISODateTime = string;
export type ClientKind = "INVESTOR" | "LANDOWNER" | "INDUSTRIAL_CONSUMER" | "DEVELOPER" | "OTHER";
export type OpportunityStatus = "NEW" | "QUALIFIED" | "PROPOSAL" | "WON" | "LOST" | "ON_HOLD";
export interface Client { id:string; kind:ClientKind; name:string; phone?:string; email?:string; notes:string; createdAt:ISODateTime; updatedAt:ISODateTime }
export interface OpportunityStatusEvent { from:OpportunityStatus; to:OpportunityStatus; at:ISODateTime }
export interface Opportunity { id:string; clientId:string; title:string; kind:"INVESTMENT"|"LAND"|"SELF_SUPPLY"|"DEVELOPMENT"|"CONSULTING"; status:OpportunityStatus; targetCapacityMWp?:number; convertedProjectId?:string; convertedAt?:ISODateTime; statusHistory?:OpportunityStatusEvent[]; notes:string; createdAt:ISODateTime; updatedAt:ISODateTime }
export interface Site { id:string; projectId:string; title:string; province:string; city:string; address:string; latitude?:number; longitude?:number; coordinateReferenceSystem?:"EPSG:4326"; areaHectares?:number; landStatus:"UNKNOWN"|"OWNED"|"LEASED"|"NEGOTIATING"; notes:string; createdAt:ISODateTime; updatedAt:ISODateTime }
export interface FinancialScenario { id:string; projectId:string; name:string; capacityMWp:number; capexIRR:number; annualOpexIRR:number; annualGenerationKWh:number; tariffIRRPerKWh:number; discountRate:number; projectLifeYears:number; currency:"IRR"; assumptions:string[]; createdAt:ISODateTime; updatedAt:ISODateTime }
export interface RegulatoryItem { id:string; title:string; status:"NOT_ASSESSED"|"PENDING"|"IN_PROGRESS"|"VERIFIED"|"NOT_APPLICABLE"; sourceUrl?:string; sourceDate?:string; notes:string }
export interface RegulatoryChecklist { id:string; projectId:string; items:RegulatoryItem[]; updatedAt:ISODateTime }
export interface ConsultingReport { id:string; clientId:string; projectId:string; title:string; executiveSummary:string; findings:string[]; assumptions:string[]; limitations:string[]; generatedAt:ISODateTime }
export interface ConsultingWorkspace { clients:Client[]; opportunities:Opportunity[]; sites:Site[]; scenarios:FinancialScenario[]; checklists:RegulatoryChecklist[]; reports:ConsultingReport[] }

export type MandateInstrumentType = "CONSULTING_SERVICES" | "PROJECT_MANAGEMENT" | "DEVELOPMENT_SERVICES" | "AGENCY_POWER_OF_ATTORNEY" | "OTHER";
export type MandateStatus = "DRAFT" | "UNDER_REVIEW" | "APPROVED" | "EXECUTED" | "ACTIVE" | "SUSPENDED" | "COMPLETED" | "TERMINATED" | "EXPIRED";
export const mandateServices = ["MARKET_RESEARCH","SITE_SCREENING","TECHNICAL_FEASIBILITY","FINANCIAL_FEASIBILITY","REGULATORY_RESEARCH","PERMIT_COORDINATION","ENGINEERING_COORDINATION","PROCUREMENT_SUPPORT","EPC_COORDINATION","CONSTRUCTION_MONITORING","COMMISSIONING_SUPPORT","ASSET_MANAGEMENT","OPERATIONS_MAINTENANCE","REPOWERING","DECOMMISSIONING"] as const;
export type MandateService = typeof mandateServices[number];
export type AuthorityAction = "ANALYSE" | "ADVISE" | "RECOMMEND" | "PREPARE_DOCUMENTS" | "COORDINATE" | "SUBMIT_FOR_PRINCIPAL_APPROVAL" | "APPROVE_TECHNICAL_DELIVERABLE" | "APPROVE_BUDGET" | "COMMIT_EXPENDITURE" | "SIGN_CONTRACT" | "REPRESENT_BEFORE_AUTHORITY" | "RECEIVE_FUNDS" | "APPOINT_SUBAGENT";
export type IranianCompanyLegalForm = "UNCONFIRMED" | "PUBLIC_JOINT_STOCK" | "PRIVATE_JOINT_STOCK" | "LIMITED_LIABILITY" | "GENERAL_PARTNERSHIP" | "LIMITED_PARTNERSHIP" | "COOPERATIVE" | "OTHER";
export type CorporateAuthorityEvidenceKind = "ARTICLES_OF_ASSOCIATION" | "ARTICLES_AMENDMENT" | "OFFICIAL_GAZETTE_NOTICE" | "COMPANY_REGISTRATION_EXTRACT" | "BOARD_RESOLUTION" | "SHAREHOLDERS_RESOLUTION" | "MANAGING_DIRECTOR_APPOINTMENT" | "SIGNATORY_AUTHORITY_NOTICE" | "POWER_OF_ATTORNEY" | "OTHER";
export type AuthorityVerificationStatus = "UNVERIFIED" | "REVIEWED" | "VERIFIED";
export type CorporateAuthorityAction = "APPROVE_MANDATE" | "EXECUTE_MANDATE" | "SIGN_CONTRACT" | "COMMIT_EXPENDITURE" | "REPRESENT_BEFORE_AUTHORITY" | "RECEIVE_FUNDS" | "APPOINT_SUBAGENT";
export interface CorporateAuthorityEvidence { id:string; kind:CorporateAuthorityEvidenceKind; reference:string; issuer:string; issueDate?:string; effectiveFrom?:string; effectiveTo?:string; sourceUrl?:string; fileHash?:string; verificationStatus:AuthorityVerificationStatus; reviewer?:string; reviewedAt?:ISODateTime; revokedAt?:ISODateTime; revocationEvidenceRef?:string; notes:string }
export interface AuthorizedSignatory { id:string; name:string; position:string; signatureMode:"SOLE"|"JOINT"|"OTHER"; requiredCoSignatories:string[]; authorityScope:string; amountLimitIRR?:number; validFrom:string; validTo?:string; evidenceIds:string[]; authorizedActions:CorporateAuthorityAction[]; verificationStatus:AuthorityVerificationStatus; reviewer?:string; reviewedAt?:ISODateTime; revokedAt?:ISODateTime; revocationEvidenceRef?:string; notes:string }
export interface PrincipalCompany { id:string; legalName:string; jurisdiction:"IR"; legalForm?:IranianCompanyLegalForm; registrationNumber?:string; nationalId?:string; address:string; primaryContactName?:string; primaryContactRole?:string; phone?:string; email?:string; corporateAuthorityEvidence?:CorporateAuthorityEvidence[]; authorizedSignatories?:AuthorizedSignatory[]; notes:string; createdAt:ISODateTime; updatedAt:ISODateTime }
export interface MandateScopeItem { service:MandateService; included:boolean; description:string; deliverable:string; acceptanceCriteria:string }
export interface MandateAuthorityGrant { id:string; action:AuthorityAction; scopeDescription:string; projectIds:string[]; amountLimitIRR?:number; validFrom:string; validTo?:string; evidenceReference:string; grantorAuthorityEvidenceRef:string; status:"ACTIVE"|"SUSPENDED"|"REVOKED" }
export interface MandateStatusEvent { from:MandateStatus; to:MandateStatus; at:ISODateTime; evidenceReference?:string }
export interface Mandate { id:string; principalCompanyId:string; title:string; instrumentType:MandateInstrumentType; instrumentReference?:string; objective:string; status:MandateStatus; effectiveFrom:string; effectiveTo?:string; revision:number; projectIds:string[]; scopeItems:MandateScopeItem[]; excludedServices:string[]; reservedDecisions:string[]; authorityGrants:MandateAuthorityGrant[]; approvalEvidenceRef?:string; approvedAt?:ISODateTime; approvedBySignatoryId?:string; executedEvidenceRef?:string; executedAt?:ISODateTime; executedBySignatoryId?:string; statusHistory:MandateStatusEvent[]; createdAt:ISODateTime; updatedAt:ISODateTime }

const dateOk=(v:unknown)=>typeof v==="string"&&!Number.isNaN(Date.parse(v));
const nonempty=(v:unknown)=>typeof v==="string"&&v.trim().length>0;
const positive=(v:unknown)=>typeof v==="number"&&Number.isFinite(v)&&v>0;
export function validClient(v:unknown):v is Client { if(!v||typeof v!=="object")return false;const x=v as Record<string,unknown>;return nonempty(x.id)&&nonempty(x.name)&&["INVESTOR","LANDOWNER","INDUSTRIAL_CONSUMER","DEVELOPER","OTHER"].includes(String(x.kind))&&typeof x.notes==="string"&&dateOk(x.createdAt)&&dateOk(x.updatedAt)&& (x.phone===undefined||typeof x.phone==="string")&&(x.email===undefined||(typeof x.email==="string"&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.email))); }
export function validOpportunity(v:unknown):v is Opportunity { if(!v||typeof v!=="object")return false;const x=v as Record<string,unknown>;return nonempty(x.id)&&nonempty(x.clientId)&&nonempty(x.title)&&["INVESTMENT","LAND","SELF_SUPPLY","DEVELOPMENT","CONSULTING"].includes(String(x.kind))&&["NEW","QUALIFIED","PROPOSAL","WON","LOST","ON_HOLD"].includes(String(x.status))&&typeof x.notes==="string"&&dateOk(x.createdAt)&&dateOk(x.updatedAt)&&(x.targetCapacityMWp===undefined||positive(x.targetCapacityMWp))&&((x.convertedProjectId===undefined&&x.convertedAt===undefined)||(nonempty(x.convertedProjectId)&&dateOk(x.convertedAt)))&&(x.statusHistory===undefined||(Array.isArray(x.statusHistory)&&x.statusHistory.every((event)=>!!event&&typeof event==="object"&&["NEW","QUALIFIED","PROPOSAL","WON","LOST","ON_HOLD"].includes(String((event as Record<string,unknown>).from))&&["NEW","QUALIFIED","PROPOSAL","WON","LOST","ON_HOLD"].includes(String((event as Record<string,unknown>).to))&&canTransitionOpportunityStatus((event as Record<string,unknown>).from as OpportunityStatus,(event as Record<string,unknown>).to as OpportunityStatus)&&dateOk((event as Record<string,unknown>).at)))); }
export function validSite(v:unknown):v is Site {if(!v||typeof v!=="object")return false;const x=v as Record<string,unknown>;return nonempty(x.id)&&nonempty(x.projectId)&&nonempty(x.title)&&typeof x.province==="string"&&typeof x.city==="string"&&typeof x.address==="string"&&["UNKNOWN","OWNED","LEASED","NEGOTIATING"].includes(String(x.landStatus))&&typeof x.notes==="string"&&dateOk(x.createdAt)&&dateOk(x.updatedAt)&&(x.latitude===undefined||(typeof x.latitude==="number"&&x.latitude>=-90&&x.latitude<=90))&&(x.longitude===undefined||(typeof x.longitude==="number"&&x.longitude>=-180&&x.longitude<=180))&&(x.areaHectares===undefined||positive(x.areaHectares))&&((x.latitude===undefined)===(x.longitude===undefined))&&(x.latitude===undefined?x.coordinateReferenceSystem===undefined:x.coordinateReferenceSystem==="EPSG:4326");}
export function validScenario(v:unknown):v is FinancialScenario {if(!v||typeof v!=="object")return false;const x=v as Record<string,unknown>;return nonempty(x.id)&&nonempty(x.projectId)&&nonempty(x.name)&&positive(x.capacityMWp)&&typeof x.capexIRR==="number"&&Number.isFinite(x.capexIRR)&&x.capexIRR>=0&&typeof x.annualOpexIRR==="number"&&Number.isFinite(x.annualOpexIRR)&&x.annualOpexIRR>=0&&positive(x.annualGenerationKWh)&&typeof x.tariffIRRPerKWh==="number"&&Number.isFinite(x.tariffIRRPerKWh)&&x.tariffIRRPerKWh>=0&&typeof x.discountRate==="number"&&Number.isFinite(x.discountRate)&&x.discountRate>=0&&x.discountRate<1&&Number.isInteger(x.projectLifeYears)&&Number(x.projectLifeYears)>=1&&Number(x.projectLifeYears)<=50&&x.currency==="IRR"&&Array.isArray(x.assumptions)&&x.assumptions.every(a=>typeof a==="string")&&dateOk(x.createdAt)&&dateOk(x.updatedAt);}
export function validWorkspace(v:unknown):v is ConsultingWorkspace {if(!v||typeof v!=="object")return false;const x=v as Record<string,unknown>;return ["clients","opportunities","sites","scenarios","checklists","reports"].every(k=>Array.isArray(x[k]));}
export function validateWorkspaceRelations(w:ConsultingWorkspace,projectIds:Set<string>):string[]{const errors:string[]=[];const clients=new Set(w.clients.map(x=>x.id));for(const o of w.opportunities){if(!clients.has(o.clientId))errors.push("Opportunity "+o.id+" references missing client "+o.clientId);if(o.convertedProjectId&&!projectIds.has(o.convertedProjectId))errors.push("Opportunity "+o.id+" references missing converted project "+o.convertedProjectId);}for(const s of w.sites)if(!projectIds.has(s.projectId))errors.push("Site "+s.id+" references missing project "+s.projectId);for(const s of w.scenarios)if(!projectIds.has(s.projectId))errors.push("Scenario "+s.id+" references missing project "+s.projectId);for(const c of w.checklists)if(!projectIds.has(c.projectId))errors.push("Checklist "+c.id+" references missing project "+c.projectId);for(const r of w.reports){if(!clients.has(r.clientId))errors.push("Report "+r.id+" references missing client "+r.clientId);if(!projectIds.has(r.projectId))errors.push("Report "+r.id+" references missing project "+r.projectId);}return errors;}
export function emptyWorkspace():ConsultingWorkspace{return{clients:[],opportunities:[],sites:[],scenarios:[],checklists:[],reports:[]};}

export function canTransitionOpportunityStatus(from:OpportunityStatus,to:OpportunityStatus):boolean {
  const transitions:Record<OpportunityStatus,readonly OpportunityStatus[]> = {
    NEW:["QUALIFIED","ON_HOLD","LOST"],
    QUALIFIED:["PROPOSAL","ON_HOLD","LOST"],
    PROPOSAL:["WON","ON_HOLD","LOST"],
    ON_HOLD:["NEW","QUALIFIED","PROPOSAL","LOST"],
    WON:[],
    LOST:[]
  };
  return transitions[from]?.includes(to) ?? false;
}


const legalForms:IranianCompanyLegalForm[]=["UNCONFIRMED","PUBLIC_JOINT_STOCK","PRIVATE_JOINT_STOCK","LIMITED_LIABILITY","GENERAL_PARTNERSHIP","LIMITED_PARTNERSHIP","COOPERATIVE","OTHER"];
const authorityEvidenceKinds:CorporateAuthorityEvidenceKind[]=["ARTICLES_OF_ASSOCIATION","ARTICLES_AMENDMENT","OFFICIAL_GAZETTE_NOTICE","COMPANY_REGISTRATION_EXTRACT","BOARD_RESOLUTION","SHAREHOLDERS_RESOLUTION","MANAGING_DIRECTOR_APPOINTMENT","SIGNATORY_AUTHORITY_NOTICE","POWER_OF_ATTORNEY","OTHER"];
const verificationStatuses:AuthorityVerificationStatus[]=["UNVERIFIED","REVIEWED","VERIFIED"];
const corporateActions:CorporateAuthorityAction[]=["APPROVE_MANDATE","EXECUTE_MANDATE","SIGN_CONTRACT","COMMIT_EXPENDITURE","REPRESENT_BEFORE_AUTHORITY","RECEIVE_FUNDS","APPOINT_SUBAGENT"];
export function validCorporateAuthorityEvidence(v:unknown):v is CorporateAuthorityEvidence {
 if(!v||typeof v!=="object")return false;const x=v as Record<string,unknown>;
 return nonempty(x.id)&&authorityEvidenceKinds.includes(x.kind as CorporateAuthorityEvidenceKind)&&nonempty(x.reference)&&nonempty(x.issuer)&&verificationStatuses.includes(x.verificationStatus as AuthorityVerificationStatus)&&typeof x.notes==="string"&&
 (x.issueDate===undefined||dateOk(x.issueDate))&&(x.effectiveFrom===undefined||dateOk(x.effectiveFrom))&&(x.effectiveTo===undefined||(dateOk(x.effectiveTo)&&(x.effectiveFrom===undefined||Date.parse(String(x.effectiveTo))>=Date.parse(String(x.effectiveFrom)))))&&
 (x.sourceUrl===undefined||typeof x.sourceUrl==="string")&&(x.fileHash===undefined||typeof x.fileHash==="string")&&(x.reviewer===undefined||typeof x.reviewer==="string")&&(x.reviewedAt===undefined||dateOk(x.reviewedAt))&&(x.revokedAt===undefined||dateOk(x.revokedAt))&&(x.revocationEvidenceRef===undefined||nonempty(x.revocationEvidenceRef))&&((x.revokedAt===undefined)===(x.revocationEvidenceRef===undefined))&&
 (x.verificationStatus!=="VERIFIED"||(nonempty(x.reviewer)&&dateOk(x.reviewedAt)));
}
export function validAuthorizedSignatory(v:unknown):v is AuthorizedSignatory {
 if(!v||typeof v!=="object")return false;const x=v as Record<string,unknown>;
 return nonempty(x.id)&&nonempty(x.name)&&nonempty(x.position)&&["SOLE","JOINT","OTHER"].includes(String(x.signatureMode))&&Array.isArray(x.requiredCoSignatories)&&x.requiredCoSignatories.every(nonempty)&&nonempty(x.authorityScope)&&dateOk(x.validFrom)&&
 (x.validTo===undefined||(dateOk(x.validTo)&&Date.parse(String(x.validTo))>=Date.parse(String(x.validFrom))))&&Array.isArray(x.evidenceIds)&&x.evidenceIds.every(nonempty)&&verificationStatuses.includes(x.verificationStatus as AuthorityVerificationStatus)&&typeof x.notes==="string"&&
 (x.amountLimitIRR===undefined||(typeof x.amountLimitIRR==="number"&&Number.isFinite(x.amountLimitIRR)&&x.amountLimitIRR>=0))&&Array.isArray(x.authorizedActions)&&x.authorizedActions.every(a=>corporateActions.includes(a as CorporateAuthorityAction))&&(x.reviewer===undefined||typeof x.reviewer==="string")&&(x.reviewedAt===undefined||dateOk(x.reviewedAt))&&(x.revokedAt===undefined||dateOk(x.revokedAt))&&(x.revocationEvidenceRef===undefined||nonempty(x.revocationEvidenceRef))&&((x.revokedAt===undefined)===(x.revocationEvidenceRef===undefined))&&
 (x.verificationStatus!=="VERIFIED"||(nonempty(x.reviewer)&&dateOk(x.reviewedAt)&&x.evidenceIds.length>0&&x.authorizedActions.length>0))&&(x.signatureMode!=="JOINT"||(x.requiredCoSignatories.length>0&&!x.requiredCoSignatories.includes(String(x.name))));
}
export function validPrincipalCompany(v:unknown):v is PrincipalCompany {
 if(!v||typeof v!=="object")return false;const x=v as Record<string,unknown>;
 if(!(nonempty(x.id)&&nonempty(x.legalName)&&x.jurisdiction==="IR"&&typeof x.address==="string"&&typeof x.notes==="string"&&dateOk(x.createdAt)&&dateOk(x.updatedAt)))return false;
 if(x.legalForm!==undefined&&!legalForms.includes(x.legalForm as IranianCompanyLegalForm))return false;
 if(!["registrationNumber","nationalId","primaryContactName","primaryContactRole","phone"].every(k=>x[k]===undefined||typeof x[k]==="string"))return false;
 if(x.email!==undefined&&(typeof x.email!=="string"||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.email as string)))return false;
 const evidence=(x.corporateAuthorityEvidence??[]) as unknown[],signatories=(x.authorizedSignatories??[]) as unknown[];
 if(!Array.isArray(evidence)||!evidence.every(validCorporateAuthorityEvidence)||!Array.isArray(signatories)||!signatories.every(validAuthorizedSignatory))return false;
 const evidenceById=new Map((evidence as CorporateAuthorityEvidence[]).map(e=>[e.id,e]));
 return (signatories as AuthorizedSignatory[]).every(s=>s.evidenceIds.every(id=>evidenceById.has(id))&&(s.verificationStatus!=="VERIFIED"||s.evidenceIds.every(id=>evidenceById.get(id)?.verificationStatus==="VERIFIED")));
}
export function hasVerifiedSignatory(company:PrincipalCompany,at=new Date().toISOString(),action:CorporateAuthorityAction="APPROVE_MANDATE",signatoryId?:string):boolean {
 const now=Date.parse(at);
 if(!company.legalForm||company.legalForm==="UNCONFIRMED")return false;
 const current=(s:AuthorizedSignatory)=>s.verificationStatus==="VERIFIED"&&!!s.reviewedAt&&Date.parse(s.reviewedAt)<=now&&(s.revokedAt===undefined||Date.parse(s.revokedAt)>now)&&s.authorizedActions.includes(action)&&Date.parse(s.validFrom)<=now&&(s.validTo===undefined||Date.parse(s.validTo)>=now)&&s.evidenceIds.length>0&&s.evidenceIds.every(id=>(company.corporateAuthorityEvidence??[]).some(e=>e.id===id&&e.verificationStatus==="VERIFIED"&&!!e.reviewedAt&&Date.parse(e.reviewedAt)<=now&&(e.revokedAt===undefined||Date.parse(e.revokedAt)>now)&&(e.effectiveFrom===undefined||Date.parse(e.effectiveFrom)<=now)&&(e.effectiveTo===undefined||Date.parse(e.effectiveTo)>=now)));
 const signatories=company.authorizedSignatories??[];
 const candidates=signatoryId?signatories.filter(s=>s.id===signatoryId):signatories;
 return candidates.some(s=>current(s)&&(s.signatureMode!=="JOINT"||s.requiredCoSignatories.every(name=>signatories.some(other=>other.id!==s.id&&other.name===name&&current(other)))));
}

const mandateStatuses:MandateStatus[]=["DRAFT","UNDER_REVIEW","APPROVED","EXECUTED","ACTIVE","SUSPENDED","COMPLETED","TERMINATED","EXPIRED"];
const authorityActions:AuthorityAction[]=["ANALYSE","ADVISE","RECOMMEND","PREPARE_DOCUMENTS","COORDINATE","SUBMIT_FOR_PRINCIPAL_APPROVAL","APPROVE_TECHNICAL_DELIVERABLE","APPROVE_BUDGET","COMMIT_EXPENDITURE","SIGN_CONTRACT","REPRESENT_BEFORE_AUTHORITY","RECEIVE_FUNDS","APPOINT_SUBAGENT"];
export function validMandateAuthorityGrant(v:unknown):v is MandateAuthorityGrant {
 if(!v||typeof v!=="object")return false;const x=v as Record<string,unknown>;
 return nonempty(x.id)&&authorityActions.includes(x.action as AuthorityAction)&&nonempty(x.scopeDescription)&&Array.isArray(x.projectIds)&&x.projectIds.every(nonempty)&&dateOk(x.validFrom)&&
 (x.validTo===undefined||(dateOk(x.validTo)&&Date.parse(String(x.validTo))>=Date.parse(String(x.validFrom))))&&nonempty(x.evidenceReference)&&nonempty(x.grantorAuthorityEvidenceRef)&&["ACTIVE","SUSPENDED","REVOKED"].includes(String(x.status))&&
 (x.amountLimitIRR===undefined||(typeof x.amountLimitIRR==="number"&&Number.isFinite(x.amountLimitIRR)&&x.amountLimitIRR>=0));
}
export function validMandate(v:unknown):v is Mandate {
 if(!v||typeof v!=="object")return false;const x=v as Record<string,unknown>;
 const scopeOk=Array.isArray(x.scopeItems)&&x.scopeItems.length>0&&x.scopeItems.every(item=>!!item&&typeof item==="object"&&mandateServices.includes((item as Record<string,unknown>).service as MandateService)&&typeof (item as Record<string,unknown>).included==="boolean"&&nonempty((item as Record<string,unknown>).description)&&nonempty((item as Record<string,unknown>).deliverable)&&nonempty((item as Record<string,unknown>).acceptanceCriteria));
 const status=x.status as MandateStatus;
 const approvalRequired=["APPROVED","EXECUTED","ACTIVE","SUSPENDED","COMPLETED","TERMINATED","EXPIRED"].includes(status);
 const executionRequired=["EXECUTED","ACTIVE","SUSPENDED","COMPLETED","TERMINATED","EXPIRED"].includes(status);
 return nonempty(x.id)&&nonempty(x.principalCompanyId)&&nonempty(x.title)&&["CONSULTING_SERVICES","PROJECT_MANAGEMENT","DEVELOPMENT_SERVICES","AGENCY_POWER_OF_ATTORNEY","OTHER"].includes(String(x.instrumentType))&&nonempty(x.objective)&&mandateStatuses.includes(status)&&dateOk(x.effectiveFrom)&&
 (x.effectiveTo===undefined||(dateOk(x.effectiveTo)&&Date.parse(String(x.effectiveTo))>=Date.parse(String(x.effectiveFrom))))&&Number.isInteger(x.revision)&&Number(x.revision)>=1&&Array.isArray(x.projectIds)&&x.projectIds.length>0&&x.projectIds.every(nonempty)&&new Set(x.projectIds as string[]).size===(x.projectIds as string[]).length&&scopeOk&&Array.isArray(x.excludedServices)&&x.excludedServices.every(s=>typeof s==="string")&&Array.isArray(x.reservedDecisions)&&x.reservedDecisions.every(s=>typeof s==="string")&&Array.isArray(x.authorityGrants)&&x.authorityGrants.every(validMandateAuthorityGrant)&&Array.isArray(x.statusHistory)&&x.statusHistory.every(e=>!!e&&typeof e==="object"&&mandateStatuses.includes((e as Record<string,unknown>).from as MandateStatus)&&mandateStatuses.includes((e as Record<string,unknown>).to as MandateStatus)&&canTransitionMandateStatus((e as Record<string,unknown>).from as MandateStatus,(e as Record<string,unknown>).to as MandateStatus)&&dateOk((e as Record<string,unknown>).at))&&dateOk(x.createdAt)&&dateOk(x.updatedAt)&&
 (x.instrumentReference===undefined||typeof x.instrumentReference==="string")&&
 (!approvalRequired||(nonempty(x.approvalEvidenceRef)&&dateOk(x.approvedAt)&&nonempty(x.approvedBySignatoryId)))&&
 (!executionRequired||(nonempty(x.executedEvidenceRef)&&dateOk(x.executedAt)&&nonempty(x.executedBySignatoryId)));
}
export function validateMandateRelations(m:Mandate,principalCompanyIds:Set<string>,projectIds:Set<string>):string[] {
 const errors:string[]=[];
 if(!principalCompanyIds.has(m.principalCompanyId))errors.push("Mandate "+m.id+" references missing principal company "+m.principalCompanyId);
 for(const id of m.projectIds)if(!projectIds.has(id))errors.push("Mandate "+m.id+" references missing project "+id);
 for(const grant of m.authorityGrants)for(const id of grant.projectIds)if(!m.projectIds.includes(id))errors.push("Authority grant "+grant.id+" exceeds mandate project scope: "+id);
 return errors;
}
export function canTransitionMandateStatus(from:MandateStatus,to:MandateStatus):boolean {
 const transitions:Record<MandateStatus,readonly MandateStatus[]> = {
 DRAFT:["UNDER_REVIEW"],UNDER_REVIEW:["DRAFT","APPROVED"],APPROVED:["DRAFT","EXECUTED"],
 EXECUTED:["ACTIVE","SUSPENDED","TERMINATED","EXPIRED"],ACTIVE:["SUSPENDED","COMPLETED","TERMINATED","EXPIRED"],
 SUSPENDED:["ACTIVE","TERMINATED","EXPIRED"],COMPLETED:[],TERMINATED:[],EXPIRED:[]
 };
 return transitions[from]?.includes(to)??false;
}
