import{describe,expect,it}from"vitest";
import{validClient,validOpportunity,validSite,validScenario,emptyWorkspace,validateWorkspaceRelations,canTransitionOpportunityStatus,type Client,type Opportunity,type Site,type FinancialScenario}from"./consulting";
const now="2026-12-28T00:00:00.000Z";
const client:Client={id:"c1",kind:"INVESTOR",name:"Investor A",notes:"",createdAt:now,updatedAt:now};
const opportunity:Opportunity={id:"o1",clientId:"c1",title:"Solar investment",kind:"INVESTMENT",status:"NEW",notes:"",createdAt:now,updatedAt:now};
const site:Site={id:"s1",projectId:"p1",title:"Yazd site",province:"Yazd",city:"Yazd",address:"",landStatus:"UNKNOWN",notes:"",createdAt:now,updatedAt:now};
const scenario:FinancialScenario={id:"f1",projectId:"p1",name:"Base",capacityMWp:1,capexIRR:100,annualOpexIRR:2,annualGenerationKWh:1800000,tariffIRRPerKWh:1000,discountRate:.2,projectLifeYears:20,currency:"IRR",assumptions:["Illustrative only"],createdAt:now,updatedAt:now};
describe("consulting domain contracts",()=>{
it("accepts valid client, opportunity, site and financial scenario",()=>{expect(validClient(client)).toBe(true);expect(validOpportunity(opportunity)).toBe(true);expect(validSite(site)).toBe(true);expect(validScenario(scenario)).toBe(true)});
it("rejects invalid coordinates and financial ranges",()=>{expect(validSite({...site,latitude:91})).toBe(false);expect(validScenario({...scenario,discountRate:1})).toBe(false);expect(validScenario({...scenario,discountRate:1.2})).toBe(false);expect(validScenario({...scenario,discountRate:Number.NaN})).toBe(false);expect(validScenario({...scenario,capacityMWp:0})).toBe(false);expect(validClient({...client,email:"not-an-email"})).toBe(false);expect(validSite({...site,latitude:35})).toBe(false)});
it("detects broken client and project relationships",()=>{const w=emptyWorkspace();w.clients=[client];w.opportunities=[{...opportunity,clientId:"missing"}];w.sites=[site];expect(validateWorkspaceRelations(w,new Set())).toHaveLength(2)});
it("accepts valid relationship graph",()=>{const w=emptyWorkspace();w.clients=[client];w.opportunities=[opportunity];w.sites=[site];w.scenarios=[scenario];expect(validateWorkspaceRelations(w,new Set(["p1"]))).toEqual([])});
it("enforces explicit opportunity lifecycle transitions",()=>{expect(canTransitionOpportunityStatus("NEW","QUALIFIED")).toBe(true);expect(canTransitionOpportunityStatus("PROPOSAL","WON")).toBe(true);expect(canTransitionOpportunityStatus("WON","LOST")).toBe(false);expect(canTransitionOpportunityStatus("LOST","NEW")).toBe(false)});
it("requires paired conversion project ID and timestamp",()=>{expect(validOpportunity({...opportunity,status:"WON",convertedProjectId:"p1",convertedAt:now})).toBe(true);expect(validOpportunity({...opportunity,status:"WON",convertedProjectId:"p1"})).toBe(false);expect(validOpportunity({...opportunity,status:"WON",convertedAt:now})).toBe(false)});
it("detects an orphaned converted-project reference",()=>{const w=emptyWorkspace();w.clients=[client];w.opportunities=[{...opportunity,status:"WON",convertedProjectId:"missing",convertedAt:now}];expect(validateWorkspaceRelations(w,new Set())).toHaveLength(1)});
});
