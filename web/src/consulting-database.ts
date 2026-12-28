import type { Client, Opportunity, OpportunityStatus, Site, FinancialScenario, RegulatoryChecklist, ConsultingReport, PrincipalCompany, Mandate, MandateStatus } from "./consulting";
import { canTransitionOpportunityStatus, validOpportunity, validPrincipalCompany, validMandate, validateMandateRelations, canTransitionMandateStatus, hasVerifiedSignatory } from "./consulting";
import type { Project, BackupV2 } from "./domain";
import { validProject, validBackup } from "./domain";

const DB = "spark-local";
const VERSION = 3;
const stores = ["projects", "clients", "opportunities", "sites", "scenarios", "checklists", "reports", "principalCompanies", "mandates"] as const;
type StoreName = typeof stores[number];

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB, VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      for (const name of stores) {
        if (db.objectStoreNames.contains(name)) continue;
        const store = db.createObjectStore(name, { keyPath: "id" });
        store.createIndex("updatedAt", "updatedAt", { unique: false });
        if (name === "opportunities") store.createIndex("clientId", "clientId", { unique: false });
        if (["sites", "scenarios", "checklists", "reports"].includes(name)) store.createIndex("projectId", "projectId", { unique: false });
        if (name === "reports") store.createIndex("clientId", "clientId", { unique: false });
        if (name === "mandates") store.createIndex("principalCompanyId", "principalCompanyId", { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error("SPARK database migration is blocked by another open tab; close other SPARK tabs and retry."));
  });
}

async function put<T extends { id: string }>(storeName: StoreName, value: T): Promise<void> {
  const db = await open();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      tx.objectStore(storeName).put(value);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error ?? new Error("IndexedDB write aborted."));
    });
  } finally {
    db.close();
  }
}

async function all<T>(storeName: StoreName): Promise<T[]> {
  const db = await open();
  try {
    return await new Promise<T[]>((resolve, reject) => {
      const request = db.transaction(storeName, "readonly").objectStore(storeName).getAll();
      request.onsuccess = () => resolve(request.result as T[]);
      request.onerror = () => reject(request.error);
    });
  } finally {
    db.close();
  }
}

export const putClient = (value: Client) => put("clients", value);
export const putOpportunity = (value: Opportunity) => put("opportunities", value);
export const putSite = (value: Site) => put("sites", value);
export const putScenario = (value: FinancialScenario) => put("scenarios", value);
export const putChecklist = (value: RegulatoryChecklist) => put("checklists", value);
export const putReport = (value: ConsultingReport) => put("reports", value);

export const allClients = () => all<Client>("clients");
export const allOpportunities = () => all<Opportunity>("opportunities");
export const allSites = () => all<Site>("sites");
export const allScenarios = () => all<FinancialScenario>("scenarios");
export const allChecklists = () => all<RegulatoryChecklist>("checklists");
export const allReports = () => all<ConsultingReport>("reports");

export async function exportWorkspaceBackup(exportedAt=new Date().toISOString()):Promise<BackupV2>{
 const db=await open();
 let backup:BackupV2;
 try{
  backup=await new Promise<BackupV2>((resolve,reject)=>{
   const tx=db.transaction([...stores],"readonly");
   const data={} as Record<StoreName,unknown[]>;
   for(const name of stores){
    const req=tx.objectStore(name).getAll();
    req.onsuccess=()=>{data[name]=req.result as unknown[];};
    req.onerror=()=>{try{tx.abort();}catch{};};
   }
   tx.oncomplete=()=>resolve({format:"SPARK-BACKUP",schemaVersion:2,exportedAt,projects:data.projects as Project[],clients:data.clients as Client[],opportunities:data.opportunities as Opportunity[],sites:data.sites as Site[],scenarios:data.scenarios as FinancialScenario[],checklists:data.checklists as RegulatoryChecklist[],reports:data.reports as ConsultingReport[],principalCompanies:data.principalCompanies as PrincipalCompany[],mandates:data.mandates as Mandate[]});
   tx.onerror=()=>reject(tx.error);
   tx.onabort=()=>reject(tx.error??new Error("Workspace backup snapshot transaction aborted."));
  });
 }finally{db.close();}
 if(!validBackup(backup))throw new Error("Stored workspace records or relationships failed validation; a complete verified backup was not produced.");
 return backup;
}

export async function restoreWorkspaceBackup(backup:BackupV2):Promise<void>{
 if(!validBackup(backup)||backup.schemaVersion!==2)throw new TypeError("Complete workspace backup is invalid.");
 const db=await open();
 try{
  await new Promise<void>((resolve,reject)=>{
   const tx=db.transaction([...stores],"readwrite");
   for(const name of stores)tx.objectStore(name).clear();
   const values:Record<StoreName,unknown[]>={projects:backup.projects,clients:backup.clients,opportunities:backup.opportunities,sites:backup.sites,scenarios:backup.scenarios,checklists:backup.checklists,reports:backup.reports,principalCompanies:backup.principalCompanies,mandates:backup.mandates};
   for(const name of stores)for(const value of values[name])tx.objectStore(name).put(value);
   tx.oncomplete=()=>resolve();
   tx.onerror=()=>reject(tx.error);
   tx.onabort=()=>reject(tx.error??new Error("Workspace restore transaction aborted."));
  });
 }finally{db.close();}
}


export const allPrincipalCompanies = () => all<PrincipalCompany>("principalCompanies");
export const allMandates = () => all<Mandate>("mandates");

export async function putPrincipalCompany(value:PrincipalCompany):Promise<void> {
 if(!validPrincipalCompany(value))throw new TypeError("Principal company record is invalid.");
 const db=await open();
 try {
  await new Promise<void>((resolve,reject)=>{
   const tx=db.transaction("principalCompanies","readwrite"),store=tx.objectStore("principalCompanies");
   const req=store.getAll();
   req.onsuccess=()=>{const existing=req.result as PrincipalCompany[];if(existing.some(x=>x.id!==value.id)){try{tx.abort();}catch{};return;}store.put(value);};
   req.onerror=()=>{try{tx.abort();}catch{};};
   tx.oncomplete=()=>resolve();
   tx.onerror=()=>reject(tx.error);
   tx.onabort=()=>reject(tx.error??new Error("Only one principal company is allowed in the active workspace."));
  });
 } finally {db.close();}
}

export async function putMandate(value:Mandate):Promise<void> {
 if(!validMandate(value))throw new TypeError("Mandate record is invalid.");
 const db=await open();
 try {
  await new Promise<void>((resolve,reject)=>{
   const tx=db.transaction(["mandates","principalCompanies","projects"],"readwrite");
   const companyReq=tx.objectStore("principalCompanies").getAll();
   const projectReq=tx.objectStore("projects").getAll();
   let companyReady=false,projectsReady=false,companies:PrincipalCompany[]=[],projects:Project[]=[];
   const validate=()=>{if(!companyReady||!projectsReady)return;const company=companies.find(x=>x.id===value.principalCompanyId);const errors=validateMandateRelations(value,new Set(companies.map(x=>x.id)),new Set(projects.map(x=>x.id)));const approvalRequired=["APPROVED","EXECUTED","ACTIVE","SUSPENDED","COMPLETED","TERMINATED","EXPIRED"].includes(value.status);const executionRequired=["EXECUTED","ACTIVE","SUSPENDED","COMPLETED","TERMINATED","EXPIRED"].includes(value.status);if(errors.length||!company||!validPrincipalCompany(company)||(approvalRequired&&!hasVerifiedSignatory(company,value.approvedAt!,"APPROVE_MANDATE",value.approvedBySignatoryId))||(executionRequired&&!hasVerifiedSignatory(company,value.executedAt!,"EXECUTE_MANDATE",value.executedBySignatoryId))){try{tx.abort();}catch{};return;}tx.objectStore("mandates").put(value);};
   companyReq.onsuccess=()=>{companies=companyReq.result as PrincipalCompany[];companyReady=true;validate();};
   projectReq.onsuccess=()=>{projects=projectReq.result as Project[];projectsReady=true;validate();};
   companyReq.onerror=()=>{try{tx.abort();}catch{};};
   projectReq.onerror=()=>{try{tx.abort();}catch{};};
   tx.oncomplete=()=>resolve();
   tx.onerror=()=>reject(tx.error);
   tx.onabort=()=>reject(tx.error??new Error("Mandate references an unavailable company or project."));
  });
 } finally {db.close();}
}

export async function transitionMandateStatus(id:string,next:MandateStatus,now=new Date().toISOString()):Promise<Mandate> {
 const db=await open();
 try {
  return await new Promise<Mandate>((resolve,reject)=>{
   const tx=db.transaction(["mandates","principalCompanies"],"readwrite"),store=tx.objectStore("mandates");
   let updated:Mandate|undefined,failure:Error|undefined,current:Mandate|undefined;
   const req=store.get(id);
   req.onsuccess=()=>{
    current=req.result as Mandate|undefined;
    if(!current){failure=new Error("Mandate not found: "+id);tx.abort();return;}
    if(!validMandate(current)){failure=new Error("Stored mandate record is invalid.");tx.abort();return;}
    if(!canTransitionMandateStatus(current.status,next)){failure=new Error("Invalid mandate transition: "+current.status+" -> "+next);tx.abort();return;}
    if(next==="APPROVED"||next==="EXECUTED"){const companyReq=tx.objectStore("principalCompanies").get(current.principalCompanyId);companyReq.onsuccess=()=>{const company=companyReq.result as PrincipalCompany|undefined;const action=next==="APPROVED"?"APPROVE_MANDATE":"EXECUTE_MANDATE";const at=next==="APPROVED"?current!.approvedAt:current!.executedAt;const signerId=next==="APPROVED"?current!.approvedBySignatoryId:current!.executedBySignatoryId;if(!company||!validPrincipalCompany(company)||!at||!hasVerifiedSignatory(company,at,action,signerId)){failure=new Error("Verified company signatory evidence for the required action is missing.");tx.abort();return;}continueTransition();};companyReq.onerror=()=>{failure=new Error("Could not verify company signatory evidence.");tx.abort();return;};return;}
    continueTransition();
   };
   const continueTransition=()=>{
    if(!current){failure=new Error("Mandate not found.");tx.abort();return;}
    if(["APPROVED","EXECUTED","ACTIVE","SUSPENDED","COMPLETED","TERMINATED","EXPIRED"].includes(next)&&(!current.approvalEvidenceRef||!current.approvedAt||!current.approvedBySignatoryId)){failure=new Error("Company approval evidence is required before this transition.");tx.abort();return;}
    if(["EXECUTED","ACTIVE","SUSPENDED","COMPLETED","TERMINATED","EXPIRED"].includes(next)&&(!current.executedEvidenceRef||!current.executedAt||!current.executedBySignatoryId)){failure=new Error("Executed governing-instrument evidence is required before this transition.");tx.abort();return;}
    updated={...current,status:next,statusHistory:[...current.statusHistory,{from:current.status,to:next,at:now}],updatedAt:now};
    store.put(updated);
   };
   req.onerror=()=>{failure=req.error??new Error("Could not read mandate.");tx.abort();};
   tx.oncomplete=()=>updated?resolve(updated):reject(new Error("Mandate transition completed without a result."));
   tx.onerror=()=>{failure??=tx.error??new Error("Mandate transition failed.");};
   tx.onabort=()=>reject(failure??tx.error??new Error("Mandate transition aborted."));
  });
 } finally {db.close();}
}


/** Applies an allowed opportunity status transition in a single IndexedDB transaction. */
export async function transitionOpportunityStatus(
  opportunityId: string,
  nextStatus: OpportunityStatus,
  now = new Date().toISOString()
): Promise<Opportunity> {
  const db = await open();
  try {
    return await new Promise<Opportunity>((resolve, reject) => {
      const tx = db.transaction("opportunities", "readwrite");
      const store = tx.objectStore("opportunities");
      let updated: Opportunity | undefined;
      let failure: Error | undefined;
      const request = store.get(opportunityId);

      request.onsuccess = () => {
        const current = request.result as Opportunity | undefined;
        if (!current) {
          failure = new Error("Opportunity not found: " + opportunityId);
          tx.abort();
          return;
        }
        if (!validOpportunity(current)) {
          failure = new Error("Stored opportunity record is invalid.");
          tx.abort();
          return;
        }
        if (current.convertedProjectId) {
          failure = new Error("A converted opportunity cannot change status.");
          tx.abort();
          return;
        }
        if (!canTransitionOpportunityStatus(current.status, nextStatus)) {
          failure = new Error("Invalid opportunity status transition: " + current.status + " -> " + nextStatus);
          tx.abort();
          return;
        }
        updated = { ...current, status: nextStatus, statusHistory: [...(current.statusHistory ?? []), { from: current.status, to: nextStatus, at: now }], updatedAt: now };
        store.put(updated);
      };
      request.onerror = () => {
        failure = request.error ?? new Error("Could not read opportunity.");
        tx.abort();
      };
      tx.oncomplete = () => updated ? resolve(updated) : reject(new Error("Opportunity transition completed without a result."));
      tx.onerror = () => { failure ??= tx.error ?? new Error("Opportunity transition failed."); };
      tx.onabort = () => reject(failure ?? tx.error ?? new Error("Opportunity transition aborted."));
    });
  } finally {
    db.close();
  }
}

/**
 * Converts a WON opportunity into a project atomically.
 * The client and opportunity provenance are preserved; duplicate conversions and
 * project-ID collisions abort the whole transaction.
 */
export async function convertOpportunityToProject(
  opportunityId: string,
  project: Project,
  now = new Date().toISOString()
): Promise<Project> {
  if (!validProject(project)) throw new TypeError("The target project is invalid.");
  const db = await open();
  try {
    return await new Promise<Project>((resolve, reject) => {
      const tx = db.transaction(["opportunities", "clients", "projects"], "readwrite");
      const opportunityStore = tx.objectStore("opportunities");
      const clientStore = tx.objectStore("clients");
      const projectStore = tx.objectStore("projects");
      let failure: Error | undefined;
      let created: Project | undefined;
      const opportunityRequest = opportunityStore.get(opportunityId);

      const abort = (message: string) => {
        failure = new Error(message);
        try { tx.abort(); } catch { reject(failure); }
      };

      opportunityRequest.onsuccess = () => {
        const opportunity = opportunityRequest.result as Opportunity | undefined;
        if (!opportunity) return abort("Opportunity not found: " + opportunityId);
        if (opportunity.status !== "WON") return abort("Only a WON opportunity can be converted to a project.");
        if (opportunity.convertedProjectId || opportunity.convertedAt) return abort("This opportunity has already been converted.");

        let client: Client | undefined;
        let existingProject: Project | undefined;
        let clientReady = false;
        let projectReady = false;
        const finishValidation = () => {
          if (!clientReady || !projectReady) return;
          if (!client) return abort("The opportunity references a missing client: " + opportunity.clientId);
          if (existingProject) return abort("A project with this ID already exists: " + project.id);

          created = {
            ...project,
            clientId: opportunity.clientId,
            opportunityId: opportunity.id,
            createdAt: project.createdAt || now,
            updatedAt: now
          };
          projectStore.add(created);
          opportunityStore.put({
            ...opportunity,
            convertedProjectId: created.id,
            convertedAt: now,
            updatedAt: now
          });
        };

        const clientRequest = clientStore.get(opportunity.clientId);
        clientRequest.onsuccess = () => {
          client = clientRequest.result as Client | undefined;
          clientReady = true;
          finishValidation();
        };
        clientRequest.onerror = () => abort("Could not validate the opportunity client.");

        const projectRequest = projectStore.get(project.id);
        projectRequest.onsuccess = () => {
          existingProject = projectRequest.result as Project | undefined;
          projectReady = true;
          finishValidation();
        };
        projectRequest.onerror = () => abort("Could not check the target project ID.");
      };
      opportunityRequest.onerror = () => abort("Could not read the opportunity.");
      tx.oncomplete = () => created ? resolve(created) : reject(new Error("Conversion completed without a project result."));
      tx.onerror = () => { failure ??= tx.error ?? new Error("Opportunity conversion failed."); };
      tx.onabort = () => reject(failure ?? tx.error ?? new Error("Opportunity conversion aborted."));
    });
  } finally {
    db.close();
  }
}
