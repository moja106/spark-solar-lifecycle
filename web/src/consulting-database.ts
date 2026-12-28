import type {Client,Opportunity,Site,FinancialScenario,RegulatoryChecklist,ConsultingReport} from "./consulting";
const DB="spark-local", VERSION=2;
const stores=["projects","clients","opportunities","sites","scenarios","checklists","reports"] as const;
type StoreName=typeof stores[number];
function open(){return new Promise<IDBDatabase>((resolve,reject)=>{const r=indexedDB.open(DB,VERSION);r.onupgradeneeded=()=>{const db=r.result;for(const name of stores)if(!db.objectStoreNames.contains(name)){const s=db.createObjectStore(name,{keyPath:"id"});s.createIndex("updatedAt","updatedAt",{unique:false});if(name==="opportunities")s.createIndex("clientId","clientId",{unique:false});if(["sites","scenarios","checklists","reports"].includes(name))s.createIndex("projectId","projectId",{unique:false});if(name==="reports")s.createIndex("clientId","clientId",{unique:false});}};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(new Error("SPARK database migration is blocked by another open tab; close other SPARK tabs and retry."));});}
async function put<T extends{id:string}>(store:StoreName,value:T){const db=await open();try{await new Promise<void>((resolve,reject)=>{const tx=db.transaction(store,"readwrite");tx.objectStore(store).put(value);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)});}finally{db.close();}}
async function all<T>(store:StoreName):Promise<T[]>{const db=await open();try{return await new Promise<T[]>((resolve,reject)=>{const r=db.transaction(store,"readonly").objectStore(store).getAll();r.onsuccess=()=>resolve(r.result as T[]);r.onerror=()=>reject(r.error)});}finally{db.close();}}
export const putClient=(v:Client)=>put("clients",v);
export const putOpportunity=(v:Opportunity)=>put("opportunities",v);
export const putSite=(v:Site)=>put("sites",v);
export const putScenario=(v:FinancialScenario)=>put("scenarios",v);
export const putChecklist=(v:RegulatoryChecklist)=>put("checklists",v);
export const putReport=(v:ConsultingReport)=>put("reports",v);
export const allClients=()=>all<Client>("clients");
export const allOpportunities=()=>all<Opportunity>("opportunities");
export const allSites=()=>all<Site>("sites");
export const allScenarios=()=>all<FinancialScenario>("scenarios");
export const allChecklists=()=>all<RegulatoryChecklist>("checklists");
export const allReports=()=>all<ConsultingReport>("reports");
