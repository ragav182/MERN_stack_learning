import { useMemo, useState } from "react";
import ManagementShell, { fieldClass, ManagementModal, secondaryButtonClass } from "../components/ManagementShell";
import useManagementResource from "../components/useManagementResource";

const emptyForm = { category: "", name: "", description: "", project: "", team: "" };
const categories = ["Design", "Development", "Marketing", "Research", "Operations", "Other"];

function Task() {
  const tasks = useManagementResource("/api/auth/work/tasks", "tasks");
  const projects = useManagementResource("/api/auth/work/projects", "projects");
  const teams = useManagementResource("/api/auth/work/teams", "teams");
  const [search, setSearch] = useState("");
  const [projectFilter, setProjectFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [details, setDetails] = useState(null);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const filteredTeams = useMemo(() => teams.items.filter((team) => {
    const projectId = typeof team.project === "object" ? team.project?._id : team.project;
    return projectId === form.project;
  }), [teams.items, form.project]);

  function openCreate() { setEditing(null); setForm(emptyForm); setFormError(""); setIsFormOpen(true); }
  function openEdit(task) {
    setEditing(task);
    setForm({ category: task.category, name: task.name, description: task.description, project: task.project?._id || "", team: task.team?._id || "" });
    setFormError("");
    setIsFormOpen(true);
  }
  function closeForm() { setIsFormOpen(false); setEditing(null); setForm(emptyForm); setFormError(""); }
  function change(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value, ...(name === "project" ? { team: "" } : {}) }));
    setFormError("");
  }

  async function submit(event) {
    event.preventDefault();
    if (![form.category, form.name, form.description, form.project, form.team].every((value) => value.trim())) {
      setFormError("Complete all fields and choose a team that belongs to the selected project.");
      return;
    }
    setSaving(true);
    const saved = await tasks.save({ ...form, category: form.category.trim(), name: form.name.trim(), description: form.description.trim() }, editing?._id);
    setSaving(false);
    if (saved) closeForm();
  }

  async function deleteTask(task) {
    if (!window.confirm(`Delete task ${task.taskId}?`)) return;
    const deleted = await tasks.remove(task._id);
    if (deleted && details?._id === task._id) setDetails(null);
  }

  const columns = [
    { label: "Task ID", searchText: (t) => t.taskId, render: (t) => <span className="font-mono text-xs text-zinc-400">{t.taskId}</span> },
    { label: "Category", searchText: (t) => t.category, render: (t) => <span className="rounded-full border border-green-400/20 bg-green-400/10 px-2.5 py-1 text-xs text-green-300">{t.category}</span> },
    { label: "Task Name", searchText: (t) => t.name, render: (t) => <span className="font-medium text-zinc-100">{t.name}</span> },
    { label: "Project", searchText: (t) => `${t.project?.projectId || ""} ${t.project?.name || ""}`, render: (t) => <div><span className="block text-zinc-100">{t.project?.name || "Unavailable"}</span><span className="text-xs text-zinc-500">{t.project?.projectId}</span></div> },
    { label: "Team", searchText: (t) => `${t.team?.teamId || ""} ${t.team?.name || ""}`, render: (t) => <div><span className="block text-zinc-100">{t.team?.name || "Unavailable"}</span><span className="text-xs text-zinc-500">{t.team?.teamId}</span></div> },
    { label: "Description", searchText: (t) => t.description, render: (t) => <p className="max-w-xs whitespace-pre-wrap break-words text-zinc-400">{t.description}</p> },
    { label: "Actions", searchText: () => "", render: (t) => <div className="flex flex-wrap gap-2"><button onClick={() => setDetails(t)} className="text-xs text-blue-300 hover:text-blue-200">View</button><button onClick={() => openEdit(t)} className="text-xs text-green-300 hover:text-green-200">Edit</button><button onClick={() => deleteTask(t)} className="text-xs text-red-300 hover:text-red-200">Delete</button></div> },
  ];

  return (
    <ManagementShell title="Tasks" description="Create and assign work to the right project team." items={tasks.items} loading={tasks.loading || projects.loading || teams.loading} error={tasks.error || projects.error || teams.error} success={tasks.success} search={search} onSearch={setSearch} onAdd={openCreate} columns={columns} rowKey={(t) => t._id} filters={[{ label: "project", value: projectFilter, onChange: setProjectFilter, getValue: (t) => t.project?._id || t.project, options: projects.items.map((p) => ({ value: p._id, label: p.name })) }, { label: "category", value: categoryFilter, onChange: setCategoryFilter, getValue: (t) => t.category, options: [...new Set(tasks.items.map((t) => t.category))].map((category) => ({ value: category, label: category })) }]}>
      {isFormOpen && <ManagementModal title={editing ? "Edit task" : "Create task"} subtitle={editing ? `Task ID: ${editing.taskId}` : "Select a project first, then choose one of its teams."} onClose={closeForm}>
        <form onSubmit={submit} className="space-y-4">
          <div><label htmlFor="task-id" className="mb-2 block text-sm text-zinc-300">Task ID</label><input id="task-id" value={editing?.taskId || "Generated when saved"} readOnly className={`${fieldClass} cursor-not-allowed text-zinc-500`} /></div>
          <div><label htmlFor="task-category" className="mb-2 block text-sm text-zinc-300">Task category *</label><select id="task-category" name="category" value={form.category} onChange={change} required className={fieldClass}><option value="" disabled>Select a category</option>{categories.map((category) => <option key={category}>{category}</option>)}</select></div>
          <div><label htmlFor="task-name" className="mb-2 block text-sm text-zinc-300">Task name *</label><input id="task-name" name="name" value={form.name} onChange={change} required maxLength={120} className={fieldClass} placeholder="Prepare project proposal" /></div>
          <div><label htmlFor="task-description" className="mb-2 block text-sm text-zinc-300">Task description *</label><textarea id="task-description" name="description" value={form.description} onChange={change} required rows={4} maxLength={1000} className={`${fieldClass} resize-y leading-6`} placeholder="Describe the work and expected outcome." /><p className="mt-1 text-right text-xs text-zinc-500">{form.description.length}/1000</p></div>
          <div><label htmlFor="task-project" className="mb-2 block text-sm text-zinc-300">Project *</label><select id="task-project" name="project" value={form.project} onChange={change} required className={fieldClass}><option value="" disabled>Select a project</option>{projects.items.map((project) => <option key={project._id} value={project._id}>{project.projectId} · {project.name}</option>)}</select></div>
          <div><label htmlFor="task-team" className="mb-2 block text-sm text-zinc-300">Team *</label><select id="task-team" name="team" value={form.team} onChange={change} required disabled={!form.project} className={`${fieldClass} disabled:cursor-not-allowed disabled:opacity-50`}><option value="" disabled>{form.project ? "Select a team for this project" : "Select a project first"}</option>{filteredTeams.map((team) => <option key={team._id} value={team._id}>{team.teamId} · {team.name}</option>)}</select>{form.project && filteredTeams.length === 0 && <p className="mt-1 text-xs text-amber-300">No teams are assigned to this project yet.</p>}</div>
          {formError && <p role="alert" className="text-sm text-red-300">{formError}</p>}
          <div className="flex justify-end gap-3 pt-1"><button type="button" onClick={closeForm} className={secondaryButtonClass}>Cancel</button><button disabled={saving || !projects.items.length || !filteredTeams.length} className="rounded-xl bg-green-400 px-5 py-2.5 text-sm font-semibold text-black disabled:opacity-60">{saving ? "Saving..." : editing ? "Save changes" : "Create task"}</button></div>
        </form>
      </ManagementModal>}
      {details && <ManagementModal title={details.name} subtitle={details.taskId} onClose={() => setDetails(null)}><dl className="grid gap-3 sm:grid-cols-2">{[["Category", details.category], ["Project", `${details.project?.projectId || ""} · ${details.project?.name || "Unavailable"}`], ["Team", `${details.team?.teamId || ""} · ${details.team?.name || "Unavailable"}`]].map(([label, value]) => <div key={label} className="rounded-xl border border-white/10 bg-[#0b0b0b] p-4"><dt className="text-xs uppercase tracking-wide text-zinc-500">{label}</dt><dd className="mt-2 text-sm text-zinc-100">{value}</dd></div>)}</dl><div className="mt-3 rounded-xl border border-white/10 bg-[#0b0b0b] p-4"><p className="text-xs uppercase tracking-wide text-zinc-500">Description</p><p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-zinc-200">{details.description}</p></div></ManagementModal>}
    </ManagementShell>
  );
}

export default Task;
