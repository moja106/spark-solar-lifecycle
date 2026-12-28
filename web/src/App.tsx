import { useEffect, useMemo, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { allProjects, putProject, putProjects } from "./database";
import { checksum, stages, validBackup } from "./domain";
import type { Project, Stage } from "./domain";
import {
  allClients, allOpportunities, allSites, putClient, putOpportunity, putSite,
  transitionOpportunityStatus, convertOpportunityToProject, exportWorkspaceBackup, restoreWorkspaceBackup
} from "./consulting-database";
import {
  canTransitionOpportunityStatus
} from "./consulting";
import { validSite } from "./consulting";
import type { Client, ClientKind, Opportunity, OpportunityStatus, Site } from "./consulting";
import { MandateWorkspace } from "./MandateWorkspace";

const labels: Record<Stage, string> = {
  OPPORTUNITY: "فرصت و تعریف پروژه",
  RESOURCE_ASSESSMENT: "منبع خورشیدی و اقلیم",
  REGIONAL_SCREENING: "غربالگری منطقه‌ای",
  SITE_DUE_DILIGENCE: "ارزیابی محل",
  GRID_FEASIBILITY: "امکان‌سنجی شبکه",
  TECHNICAL_FEASIBILITY: "امکان‌سنجی فنی",
  LEGAL_PERMITS: "مجوزها و الزامات",
  FINANCIAL_FEASIBILITY: "امکان‌سنجی مالی",
  PROCUREMENT_EPC: "تدارکات و EPC",
  CONSTRUCTION: "ساخت",
  COMMISSIONING: "راه‌اندازی",
  OPERATIONS_MAINTENANCE: "بهره‌برداری و نگهداری",
  REPOWERING: "بازتوانی",
  DECOMMISSIONING: "خروج از سرویس"
};
const clientKinds: ClientKind[] = ["INVESTOR", "LANDOWNER", "INDUSTRIAL_CONSUMER", "DEVELOPER", "OTHER"];
const clientLabels: Record<ClientKind, string> = {
  INVESTOR: "سرمایه‌گذار", LANDOWNER: "مالک زمین",
  INDUSTRIAL_CONSUMER: "مصرف‌کننده صنعتی", DEVELOPER: "توسعه‌دهنده", OTHER: "سایر"
};
const opportunityKinds: Opportunity["kind"][] = ["INVESTMENT", "LAND", "SELF_SUPPLY", "DEVELOPMENT", "CONSULTING"];
const opportunityKindLabels: Record<Opportunity["kind"], string> = {
  INVESTMENT: "سرمایه‌گذاری", LAND: "زمین", SELF_SUPPLY: "تأمین برق مصرف‌کننده",
  DEVELOPMENT: "توسعه پروژه", CONSULTING: "مشاوره"
};
const opportunityStatuses: OpportunityStatus[] = ["NEW", "QUALIFIED", "PROPOSAL", "WON", "LOST", "ON_HOLD"];
const opportunityStatusLabels: Record<OpportunityStatus, string> = {
  NEW: "جدید", QUALIFIED: "ارزیابی‌شده", PROPOSAL: "پیشنهاد ارائه‌شده",
  WON: "پذیرفته‌شده", LOST: "از دست‌رفته", ON_HOLD: "متوقف موقت"
};
const blankProject = { title: "", locationNote: "", capacity: "", technology: "PV", stage: "OPPORTUNITY" as Stage };
const blankSite = { projectId: "", title: "", province: "", city: "", address: "", latitude: "", longitude: "", areaHectares: "", landStatus: "UNKNOWN" as Site["landStatus"], notes: "" };
const landStatusLabels: Record<Site["landStatus"], string> = { UNKNOWN: "نامشخص", OWNED: "مالکیت", LEASED: "اجاره", NEGOTIATING: "در حال مذاکره" };

export default function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [sites, setSites] = useState<Site[]>([]);
  const [siteForm, setSiteForm] = useState(blankSite);
  const [editingSite, setEditingSite] = useState<string | null>(null);
  const [clientName, setClientName] = useState("");
  const [clientKind, setClientKind] = useState<ClientKind>("INVESTOR");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientNotes, setClientNotes] = useState("");
  const [editingClient, setEditingClient] = useState<string | null>(null);
  const [opportunityTitle, setOpportunityTitle] = useState("");
  const [opportunityKind, setOpportunityKind] = useState<Opportunity["kind"]>("CONSULTING");
  const [opportunityCapacity, setOpportunityCapacity] = useState("");
  const [opportunityNotes, setOpportunityNotes] = useState("");
  const [selectedClient, setSelectedClient] = useState("");
  const [editingOpportunity, setEditingOpportunity] = useState<string | null>(null);
  const [form, setForm] = useState(blankProject);
  const [editing, setEditing] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState<"day" | "night">("day");
  const [status, setStatus] = useState("در حال آماده‌سازی فضای کاری محلی…");
  const [busy, setBusy] = useState(false);

  async function refresh() {
    try {
      const [ps, cs, os, ss] = await Promise.all([allProjects(), allClients(), allOpportunities(), allSites()]);
      setProjects(ps);
      setClients(cs);
      setOpportunities(os);
      setSites(ss);
      if (!selectedClient && cs[0]) setSelectedClient(cs[0].id);
      setStatus("داده‌ها از پایگاه محلی خوانده شدند.");
    } catch (error) {
      setStatus("خطا در پایگاه محلی: " + String(error));
    }
  }

  useEffect(() => { void refresh(); }, []);

  const filtered = useMemo(
    () => projects.filter(project =>
      (project.title + " " + project.locationNote + " " + project.technology + " " + labels[project.stage])
        .toLocaleLowerCase("fa").includes(query.toLocaleLowerCase("fa"))
    ),
    [projects, query]
  );

  function resetClientForm() {
    setEditingClient(null);
    setClientName("");
    setClientKind("INVESTOR");
    setClientPhone("");
    setClientEmail("");
    setClientNotes("");
  }

  async function saveClient(event: FormEvent) {
    event.preventDefault();
    if (!clientName.trim()) return;
    const old = clients.find(client => client.id === editingClient);
    const now = new Date().toISOString();
    const value: Client = {
      id: old?.id ?? crypto.randomUUID(),
      kind: clientKind,
      name: clientName.trim(),
      phone: clientPhone.trim() || undefined,
      email: clientEmail.trim() || undefined,
      notes: clientNotes.trim(),
      createdAt: old?.createdAt ?? now,
      updatedAt: now
    };
    setBusy(true);
    try {
      await putClient(value);
      resetClientForm();
      await refresh();
      setSelectedClient(value.id);
      setStatus(old ? "پرونده طرف مرتبط به‌روزرسانی شد." : "پرونده طرف مرتبط ذخیره شد.");
    } catch (error) {
      setStatus("ذخیره مشتری ناموفق: " + String(error));
    } finally {
      setBusy(false);
    }
  }

  function editClient(client: Client) {
    setEditingClient(client.id);
    setClientName(client.name);
    setClientKind(client.kind);
    setClientPhone(client.phone ?? "");
    setClientEmail(client.email ?? "");
    setClientNotes(client.notes);
  }

  function resetOpportunityForm() {
    setEditingOpportunity(null);
    setOpportunityTitle("");
    setOpportunityKind("CONSULTING");
    setOpportunityCapacity("");
    setOpportunityNotes("");
  }

  async function saveOpportunity(event: FormEvent) {
    event.preventDefault();
    if (!selectedClient || !opportunityTitle.trim()) {
      setStatus("ابتدا طرف مرتبط و عنوان فرصت را مشخص کنید.");
      return;
    }
    const old = opportunities.find(opportunity => opportunity.id === editingOpportunity);
    if (old?.convertedProjectId) {
      setStatus("فرصت تبدیل‌شده قابل ویرایش نیست؛ اطلاعات را در پرونده پروژه ادامه دهید.");
      return;
    }
    const capacity = opportunityCapacity.trim() === "" ? undefined : Number(opportunityCapacity);
    if (capacity !== undefined && (!Number.isFinite(capacity) || capacity <= 0)) {
      setStatus("ظرفیت هدف باید عددی بزرگ‌تر از صفر و بر حسب MWp باشد.");
      return;
    }
    const now = new Date().toISOString();
    const value: Opportunity = {
      id: old?.id ?? crypto.randomUUID(),
      clientId: selectedClient,
      title: opportunityTitle.trim(),
      kind: opportunityKind,
      status: old?.status ?? "NEW",
      targetCapacityMWp: capacity,
      convertedProjectId: old?.convertedProjectId,
      convertedAt: old?.convertedAt,
      statusHistory: old?.statusHistory,
      notes: opportunityNotes.trim(),
      createdAt: old?.createdAt ?? now,
      updatedAt: now
    };
    setBusy(true);
    try {
      await putOpportunity(value);
      resetOpportunityForm();
      await refresh();
      setStatus(old ? "فرصت تجاری به‌روزرسانی شد." : "فرصت تجاری به پرونده مشتری متصل و ذخیره شد.");
    } catch (error) {
      setStatus("ذخیره فرصت ناموفق: " + String(error));
    } finally {
      setBusy(false);
    }
  }

  function editOpportunity(opportunity: Opportunity) {
    if (opportunity.convertedProjectId) return;
    setEditingOpportunity(opportunity.id);
    setSelectedClient(opportunity.clientId);
    setOpportunityTitle(opportunity.title);
    setOpportunityKind(opportunity.kind);
    setOpportunityCapacity(opportunity.targetCapacityMWp?.toString() ?? "");
    setOpportunityNotes(opportunity.notes);
  }

  async function changeOpportunityStatus(opportunity: Opportunity, next: OpportunityStatus) {
    setBusy(true);
    try {
      await transitionOpportunityStatus(opportunity.id, next);
      await refresh();
      setStatus("وضعیت فرصت تجاری تغییر کرد.");
    } catch (error) {
      setStatus("تغییر وضعیت مجاز یا ممکن نبود: " + String(error));
    } finally {
      setBusy(false);
    }
  }

  async function convertOpportunity(opportunity: Opportunity) {
    const now = new Date().toISOString();
    const project: Project = {
      id: crypto.randomUUID(),
      title: opportunity.title,
      jurisdiction: "IR",
      locationNote: "",
      capacityMWp: opportunity.targetCapacityMWp ?? null,
      technology: "PV",
      stage: "OPPORTUNITY",
      clientId: opportunity.clientId,
      opportunityId: opportunity.id,
      createdAt: now,
      updatedAt: now
    };
    setBusy(true);
    try {
      await convertOpportunityToProject(opportunity.id, project, now);
      await refresh();
      setStatus("فرصت پذیرفته‌شده به‌صورت اتمیک به پروژه تبدیل و ارتباط مشتری/فرصت حفظ شد.");
    } catch (error) {
      setStatus("تبدیل فرصت به پروژه انجام نشد: " + String(error));
    } finally {
      setBusy(false);
    }
  }

  function resetSiteForm() {
    setEditingSite(null);
    setSiteForm(blankSite);
  }

  async function saveSite(event: FormEvent) {
    event.preventDefault();
    if (!projects.some(project => project.id === siteForm.projectId)) {
      setStatus("برای ثبت محل، ابتدا یک پروژه معتبر انتخاب کنید.");
      return;
    }
    const latitude = siteForm.latitude.trim() === "" ? undefined : Number(siteForm.latitude);
    const longitude = siteForm.longitude.trim() === "" ? undefined : Number(siteForm.longitude);
    const areaHectares = siteForm.areaHectares.trim() === "" ? undefined : Number(siteForm.areaHectares);
    if ((latitude === undefined) !== (longitude === undefined)) {
      setStatus("عرض و طول جغرافیایی باید با هم ثبت شوند.");
      return;
    }
    if (areaHectares !== undefined && (!Number.isFinite(areaHectares) || areaHectares <= 0)) {
      setStatus("مساحت باید عددی بزرگ‌تر از صفر و بر حسب هکتار باشد.");
      return;
    }
    const old = sites.find(site => site.id === editingSite);
    const now = new Date().toISOString();
    const site: Site = {
      id: old?.id ?? crypto.randomUUID(),
      projectId: siteForm.projectId,
      title: siteForm.title.trim(),
      province: siteForm.province.trim(),
      city: siteForm.city.trim(),
      address: siteForm.address.trim(),
      latitude,
      longitude,
      coordinateReferenceSystem: latitude === undefined ? undefined : "EPSG:4326",
      areaHectares,
      landStatus: siteForm.landStatus,
      notes: siteForm.notes.trim(),
      createdAt: old?.createdAt ?? now,
      updatedAt: now
    };
    if (!site.title || !site.province || !site.city || !validSite(site)) {
      setStatus("عنوان محل، استان، شهر و سایر فیلدهای معتبر الزامی‌اند.");
      return;
    }
    setBusy(true);
    try {
      await putSite(site);
      resetSiteForm();
      await refresh();
      setStatus(old ? "اطلاعات محل به‌روزرسانی شد." : "محل جدید به پروژه متصل و ذخیره شد.");
    } catch (error) {
      setStatus("ذخیره محل ناموفق: " + String(error));
    } finally {
      setBusy(false);
    }
  }

  function editSite(site: Site) {
    setEditingSite(site.id);
    setSiteForm({
      projectId: site.projectId,
      title: site.title,
      province: site.province,
      city: site.city,
      address: site.address,
      latitude: site.latitude?.toString() ?? "",
      longitude: site.longitude?.toString() ?? "",
      areaHectares: site.areaHectares?.toString() ?? "",
      landStatus: site.landStatus,
      notes: site.notes
    });
  }

  async function submitProject(event: FormEvent) {
    event.preventDefault();
    if (!form.title.trim()) {
      setStatus("عنوان پروژه الزامی است.");
      return;
    }
    const capacity = form.capacity.trim() === "" ? null : Number(form.capacity);
    if (capacity !== null && (!Number.isFinite(capacity) || capacity <= 0)) {
      setStatus("ظرفیت باید عددی بزرگ‌تر از صفر و بر حسب MWp باشد.");
      return;
    }
    const old = projects.find(project => project.id === editing);
    const now = new Date().toISOString();
    const project: Project = {
      id: old?.id ?? crypto.randomUUID(),
      title: form.title.trim(),
      jurisdiction: "IR",
      locationNote: form.locationNote.trim(),
      capacityMWp: capacity,
      technology: form.technology.trim(),
      stage: form.stage,
      clientId: old?.clientId,
      opportunityId: old?.opportunityId,
      createdAt: old?.createdAt ?? now,
      updatedAt: now
    };
    setBusy(true);
    try {
      await putProject(project);
      setForm(blankProject);
      setEditing(null);
      await refresh();
      setStatus("پروژه در حافظه محلی ذخیره شد.");
    } catch (error) {
      setStatus("ذخیره‌سازی ناموفق: " + String(error));
    } finally {
      setBusy(false);
    }
  }

  async function exportData() {
    setBusy(true);
    try {
      const backup = await exportWorkspaceBackup();
      const raw = JSON.stringify(backup, null, 2);
      const sum = await checksum(raw);
      const blob = new Blob([JSON.stringify({ ...backup, checksum: sum }, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "spark-workspace-backup-v2.json";
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus("پشتیبان کامل فضای کاری صادر شد؛ SHA-256: " + sum);
    } catch (error) {
      setStatus("خطا در پشتیبان‌گیری: " + String(error));
    } finally {
      setBusy(false);
    }
  }

  async function importData(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const value: unknown = JSON.parse(await file.text());
      if (!value || typeof value !== "object") throw new Error("ساختار فایل نامعتبر است");
      const record = value as Record<string, unknown>;
      const { checksum: sum, ...backup } = record;
      if (typeof sum !== "string" || !validBackup(backup)) throw new Error("نسخه پشتیبان نامعتبر است");
      if (await checksum(JSON.stringify(backup, null, 2)) !== sum) throw new Error("کنترل SHA-256 ناموفق بود؛ داده‌ای وارد نشد");
      if (backup.schemaVersion === 1) {
        await putProjects(backup.projects);
        setStatus("پشتیبان قدیمی پروژه‌ها وارد شد؛ سایر داده‌های فضای کاری در این فایل وجود ندارند.");
      } else {
        if (!window.confirm("بازیابی کامل، تمام داده‌های فعلی فضای کاری این دستگاه را با محتوای فایل جایگزین می‌کند. ادامه می‌دهید؟")) return;
        await restoreWorkspaceBackup(backup);
        window.dispatchEvent(new Event("spark-workspace-restored"));
        setStatus("بازیابی کامل فضای کاری با کنترل SHA-256 و تراکنش اتمیک انجام شد.");
      }
      await refresh();
    } catch (error) {
      setStatus("ورود ناموفق: " + String(error));
    } finally {
      setBusy(false);
      event.target.value = "";
    }
  }

  function editProject(project: Project) {
    setEditing(project.id);
    setForm({
      title: project.title,
      locationNote: project.locationNote,
      capacity: project.capacityMWp?.toString() ?? "",
      technology: project.technology,
      stage: project.stage
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main className="shell" data-theme={theme}>
      <header className="topbar">
        <div className="brand"><div className="mark">S</div><div><b>SPARK</b><small>Solar lifecycle workspace</small></div></div>
        <div className="top-actions">
          <span className="offline">● فضای کاری محلی</span>
          <button className="quiet" onClick={() => setTheme(theme === "day" ? "night" : "day")}>حالت {theme === "day" ? "شب" : "روز"}</button>
        </div>
      </header>

      <section className="intro">
        <div><p className="eyebrow">مدیریت چرخه عمر نیروگاه خورشیدی</p><h1>فضای کاری SPARK</h1><p className="lead">مدیریت مأموریت شرکت اصلی، پروژه‌ها و طرف‌های مرتبط در یک فضای کاری محلی.</p></div>
        <span className="version">نسخه آزمایشی ۰٫۱</span>
      </section>

      <MandateWorkspace />

      <section className="panel crm-panel">
        <div className="heading"><div><span className="eyebrow">STAKEHOLDERS & OPPORTUNITIES</span><h2>طرف‌های پروژه و فرصت‌ها <small>{clients.length.toLocaleString("fa-IR")} طرف · {opportunities.length.toLocaleString("fa-IR")} فرصت</small></h2></div></div>
        <div className="crm-grid">
          <form onSubmit={saveClient}>
            <h3>{editingClient ? "ویرایش طرف مرتبط" : "ثبت طرف مرتبط"}</h3>
            <label>نام سازمان یا شخص مرتبط<input required value={clientName} onChange={event => setClientName(event.target.value)} placeholder="نام طرف مرتبط"/></label>
            <label>نوع طرف<select value={clientKind} onChange={event => setClientKind(event.target.value as ClientKind)}>{clientKinds.map(kind => <option key={kind} value={kind}>{clientLabels[kind]}</option>)}</select></label>
            <label>تلفن<input value={clientPhone} onChange={event => setClientPhone(event.target.value)} placeholder="شماره تماس"/></label>
            <label>ایمیل<input type="email" value={clientEmail} onChange={event => setClientEmail(event.target.value)} placeholder="name@example.com"/></label>
            <label>یادداشت<textarea value={clientNotes} onChange={event => setClientNotes(event.target.value)} rows={2}/></label>
            <div className="actions"><button className="primary" disabled={busy}>{editingClient ? "ذخیره تغییرات مشتری" : "ثبت مشتری"}</button>{editingClient && <button type="button" className="quiet" onClick={resetClientForm}>انصراف</button>}</div>
          </form>

          <form onSubmit={saveOpportunity}>
            <h3>{editingOpportunity ? "ویرایش فرصت تجاری" : "ثبت فرصت تجاری"}</h3>
            <label>طرف مرتبط<select required value={selectedClient} onChange={event => setSelectedClient(event.target.value)}><option value="">انتخاب مشتری</option>{clients.map(client => <option key={client.id} value={client.id}>{client.name}</option>)}</select></label>
            <label>عنوان فرصت<input required value={opportunityTitle} onChange={event => setOpportunityTitle(event.target.value)} placeholder="مثلاً بررسی سرمایه‌گذاری ۲ مگاواتی"/></label>
            <label>نوع فرصت<select value={opportunityKind} onChange={event => setOpportunityKind(event.target.value as Opportunity["kind"])}>{opportunityKinds.map(kind => <option key={kind} value={kind}>{opportunityKindLabels[kind]}</option>)}</select></label>
            <label>ظرفیت هدف (MWp)<input inputMode="decimal" value={opportunityCapacity} onChange={event => setOpportunityCapacity(event.target.value)} placeholder="اختیاری"/></label>
            <label>یادداشت و شواهد اولیه<textarea value={opportunityNotes} onChange={event => setOpportunityNotes(event.target.value)} rows={2}/></label>
            <div className="actions"><button className="primary" disabled={busy || !clients.length}>{editingOpportunity ? "ذخیره تغییرات فرصت" : "ثبت فرصت تجاری"}</button>{editingOpportunity && <button type="button" className="quiet" onClick={resetOpportunityForm}>انصراف</button>}</div>
          </form>
        </div>

        <div className="crm-list">
          <h3>فهرست طرف‌های مرتبط</h3>
          {clients.length === 0 ? <p className="empty">هنوز طرف مرتبطی ثبت نشده است.</p> : clients.map(client => (
            <div className="crm-row" key={client.id}>
              <div><b>{client.name}</b><small>{clientLabels[client.kind]} · {[client.phone, client.email].filter(Boolean).join(" · ") || "راه تماس ثبت نشده"}</small></div>
              <button className="text-button" disabled={busy} onClick={() => editClient(client)}>ویرایش</button>
            </div>
          ))}
          <h3>فهرست فرصت‌ها</h3>
          {opportunities.length === 0 ? <p className="empty">هنوز فرصتی ثبت نشده است.</p> : opportunities.map(opportunity => {
            const nextStatuses = opportunityStatuses.filter(next => canTransitionOpportunityStatus(opportunity.status, next));
            return (
              <div className="crm-row" key={opportunity.id}>
                <div><b>{opportunity.title}</b><small>{clients.find(client => client.id === opportunity.clientId)?.name ?? "طرف ناموجود"} · {opportunityKindLabels[opportunity.kind]}{opportunity.targetCapacityMWp ? " · " + opportunity.targetCapacityMWp.toLocaleString("fa-IR") + " MWp" : ""}</small>
                  {opportunity.convertedProjectId && <small>پروژه مرتبط: {opportunity.convertedProjectId}</small>}
                </div>
                <div className="project-side">
                  <select aria-label="وضعیت فرصت" value={opportunity.status} disabled={busy || !!opportunity.convertedProjectId || nextStatuses.length === 0} onChange={event => void changeOpportunityStatus(opportunity, event.target.value as OpportunityStatus)}>
                    <option value={opportunity.status}>{opportunityStatusLabels[opportunity.status]}</option>
                    {nextStatuses.map(next => <option key={next} value={next}>{opportunityStatusLabels[next]}</option>)}
                  </select>
                  <button className="text-button" disabled={busy || !!opportunity.convertedProjectId} onClick={() => editOpportunity(opportunity)}>ویرایش</button>
                  {opportunity.status === "WON" && !opportunity.convertedProjectId && <button className="text-button" disabled={busy} onClick={() => void convertOpportunity(opportunity)}>تبدیل به پروژه</button>}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="panel site-panel">
        <div className="heading"><div><span className="eyebrow">PROJECT SITES</span><h2>محل‌ها و ارزیابی اولیه <small>{sites.length.toLocaleString("fa-IR")} محل</small></h2></div></div>
        <div className="crm-grid">
          <form onSubmit={saveSite}>
            <h3>{editingSite ? "ویرایش محل" : "ثبت محل جدید"}</h3>
            <label>پروژه مرتبط<select required value={siteForm.projectId} onChange={event => setSiteForm({ ...siteForm, projectId: event.target.value })}><option value="">انتخاب پروژه</option>{projects.map(project => <option key={project.id} value={project.id}>{project.title}</option>)}</select></label>
            <label>عنوان محل<input required value={siteForm.title} onChange={event => setSiteForm({ ...siteForm, title: event.target.value })} placeholder="نام یا شناسه محل"/></label>
            <div className="form-grid">
              <label>استان<input required value={siteForm.province} onChange={event => setSiteForm({ ...siteForm, province: event.target.value })}/></label>
              <label>شهر<input required value={siteForm.city} onChange={event => setSiteForm({ ...siteForm, city: event.target.value })}/></label>
              <label>عرض جغرافیایی<input inputMode="decimal" value={siteForm.latitude} onChange={event => setSiteForm({ ...siteForm, latitude: event.target.value })} placeholder="اختیاری"/></label>
              <label>طول جغرافیایی<input inputMode="decimal" value={siteForm.longitude} onChange={event => setSiteForm({ ...siteForm, longitude: event.target.value })} placeholder="اختیاری"/></label>
              <label>مساحت زمین (هکتار)<input inputMode="decimal" value={siteForm.areaHectares} onChange={event => setSiteForm({ ...siteForm, areaHectares: event.target.value })} placeholder="اختیاری"/></label>
              <label>وضعیت زمین<select value={siteForm.landStatus} onChange={event => setSiteForm({ ...siteForm, landStatus: event.target.value as Site["landStatus"] })}>{Object.entries(landStatusLabels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label>
            </div>
            <label>نشانی<input value={siteForm.address} onChange={event => setSiteForm({ ...siteForm, address: event.target.value })}/></label>
            <label>یادداشت و محدودیت‌های بررسی‌شده<textarea rows={2} value={siteForm.notes} onChange={event => setSiteForm({ ...siteForm, notes: event.target.value })}/></label>
            <p className="note">ثبت مختصات یا نزدیکی به شبکه، اثبات مالکیت زمین، ظرفیت اتصال، مجوز محیط‌زیست یا تأیید فنی نیست.</p>
            <div className="actions"><button className="primary" disabled={busy || !projects.length}>{editingSite ? "ذخیره محل" : "ثبت محل"}</button>{editingSite && <button type="button" className="quiet" onClick={resetSiteForm}>انصراف</button>}</div>
          </form>
          <div className="crm-list">
            <h3>محل‌های ثبت‌شده</h3>
            {sites.length === 0 ? <p className="empty">هنوز محلی ثبت نشده است.</p> : sites.map(site => (
              <div className="crm-row" key={site.id}>
                <div><b>{site.title}</b><small>{projects.find(project => project.id === site.projectId)?.title ?? "پروژه ناموجود"} · {site.province}، {site.city}</small><small>{landStatusLabels[site.landStatus]}{site.areaHectares ? " · " + site.areaHectares.toLocaleString("fa-IR") + " هکتار" : ""}{site.latitude !== undefined && site.longitude !== undefined ? " · " + site.latitude + ", " + site.longitude + " (EPSG:4326)" : ""}</small></div>
                <button className="text-button" disabled={busy} onClick={() => editSite(site)}>ویرایش</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="workspace">
        <section className="panel">
          <div className="heading"><div><span className="eyebrow">PROJECT RECORD</span><h2>{editing ? "ویرایش پروژه" : "پروژه جدید"}</h2></div><span className="step">01 / 01</span></div>
          <form onSubmit={submitProject}>
            <label>عنوان پروژه *<input required value={form.title} onChange={event => setForm({ ...form, title: event.target.value })} placeholder="مثلاً نیروگاه خورشیدی یزد"/></label>
            <div className="form-grid">
              <label>موقعیت / یادداشت محل<input value={form.locationNote} onChange={event => setForm({ ...form, locationNote: event.target.value })} placeholder="استان، شهر یا توضیح محل"/></label>
              <label>ظرفیت فرضی (MWp)<input inputMode="decimal" value={form.capacity} onChange={event => setForm({ ...form, capacity: event.target.value })} placeholder="مثلاً 5"/></label>
              <label>فناوری<input value={form.technology} onChange={event => setForm({ ...form, technology: event.target.value })}/></label>
              <label>مرحله چرخه عمر<select value={form.stage} onChange={event => setForm({ ...form, stage: event.target.value as Stage })}>{stages.map(stage => <option key={stage} value={stage}>{labels[stage]}</option>)}</select></label>
            </div>
            <p className="note">اطلاعات واردشده، فرضیه و داده ثبت‌شده کاربر است؛ به‌معنای تأیید فنی، حقوقی یا اتصال به شبکه نیست.</p>
            <div className="actions"><button className="primary" disabled={busy}>{editing ? "ذخیره تغییرات" : "ثبت پروژه"}</button>{editing && <button type="button" className="quiet" onClick={() => { setEditing(null); setForm(blankProject); }}>انصراف</button>}</div>
          </form>
        </section>

        <section className="panel">
          <div className="heading"><div><span className="eyebrow">PROJECT REGISTER</span><h2>فهرست پروژه‌ها <small>{projects.length.toLocaleString("fa-IR")}</small></h2></div>
            <div className="tools"><button className="quiet" disabled={busy || !projects.length} onClick={() => void exportData()}>پشتیبان پروژه‌ها</button><label className="import">ورود پشتیبان<input type="file" accept=".json,application/json" onChange={importData} disabled={busy}/></label></div>
          </div>
          <input className="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="جست‌وجوی عنوان، موقعیت یا مرحله…"/>
          <div className="project-list">
            {filtered.length === 0 ? <div className="empty"><b>{projects.length ? "نتیجه‌ای پیدا نشد" : "هنوز پروژه‌ای ثبت نشده است"}</b><span>{projects.length ? "عبارت جست‌وجو را تغییر دهید." : "برای شروع، مشخصات پروژه را در فرم ثبت کنید."}</span></div> : filtered.map(project => (
              <article className="project" key={project.id}>
                <div><h3>{project.title}</h3><p>{project.locationNote || "موقعیت ثبت نشده"} · {project.capacityMWp === null ? "ظرفیت نامشخص" : project.capacityMWp.toLocaleString("fa-IR") + " MWp"} · {project.technology}</p>
                  {project.clientId && <small>مشتری مرتبط: {clients.find(client => client.id === project.clientId)?.name ?? project.clientId}</small>}
                </div>
                <div className="project-side"><span className="stage">{labels[project.stage]}</span><button className="text-button" onClick={() => editProject(project)}>ویرایش</button></div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <footer className="status"><span>{status}</span><span>{projects.length.toLocaleString("fa-IR")} پروژه · {clients.length.toLocaleString("fa-IR")} طرف مرتبط در این دستگاه</span></footer>
      <p className="disclaimer">پشتیبان نسخه ۲ کل فضای کاری شامل پروژه‌ها، طرف‌ها، فرصت‌ها، سایت‌ها، سناریوها، چک‌لیست‌ها، گزارش‌ها، شرکت اصلی و مأموریت‌ها را پوشش می‌دهد. فایل‌های نسخه ۱ فقط پروژه‌ها را شامل می‌شوند. ارزیابی GIS، محاسبات انرژی، وضعیت جاری قوانین و مدل مالی توسعه‌یافته در این برش پیاده‌سازی نشده‌اند.</p>
    </main>
  );
}
