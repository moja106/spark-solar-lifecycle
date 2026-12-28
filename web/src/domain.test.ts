import {describe,expect,it} from "vitest";
import {validBackup,validProject,type Project} from "./domain";
const project:Project={id:"p-1",title:"Solar Yazd",jurisdiction:"IR",locationNote:"Yazd",capacityMWp:5,technology:"PV",stage:"OPPORTUNITY",createdAt:"2026-01-01T00:00:00.000Z",updatedAt:"2026-01-01T00:00:00.000Z"};
describe("SPARK project contract",()=>{
 it("accepts a valid project",()=>expect(validProject(project)).toBe(true));
 it("preserves optional client and opportunity provenance",()=>expect(validProject({...project,clientId:"c-1",opportunityId:"o-1"})).toBe(true));
 it("rejects empty provenance identifiers",()=>expect(validProject({...project,clientId:""})).toBe(false));
 it("rejects non-positive capacity",()=>expect(validProject({...project,capacityMWp:0})).toBe(false));
 it("rejects unsupported lifecycle codes",()=>expect(validProject({...project,stage:"UNKNOWN"})).toBe(false));
 it("accepts a unique-ID backup",()=>expect(validBackup({format:"SPARK-BACKUP",schemaVersion:1,exportedAt:"2026-01-01T00:00:00.000Z",projects:[project]})).toBe(true));
 it("rejects duplicate IDs in a backup",()=>expect(validBackup({format:"SPARK-BACKUP",schemaVersion:1,exportedAt:"2026-01-01T00:00:00.000Z",projects:[project,project]})).toBe(false));
 it("rejects an invalid backup schema",()=>expect(validBackup({format:"SPARK-BACKUP",schemaVersion:9,exportedAt:"2026-01-01T00:00:00.000Z",projects:[]})).toBe(false));
});