import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { allProjects } from "./database";
import { allMandates, allPrincipalCompanies, putMandate, putPrincipalCompany, transitionMandateStatus } from "./consulting-database";
import { mandateServices } from "./consulting";
import type { Mandate, MandateInstrumentType, MandateService, PrincipalCompany, IranianCompanyLegalForm, CorporateAuthorityEvidenceKind, CorporateAuthorityAction } from "./consulting";
import type { Project as SolarProject } from "./domain";

const serviceLabels:Record<MandateService,string>={
 MARKET_RESEARCH:"پژوهش بازار",SITE_SCREENING:"غربالگری سایت",TECHNICAL_FEASIBILITY:"امکان‌سنجی فنی",FINANCIAL_FEASIBILITY:"امکان‌سنجی مالی",REGULATORY_RESEARCH:"پژوهش مقرراتی",PERMIT_COORDINATION:"هماهنگی مجوزها",ENGINEERING_COORDINATION:"هماهنگی مهندسی",PROCUREMENT_SUPPORT:"پشتیبانی تأمین",EPC_COORDINATION:"هماهنگی EPC",CONSTRUCTION_MONITORING:"پایش ساخت",COMMISSIONING_SUPPORT:"پشتیبانی راه‌اندازی",ASSET_MANAGEMENT:"مدیریت دارایی",OPERATIONS_MAINTENANCE:"بهره‌برداری و نگهداری",REPOWERING:"بازتوانی",DECOMMISSIONING:"برچیدن و پایان عمر"
};
const statusLabels:Record<Mandate["status"],string>={DRAFT:"پیش‌نویس",UNDER_REVIEW:"در حال بررسی",APPROVED:"تصویب‌شده",EXECUTED:"امضاشده/منعقد",ACTIVE:"فعال",SUSPENDED:"معلق",COMPLETED:"تکمیل‌شده",TERMINATED:"خاتمه‌یافته",EXPIRED:"منقضی"};
const instrumentLabels:Record<MandateInstrumentType,string>={CONSULTING_SERVICES:"خدمات مشاوره",PROJECT_MANAGEMENT:"مدیریت پروژه",DEVELOPMENT_SERVICES:"خدمات توسعه پروژه",AGENCY_POWER_OF_ATTORNEY:"وکالت‌نامه/اختیار نمایندگی",OTHER:"سایر"};
const legalFormLabels:Record<IranianCompanyLegalForm,string>={UNCONFIRMED:"نامشخص / تأییدنشده",PUBLIC_JOINT_STOCK:"سهامی عام",PRIVATE_JOINT_STOCK:"سهامی خاص",LIMITED_LIABILITY:"با مسئولیت محدود",GENERAL_PARTNERSHIP:"تضامنی",LIMITED_PARTNERSHIP:"مختلط غیرسهامی",COOPERATIVE:"تعاونی",OTHER:"سایر"};
const evidenceKindLabels:Record<CorporateAuthorityEvidenceKind,string>={ARTICLES_OF_ASSOCIATION:"اساسنامه",ARTICLES_AMENDMENT:"اصلاحیه اساسنامه",OFFICIAL_GAZETTE_NOTICE:"آگهی روزنامه رسمی",COMPANY_REGISTRATION_EXTRACT:"شناسه/گواهی ثبت شرکت",BOARD_RESOLUTION:"صورتجلسه هیئت‌مدیره",SHAREHOLDERS_RESOLUTION:"صورتجلسه مجمع",MANAGING_DIRECTOR_APPOINTMENT:"حکم مدیرعامل",SIGNATORY_AUTHORITY_NOTICE:"آگهی صاحبان امضا",POWER_OF_ATTORNEY:"وکالت‌نامه",OTHER:"سایر"};
const actionLabels:Record<CorporateAuthorityAction,string>={APPROVE_MANDATE:"تصویب مأموریت",EXECUTE_MANDATE:"امضای/اجرای مأموریت",SIGN_CONTRACT:"امضای قرارداد",COMMIT_EXPENDITURE:"تعهد هزینه",REPRESENT_BEFORE_AUTHORITY:"نمایندگی نزد مراجع",RECEIVE_FUNDS:"دریافت وجه",APPOINT_SUBAGENT:"تعیین نماینده فرعی"};
const reserved=["تصمیم نهایی سرمایه‌گذاری و Go/No-Go","خرید، اجاره یا تعهد حقوقی زمین","امضای قرارداد اتصال شبکه یا PPA","تأمین مالی، بدهی و تضمین‌ها","تعهد CAPEX و تغییر بودجه","انتخاب و امضای قرارداد EPC","پذیرش نهایی راه‌اندازی و تحویل","تصویب بازتوانی یا برچیدن"];

export function MandateWorkspace(){
 const [company,setCompany]=useState<PrincipalCompany|null>(null);
 const [projects,setProjects]=useState<SolarProject[]>([]);
 const [mandates,setMandates]=useState<Mandate[]>([]);
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState("برای آغاز، شرکت اصلی و سپس مأموریت تفویض‌شده را ثبت کنید.");
 const [companyForm,setCompanyForm]=useState({legalName:"",legalForm:"UNCONFIRMED" as IranianCompanyLegalForm,registrationNumber:"",nationalId:"",address:"",primaryContactName:"",primaryContactRole:"",phone:"",email:"",signatoryName:"",signatoryPosition:"",signatoryScope:"",requiredCoSignatories:"",signatoryActions:[] as CorporateAuthorityAction[],signatoryMode:"SOLE" as "SOLE"|"JOINT"|"OTHER",signatoryEvidenceKind:"OFFICIAL_GAZETTE_NOTICE" as CorporateAuthorityEvidenceKind,signatoryEvidenceReference:"",signatoryValidFrom:new Date().toISOString().slice(0,10),signatoryValidTo:"",notes:""});
 const [title,setTitle]=useState("");
 const [instrumentType,setInstrumentType]=useState<MandateInstrumentType>("CONSULTING_SERVICES");
 const [instrumentReference,setInstrumentReference]=useState("");
 const [objective,setObjective]=useState("");
 const [effectiveFrom,setEffectiveFrom]=useState(new Date().toISOString().slice(0,10));
 const [effectiveTo,setEffectiveTo]=useState("");
 const [selectedProjects,setSelectedProjects]=useState<string[]>([]);
 const [selectedServices,setSelectedServices]=useState<MandateService[]>(["MARKET_RESEARCH","SITE_SCREENING","TECHNICAL_FEASIBILITY","FINANCIAL_FEASIBILITY"]);
 const [scopeDescription,setScopeDescription]=useState("");
 const [deliverables,setDeliverables]=useState("");
 const [acceptanceCriteria,setAcceptanceCriteria]=useState("");
 const [excludedServices,setExcludedServices]=useState("");

 async function refresh(){
  const [companies,ms,ps]=await Promise.all([allPrincipalCompanies(),allMandates(),allProjects()]);
  const primary=companies[0]??null;
  setCompany(primary);
  setMandates(ms.sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt)));
  setProjects(ps);
  if(primary){const signer=primary.authorizedSignatories?.[0];const evidence=primary.corporateAuthorityEvidence?.find(e=>signer?.evidenceIds.includes(e.id));setCompanyForm({legalName:primary.legalName,legalForm:primary.legalForm??"UNCONFIRMED",registrationNumber:primary.registrationNumber??"",nationalId:primary.nationalId??"",address:primary.address,primaryContactName:primary.primaryContactName??"",primaryContactRole:primary.primaryContactRole??"",phone:primary.phone??"",email:primary.email??"",signatoryName:signer?.name??"",signatoryPosition:signer?.position??"",signatoryScope:signer?.authorityScope??"",requiredCoSignatories:signer?.requiredCoSignatories?.join("\n")??"",signatoryActions:signer?.authorizedActions??[],signatoryMode:signer?.signatureMode??"SOLE",signatoryEvidenceKind:evidence?.kind??"OFFICIAL_GAZETTE_NOTICE",signatoryEvidenceReference:evidence?.reference??"",signatoryValidFrom:signer?.validFrom?.slice(0,10)??new Date().toISOString().slice(0,10),signatoryValidTo:signer?.validTo?.slice(0,10)??"",notes:primary.notes});}
 }
 useEffect(()=>{const onRestored=()=>{void refresh().catch(e=>setMessage("بارگذاری مأموریت ناموفق بود: "+String(e)));};void onRestored();window.addEventListener("spark-workspace-restored",onRestored);return()=>window.removeEventListener("spark-workspace-restored",onRestored);},[]);

 async function saveCompany(e:FormEvent){
  e.preventDefault();if(!companyForm.legalName.trim())return;
  const now=new Date().toISOString();
  const evidence=[...(company?.corporateAuthorityEvidence??[])];
  let evidenceId:string|undefined;
  if(companyForm.signatoryEvidenceReference.trim()){const existing=evidence.find(x=>x.reference===companyForm.signatoryEvidenceReference.trim());if(existing)evidenceId=existing.id;else{evidenceId=crypto.randomUUID();evidence.push({id:evidenceId,kind:companyForm.signatoryEvidenceKind,reference:companyForm.signatoryEvidenceReference.trim(),issuer:"UNCONFIRMED",verificationStatus:"UNVERIFIED",notes:"User-entered evidence reference; not verified against the authoritative source."});}}
  let signatories=[...(company?.authorizedSignatories??[])];
  if(companyForm.signatoryName.trim()){const existing=signatories[0];const signer={id:existing&&existing.verificationStatus!=="VERIFIED"?existing.id:crypto.randomUUID(),name:companyForm.signatoryName.trim(),position:companyForm.signatoryPosition.trim()||"UNCONFIRMED",signatureMode:companyForm.signatoryMode,requiredCoSignatories:companyForm.requiredCoSignatories.split("\n").map(x=>x.trim()).filter(Boolean),authorizedActions:companyForm.signatoryActions,authorityScope:companyForm.signatoryScope.trim()||"UNCONFIRMED",validFrom:new Date(companyForm.signatoryValidFrom+"T00:00:00.000Z").toISOString(),validTo:companyForm.signatoryValidTo?new Date(companyForm.signatoryValidTo+"T23:59:59.999Z").toISOString():undefined,evidenceIds:evidenceId?[evidenceId]:[],verificationStatus:"UNVERIFIED" as const,notes:"User-entered candidate; not verified."};signatories=[signer,...signatories.filter(x=>!existing||existing.verificationStatus==="VERIFIED"||x.id!==existing.id)];}
  const value:PrincipalCompany={id:company?.id??crypto.randomUUID(),legalName:companyForm.legalName.trim(),jurisdiction:"IR",legalForm:companyForm.legalForm,registrationNumber:companyForm.registrationNumber.trim()||undefined,nationalId:companyForm.nationalId.trim()||undefined,address:companyForm.address.trim(),primaryContactName:companyForm.primaryContactName.trim()||undefined,primaryContactRole:companyForm.primaryContactRole.trim()||undefined,phone:companyForm.phone.trim()||undefined,email:companyForm.email.trim()||undefined,corporateAuthorityEvidence:evidence,authorizedSignatories:signatories,notes:companyForm.notes.trim(),createdAt:company?.createdAt??now,updatedAt:now};
  setBusy(true);try{await putPrincipalCompany(value);await refresh();setMessage("پرونده شرکت اصلی در پایگاه محلی ذخیره شد.");}catch(err){setMessage("ذخیره شرکت اصلی ناموفق بود: "+String(err));}finally{setBusy(false);}
 }
 function toggleProject(id:string){setSelectedProjects(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);}
 function toggleService(id:MandateService){setSelectedServices(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);}
 async function saveMandate(e:FormEvent){
  e.preventDefault();
  if(!company){setMessage("ابتدا شرکت اصلی را ثبت کنید.");return;}
  if(!selectedProjects.length||!selectedServices.length||!scopeDescription.trim()||!deliverables.trim()||!acceptanceCriteria.trim()){setMessage("پروژه‌ها، خدمات، شرح دامنه، خروجی‌ها و معیار پذیرش را کامل کنید.");return;}
  const now=new Date().toISOString(),id=crypto.randomUUID();
  const value:Mandate={id,principalCompanyId:company.id,title:title.trim(),instrumentType,instrumentReference:instrumentReference.trim()||undefined,objective:objective.trim(),status:"DRAFT",effectiveFrom:new Date(effectiveFrom+"T00:00:00.000Z").toISOString(),effectiveTo:effectiveTo?new Date(effectiveTo+"T23:59:59.999Z").toISOString():undefined,revision:1,projectIds:selectedProjects,scopeItems:selectedServices.map(service=>({service,included:true,description:scopeDescription.trim(),deliverable:deliverables.trim(),acceptanceCriteria:acceptanceCriteria.trim()})),excludedServices:excludedServices.split("\n").map(x=>x.trim()).filter(Boolean),reservedDecisions:reserved,authorityGrants:[],statusHistory:[],createdAt:now,updatedAt:now};
  setBusy(true);try{await putMandate(value);await refresh();setTitle("");setObjective("");setInstrumentReference("");setScopeDescription("");setDeliverables("");setAcceptanceCriteria("");setExcludedServices("");setMessage("پیش‌نویس مأموریت ثبت شد؛ هنوز تصویب یا منعقد نشده است.");}catch(err){setMessage("ثبت مأموریت ناموفق بود: "+String(err));}finally{setBusy(false);}
 }
 async function submitForReview(m:Mandate){setBusy(true);try{await transitionMandateStatus(m.id,"UNDER_REVIEW");await refresh();setMessage("پیش‌نویس برای بررسی ارسال شد؛ این وضعیت به معنی تصویب یا اعطای اختیار نیست.");}catch(err){setMessage("تغییر وضعیت ناموفق بود: "+String(err));}finally{setBusy(false);}}
 return <section className="panel mandate-panel">
  <div className="heading"><div><span className="eyebrow">PRINCIPAL COMPANY & MANDATE</span><h2>شرکت اصلی و مأموریت تفویض‌شده</h2></div><span className="step">{mandates.length.toLocaleString("fa-IR")} مأموریت</span></div>
  <div className="mandate-grid">
   <form onSubmit={saveCompany}>
    <h3>پرونده شرکت اصلی</h3>
    <label>نام حقوقی شرکت *<input required value={companyForm.legalName} onChange={e=>setCompanyForm({...companyForm,legalName:e.target.value})}/></label>
    <div className="form-grid">
     <label>نوع شخصیت حقوقی<select value={companyForm.legalForm} onChange={e=>setCompanyForm({...companyForm,legalForm:e.target.value as IranianCompanyLegalForm})}>{Object.entries(legalFormLabels).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label><label>شماره ثبت<input value={companyForm.registrationNumber} onChange={e=>setCompanyForm({...companyForm,registrationNumber:e.target.value})}/></label>
     <label>شناسه ملی<input value={companyForm.nationalId} onChange={e=>setCompanyForm({...companyForm,nationalId:e.target.value})}/></label>
    </div>
    <label>نشانی ثبت‌شده<input value={companyForm.address} onChange={e=>setCompanyForm({...companyForm,address:e.target.value})}/></label>
    <div className="form-grid">
     <label>رابط اجرایی شرکت (نه لزوماً صاحب امضا)<input value={companyForm.primaryContactName} onChange={e=>setCompanyForm({...companyForm,primaryContactName:e.target.value})}/></label>
     <label>سمت<input value={companyForm.primaryContactRole} onChange={e=>setCompanyForm({...companyForm,primaryContactRole:e.target.value})}/></label>
     <label>تلفن<input value={companyForm.phone} onChange={e=>setCompanyForm({...companyForm,phone:e.target.value})}/></label>
     <label>ایمیل<input type="email" value={companyForm.email} onChange={e=>setCompanyForm({...companyForm,email:e.target.value})}/></label>
    </div>
    <div className="authority-subpanel"><h4>صاحب امضا / نماینده قانونی — اطلاعات اولیه</h4>
    <div className="form-grid"><label>نام شخص<input value={companyForm.signatoryName} onChange={e=>setCompanyForm({...companyForm,signatoryName:e.target.value})}/></label><label>سمت سازمانی<input value={companyForm.signatoryPosition} onChange={e=>setCompanyForm({...companyForm,signatoryPosition:e.target.value})}/></label>
    <label>نوع امضا<select value={companyForm.signatoryMode} onChange={e=>setCompanyForm({...companyForm,signatoryMode:e.target.value as "SOLE"|"JOINT"|"OTHER"})}><option value="SOLE">منفرد</option><option value="JOINT">مشترک</option><option value="OTHER">سایر / نامشخص</option></select></label><label>محدوده اختیار اظهارشده<input value={companyForm.signatoryScope} onChange={e=>setCompanyForm({...companyForm,signatoryScope:e.target.value})}/></label><label>اشخاص لازم برای امضای مشترک<textarea rows={2} value={companyForm.requiredCoSignatories} onChange={e=>setCompanyForm({...companyForm,requiredCoSignatories:e.target.value})} placeholder="هر نام در یک سطر"/></label>
    <div><b className="field-title">اقدام‌های مجاز اظهارشده</b><div className="check-list">{Object.entries(actionLabels).map(([k,v])=><label className="check-row" key={k}><input type="checkbox" checked={companyForm.signatoryActions.includes(k as CorporateAuthorityAction)} onChange={e=>setCompanyForm({...companyForm,signatoryActions:e.target.checked?[...companyForm.signatoryActions,k as CorporateAuthorityAction]:companyForm.signatoryActions.filter(x=>x!==k)})}/><span>{v}</span></label>)}</div></div><label>نوع مدرک اختیار<select value={companyForm.signatoryEvidenceKind} onChange={e=>setCompanyForm({...companyForm,signatoryEvidenceKind:e.target.value as CorporateAuthorityEvidenceKind})}>{Object.entries(evidenceKindLabels).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label><label>شماره/شناسه مدرک<input value={companyForm.signatoryEvidenceReference} onChange={e=>setCompanyForm({...companyForm,signatoryEvidenceReference:e.target.value})}/></label>
    <label>شروع اعتبار اظهارشده<input type="date" value={companyForm.signatoryValidFrom} onChange={e=>setCompanyForm({...companyForm,signatoryValidFrom:e.target.value})}/></label><label>پایان اعتبار اظهارشده<input type="date" value={companyForm.signatoryValidTo} onChange={e=>setCompanyForm({...companyForm,signatoryValidTo:e.target.value})}/></label></div>
    <p className="note">این اطلاعات و ارجاع مدرک با وضعیت UNVERIFIED ذخیره می‌شوند. تا بررسی متن اساسنامه، آگهی‌های رسمی، صورتجلسات و شرایط امضای مشترک، صاحب امضا محسوب نمی‌شوند.</p></div>
    <label>یادداشت و مستندات بررسی‌شده<textarea rows={2} value={companyForm.notes} onChange={e=>setCompanyForm({...companyForm,notes:e.target.value})}/></label>
    <div className="note">اطلاعات صاحب امضا و ارجاع مدارک در این نسخه فقط ثبت می‌شود و به‌صورت خودکار راستی‌آزمایی نمی‌شود. رابط اجرایی شرکت، به‌خودی‌خود نماینده قانونی یا صاحب امضا محسوب نمی‌شود.</div><div className="actions"><button className="primary" disabled={busy}>{company?"به‌روزرسانی شرکت اصلی":"ثبت شرکت اصلی"}</button></div>
    {company&&<p className="note">شرکت اصلی فعال: {company.legalName}. اشخاص و سازمان‌های دیگر در نقش طرف پروژه ثبت می‌شوند، نه مشتریان مستقل.</p>}
   </form>
   <form onSubmit={saveMandate}>
    <h3>تعریف مأموریت جدید</h3>
    <label>عنوان مأموریت *<input required value={title} onChange={e=>setTitle(e.target.value)} placeholder="مثلاً توسعه و مدیریت سبد نیروگاه‌های خورشیدی"/></label>
    <label>نوع سند مبنا<select value={instrumentType} onChange={e=>setInstrumentType(e.target.value as MandateInstrumentType)}>{Object.entries(instrumentLabels).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
    <label>شماره/شناسه سند مبنا<input value={instrumentReference} onChange={e=>setInstrumentReference(e.target.value)} placeholder="در صورت وجود"/></label>
    <label>هدف مأموریت<textarea required rows={2} value={objective} onChange={e=>setObjective(e.target.value)}/></label>
    <div className="form-grid">
     <label>شروع اعتبار *<input required type="date" value={effectiveFrom} onChange={e=>setEffectiveFrom(e.target.value)}/></label>
     <label>پایان اعتبار<input type="date" value={effectiveTo} onChange={e=>setEffectiveTo(e.target.value)}/></label>
    </div>
    <div><b className="field-title">پروژه‌های تحت پوشش *</b>{projects.length===0?<p className="note">ابتدا یک پروژه ثبت کنید.</p>:<div className="check-list">{projects.map(p=><label className="check-row" key={p.id}><input type="checkbox" checked={selectedProjects.includes(p.id)} onChange={()=>toggleProject(p.id)}/><span>{p.title}</span></label>)}</div>}</div>
    <div><b className="field-title">خدمات مشمول مأموریت *</b><div className="check-list">{mandateServices.map(s=><label className="check-row" key={s}><input type="checkbox" checked={selectedServices.includes(s)} onChange={()=>toggleService(s)}/><span>{serviceLabels[s]}</span></label>)}</div></div>
    <label>شرح دامنه خدمات *<textarea required rows={3} value={scopeDescription} onChange={e=>setScopeDescription(e.target.value)}/></label>
    <label>خروجی‌ها و تحویل‌دادنی‌ها *<textarea required rows={2} value={deliverables} onChange={e=>setDeliverables(e.target.value)}/></label>
    <label>معیارهای پذیرش *<textarea required rows={2} value={acceptanceCriteria} onChange={e=>setAcceptanceCriteria(e.target.value)}/></label>
    <label>خدمات خارج از دامنه<textarea rows={2} value={excludedServices} onChange={e=>setExcludedServices(e.target.value)} placeholder="هر مورد در یک سطر"/></label>
    <div className="note">تصمیم‌های محفوظ شرکت اصلی شامل سرمایه‌گذاری، زمین، PPA، تأمین مالی، CAPEX، انتخاب EPC و پذیرش نهایی است؛ مگر آنکه اختیار جداگانه و مستند اعطا شود.</div>
    <button className="primary" disabled={busy||!company||!projects.length}>ثبت پیش‌نویس مأموریت</button>
   </form>
  </div>
  <div className="mandate-list"><h3>مأموریت‌های ثبت‌شده</h3>{mandates.length===0?<p className="empty">هنوز مأموریتی ثبت نشده است.</p>:mandates.map(m=><div className="crm-row" key={m.id}><div><b>{m.title}</b><small>{instrumentLabels[m.instrumentType]} · {m.projectIds.length.toLocaleString("fa-IR")} پروژه · نسخه {m.revision}</small><small>{statusLabels[m.status]} · {m.effectiveFrom.slice(0,10)}</small><small>{m.authorityGrants.length?"اختیارات صریح ثبت‌شده: "+m.authorityGrants.length:"هیچ اختیار بیرونی ثبت نشده است"}</small></div>{m.status==="DRAFT"&&<button className="text-button" disabled={busy} onClick={()=>void submitForReview(m)}>ارسال برای بررسی داخلی</button>}</div>)}</div>
  <p className="note mandate-warning">ثبت مأموریت به معنی تصویب یا انعقاد قرارداد نیست. هیچ اختیار امضا، تعهد مالی، دریافت وجه، نمایندگی نزد مراجع یا تعیین پیمانکار فرعی به‌صورت پیش‌فرض اعطا نمی‌شود.</p>
  <p className="mandate-status">{message}</p>
 </section>;
}
