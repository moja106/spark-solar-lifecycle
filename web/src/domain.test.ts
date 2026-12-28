import {describe,expect,it} from "vitest";
import {validBackup,validProject,type Project} from "./domain";
import type { PrincipalCompany, Mandate } from "./consulting";
const project:Project={id:"p-1",title:"Solar Yazd",jurisdiction:"IR",locationNote:"Yazd",capacityMWp:5,technology:"PV",stage:"OPPORTUNITY",createdAt:"2026-01-01T00:00:00.000Z",updatedAt:"2026-01-01T00:00:00.000Z"};
const company:PrincipalCompany={id:"principal-1",legalName:"Principal Co.",jurisdiction:"IR",address:"Tehran",notes:"",createdAt:"2026-01-01T00:00:00.000Z",updatedAt:"2026-01-01T00:00:00.000Z"};
const mandate:Mandate={id:"m-1",principalCompanyId:"principal-1",title:"Lifecycle mandate",instrumentType:"CONSULTING_SERVICES",objective:"Manage lifecycle advisory",status:"DRAFT",effectiveFrom:"2026-01-01T00:00:00.000Z",revision:1,projectIds:["p-1"],scopeItems:[{service:"SITE_SCREENING",included:true,description:"Screen site",deliverable:"Site report",acceptanceCriteria:"Evidence-backed assessment"}],excludedServices:[],reservedDecisions:["Investment approval"],authorityGrants:[],statusHistory:[],createdAt:"2026-01-01T00:00:00.000Z",updatedAt:"2026-01-01T00:00:00.000Z"};
describe("SPARK project contract",()=>{
 it("accepts a valid project",()=>expect(validProject(project)).toBe(true));
 it("preserves optional client and opportunity provenance",()=>expect(validProject({...project,clientId:"c-1",opportunityId:"o-1"})).toBe(true));
 it("rejects empty provenance identifiers",()=>expect(validProject({...project,clientId:""})).toBe(false));
 it("rejects non-positive capacity",()=>expect(validProject({...project,capacityMWp:0})).toBe(false));
 it("rejects unsupported lifecycle codes",()=>expect(validProject({...project,stage:"UNKNOWN"})).toBe(false));
 it("accepts a unique-ID backup",()=>expect(validBackup({format:"SPARK-BACKUP",schemaVersion:1,exportedAt:"2026-01-01T00:00:00.000Z",projects:[project]})).toBe(true));
 it("rejects duplicate IDs in a backup",()=>expect(validBackup({format:"SPARK-BACKUP",schemaVersion:1,exportedAt:"2026-01-01T00:00:00.000Z",projects:[project,project]})).toBe(false));
 it("accepts a complete workspace backup v2",()=>expect(validBackup({format:"SPARK-BACKUP",schemaVersion:2,exportedAt:"2026-01-01T00:00:00.000Z",projects:[project],clients:[],opportunities:[],sites:[],scenarios:[],checklists:[],reports:[],principalCompanies:[company],mandates:[mandate]})).toBe(true));
 it("rejects a workspace backup with a broken mandate project reference",()=>expect(validBackup({format:"SPARK-BACKUP",schemaVersion:2,exportedAt:"2026-01-01T00:00:00.000Z",projects:[project],clients:[],opportunities:[],sites:[],scenarios:[],checklists:[],reports:[],principalCompanies:[company],mandates:[{...mandate,projectIds:["missing"]}]})).toBe(false));
 it("rejects a workspace backup with more than one principal company",()=>expect(validBackup({format:"SPARK-BACKUP",schemaVersion:2,exportedAt:"2026-01-01T00:00:00.000Z",projects:[project],clients:[],opportunities:[],sites:[],scenarios:[],checklists:[],reports:[],principalCompanies:[company,{...company,id:"principal-2"}],mandates:[mandate]})).toBe(false));
 it("rejects an invalid backup schema",()=>expect(validBackup({format:"SPARK-BACKUP",schemaVersion:9,exportedAt:"2026-01-01T00:00:00.000Z",projects:[]})).toBe(false));
});