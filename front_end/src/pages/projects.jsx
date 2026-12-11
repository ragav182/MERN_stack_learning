import { useState } from "react";
import ManagementShell, { fieldClass, ManagementModal, secondaryButtonClass } from "../components/ManagementShell";
import useManagementResource from "../components/useManagementResource";

const emptyForm = { name: "", clientName: "", clientId: "", category: "" };
const categories = ["Web Development", "Mobile App", "Marketing", "Design", "Research", "Other"];

function Projects() {
  const resource = useManagementResource("/api/auth/work/projects", "projects");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [details, setDetails] = useState(null);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  function openCreate() { setEditing(null); setForm(emptyForm); setFormError(""); setIsFormOpen(true); }
  function openEdit(project) {
    setEditing(project);
    setForm({ name: project.name, clientName: project.clientName, clientId: project.clientId, category: project.category });
    setFormError("");
    setIsFormOpen(true);
  }
  function closeForm() { setIsFormOpen(false); setEditing(null); setForm(emptyForm); setFormError(""); }
  function change(event) { setForm((current) => ({ ...current, [event.target.name]: event.target.value })); setFormError(""); }

  async function submit(event) {
    event.preventDefault();
    if (Object.values(form).some((value) => !value.trim())) { setFormError("Complete all project fields."); return; }
    setSaving(true);
    const result = await resource.save(form, editing?._id);
    setSaving(false);
    if (result) closeForm();
  }

  async function deleteProject(project) {
    if (!window.confirm(`Delete “${project.name}” and all of its teams and tasks?`)) return;
    const deleted = await resource.remove(project._id);
    if (deleted && details?._id === project._id) setDetails(null);
  }

  const columns = [
    { label: "Project ID", searchText: (p) => p.projectId, render: (p) => <span className="font-mono text-xs text-zinc-400">{p.projectId}</span> },
    { label: "Project Name", searchText: (p) => p.name, render: (p) => <span className="font-medium text-zinc-100">{p.name}</span> },
    { label: "Client", searchText: (p) => p.clientName, render: (p) => p.clientName },
    { label: "Client ID", searchText: (p) => p.clientId, render: (p) => p.clientId },
    { label: "Category", searchText: (p) => p.category, render: (p) => <span className="rounded-full border border-green-400/20 bg-green-400/10 px-2.5 py-1 text-xs text-green-300">{p.category}</span> },
    { label: "Actions", searchText: () => "", render: (p) => <div className="flex flex-wrap gap-2"><button onClick={() => setDetails(p)} className="text-xs text-blue-300 hover:text-blue-200">View</button><button onClick={() => openEdit(p)} className="text-xs text-green-300 hover:text-green-200">Edit</button><button onClick={() => deleteProject(p)} className="text-xs text-red-300 hover:text-red-200">Delete</button></div> },
  ];

  return (
    <ManagementShell title="Projects" description="Create projects and manage their client and category details." items={resource.items} loading={resource.loading} error={resource.error} success={resource.success} search={search} onSearch={setSearch} onAdd={openCreate} columns={columns} rowKey={(p) => p._id} filters={[{ label: "category", value: categoryFilter, onChange: setCategoryFilter, getValue: (p) => p.category, options: [...new Set(resource.items.map((p) => p.category))].map((category) => ({ value: category, label: category })) }]}>
      {isFormOpen && <ManagementModal title={editing ? "Edit project" : "Create project"} subtitle={editing ? `Project ID: ${editing.projectId}` : "Enter the project and client information."} onClose={closeForm}>
        <form onSubmit={submit} className="space-y-4">
          <div><label className="mb-2 block text-sm text-zinc-300" htmlFor="project-id">Project ID</label><input id="project-id" value={editing?.projectId || "Generated when saved"} readOnly className={`${fieldClass} cursor-not-allowed text-zinc-500`} /></div>
          <div><label className="mb-2 block text-sm text-zinc-300" htmlFor="project-name">Project name *</label><input id="project-name" name="name" value={form.name} onChange={change} required maxLength={120} className={fieldClass} placeholder="Website redesign" /></div>
          <div className="grid gap-4 sm:grid-cols-2"><div><label className="mb-2 block text-sm text-zinc-300" htmlFor="client-name">Client name *</label><input id="client-name" name="clientName" value={form.clientName} onChange={change} required maxLength={120} className={fieldClass} /></div><div><label className="mb-2 block text-sm text-zinc-300" htmlFor="client-id">Client ID *</label><input id="client-id" name="clientId" value={form.clientId} onChange={change} required maxLength={80} className={fieldClass} /></div></div>
          <div><label className="mb-2 block text-sm text-zinc-300" htmlFor="project-category">Project category *</label><select id="project-category" name="category" value={form.category} onChange={change} required className={fieldClass}><option value="" disabled>Select a category</option>{categories.map((category) => <option key={category}>{category}</option>)}</select></div>
          {formError && <p role="alert" className="text-sm text-red-300">{formError}</p>}
          <div className="flex justify-end gap-3 pt-2"><button type="button" onClick={closeForm} className={secondaryButtonClass}>Cancel</button><button disabled={saving} className="rounded-xl bg-green-400 px-5 py-2.5 text-sm font-semibold text-black disabled:opacity-60">{saving ? "Saving..." : editing ? "Save changes" : "Create project"}</button></div>
        </form>
      </ManagementModal>}
      {details && <ManagementModal title={details.name} subtitle={details.projectId} onClose={() => setDetails(null)}><dl className="grid gap-4 sm:grid-cols-2">{[["Client", details.clientName], ["Client ID", details.clientId], ["Category", details.category], ["Created", new Date(details.createdAt).toLocaleDateString()]].map(([label, value]) => <div key={label} className="rounded-xl border border-white/10 bg-[#0b0b0b] p-4"><dt className="text-xs uppercase tracking-wide text-zinc-500">{label}</dt><dd className="mt-2 break-words text-sm text-zinc-100">{value}</dd></div>)}</dl></ManagementModal>}
    </ManagementShell>
  );
}

export default Projects;
