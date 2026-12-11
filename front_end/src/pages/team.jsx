import { useState } from "react";
import ManagementShell, { fieldClass, ManagementModal, secondaryButtonClass } from "../components/ManagementShell";
import useManagementResource from "../components/useManagementResource";

const blankMember = () => ({ name: "", designation: "" });
const blankForm = () => ({ name: "", project: "", members: [blankMember()] });

function Team() {
  const teams = useManagementResource("/api/auth/work/teams", "teams");
  const projects = useManagementResource("/api/auth/work/projects", "projects");
  const [search, setSearch] = useState("");
  const [projectFilter, setProjectFilter] = useState("");
  const [form, setForm] = useState(blankForm());
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [details, setDetails] = useState(null);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  function openCreate() {
    setEditing(null);
    setForm(blankForm());
    setFormError("");
    teams.setError("");
    setIsFormOpen(true);
  }
  function openEdit(team) {
    setEditing(team);
    setForm({ name: team.name, project: team.project?._id || "", members: team.members.map(({ name, designation }) => ({ name, designation })) });
    setFormError("");
    teams.setError("");
    setIsFormOpen(true);
  }
  function closeForm() { setIsFormOpen(false); setEditing(null); setForm(blankForm()); setFormError(""); }
  function change(event) { setForm((current) => ({ ...current, [event.target.name]: event.target.value })); setFormError(""); teams.setError(""); }
  function changeMember(index, field, value) {
    setForm((current) => ({ ...current, members: current.members.map((member, i) => i === index ? { ...member, [field]: value } : member) }));
    setFormError("");
    teams.setError("");
  }

  async function submit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.project || !form.members.length || form.members.some((member) => !member.name.trim() || !member.designation.trim())) {
      setFormError("Provide a team name, project, and a name and designation for every member.");
      return;
    }
    setSaving(true);
    const result = await teams.save({ ...form, name: form.name.trim(), members: form.members.map((member) => ({ name: member.name.trim(), designation: member.designation.trim() })) }, editing?._id);
    setSaving(false);
    if (result) closeForm();
  }

  async function deleteTeam(team) {
    if (!window.confirm(`Delete ${team.name} and all tasks assigned to it?`)) return;
    const deleted = await teams.remove(team._id);
    if (deleted && details?._id === team._id) setDetails(null);
  }

  const columns = [
    { label: "Team ID", searchText: (t) => t.teamId, render: (t) => <span className="font-mono text-xs text-zinc-400">{t.teamId}</span> },
    { label: "Team Name", searchText: (t) => t.name, render: (t) => <span className="font-medium text-zinc-100">{t.name}</span> },
    { label: "Project", searchText: (t) => `${t.project?.projectId || ""} ${t.project?.name || ""}`, render: (t) => <div><span className="block text-zinc-100">{t.project?.name || "Project unavailable"}</span><span className="text-xs text-zinc-500">{t.project?.projectId}</span></div> },
    { label: "Members", searchText: (t) => t.members.map((m) => `${m.name} ${m.designation}`).join(" "), render: (t) => <div className="space-y-1">{t.members.slice(0, 2).map((member, i) => <p key={`${member._id || member.name}-${i}`} className="text-xs"><span className="text-zinc-200">{member.name}</span><span className="text-zinc-500"> · {member.designation}</span></p>)}{t.members.length > 2 && <p className="text-xs text-green-300">+{t.members.length - 2} more</p>}</div> },
    { label: "Actions", searchText: () => "", render: (t) => <div className="flex flex-wrap gap-2"><button onClick={() => setDetails(t)} className="text-xs text-blue-300 hover:text-blue-200">View</button><button onClick={() => openEdit(t)} className="text-xs text-green-300 hover:text-green-200">Edit</button><button onClick={() => deleteTeam(t)} className="text-xs text-red-300 hover:text-red-200">Delete</button></div> },
  ];

  return (
    <ManagementShell title="Teams" description="Build project teams, add members, and assign designations." items={teams.items} loading={teams.loading || projects.loading} error={teams.error || projects.error} success={teams.success} search={search} onSearch={setSearch} onAdd={openCreate} columns={columns} rowKey={(t) => t._id} filters={[{ label: "project", value: projectFilter, onChange: setProjectFilter, getValue: (t) => t.project?._id || t.project, options: projects.items.map((p) => ({ value: p._id, label: p.name })) }]}>
      {isFormOpen && <ManagementModal title={editing ? "Edit team" : "Create team"} subtitle={editing ? `Team ID: ${editing.teamId}` : "Assign this team to a project and add its members."} onClose={closeForm}>
        <form onSubmit={submit} className="space-y-5">
          <div><label htmlFor="team-id" className="mb-2 block text-sm text-zinc-300">Team ID</label><input id="team-id" value={editing?.teamId || "Generated when saved"} readOnly className={`${fieldClass} cursor-not-allowed text-zinc-500`} /></div>
          <div><label htmlFor="team-name" className="mb-2 block text-sm text-zinc-300">Team name *</label><input id="team-name" name="name" value={form.name} onChange={change} required maxLength={120} className={fieldClass} placeholder="Product team" /></div>
          <div><label htmlFor="team-project" className="mb-2 block text-sm text-zinc-300">Project *</label><select id="team-project" name="project" value={form.project} onChange={change} required className={fieldClass}><option value="" disabled>Select a project</option>{projects.items.map((project) => <option key={project._id} value={project._id}>{project.projectId} · {project.name}</option>)}</select>{projects.items.length === 0 && <p className="mt-2 text-xs text-amber-300">Create a project before adding a team.</p>}</div>
          <div className="space-y-3">
            <div className="flex items-center justify-between"><h3 className="text-sm font-semibold text-zinc-200">Team members</h3><button type="button" onClick={() => setForm((current) => ({ ...current, members: [...current.members, blankMember()] }))} className="text-xs font-medium text-green-300 hover:text-green-200">+ Add member</button></div>
            {form.members.map((member, index) => <div key={index} className="rounded-xl border border-white/10 bg-[#0d0d0d] p-3"><div className="mb-3 flex items-center justify-between"><span className="text-xs text-zinc-500">Member {index + 1}</span>{form.members.length > 1 && <button type="button" onClick={() => setForm((current) => ({ ...current, members: current.members.filter((_, i) => i !== index) }))} className="text-xs text-red-300 hover:text-red-200">Remove</button>}</div><div className="grid gap-3 sm:grid-cols-2"><div><label htmlFor={`member-${index}-name`} className="mb-2 block text-xs text-zinc-400">Registered user name *</label><input id={`member-${index}-name`} aria-label={`Member ${index + 1} registered user name`} value={member.name} onChange={(event) => changeMember(index, "name", event.target.value)} required maxLength={100} placeholder="Name used during registration" className={fieldClass} /></div><div><label htmlFor={`member-${index}-designation`} className="mb-2 block text-xs text-zinc-400">Designation *</label><input id={`member-${index}-designation`} aria-label={`Member ${index + 1} designation`} value={member.designation} onChange={(event) => changeMember(index, "designation", event.target.value)} required maxLength={100} placeholder="Designation" className={fieldClass} /></div></div></div>)}
          </div>
          {(formError || teams.error) && <p role="alert" className="text-sm text-red-300">{formError || teams.error}</p>}
          <div className="flex justify-end gap-3"><button type="button" onClick={closeForm} className={secondaryButtonClass}>Cancel</button><button disabled={saving || projects.items.length === 0} className="rounded-xl bg-green-400 px-5 py-2.5 text-sm font-semibold text-black disabled:opacity-60">{saving ? "Saving..." : editing ? "Save changes" : "Create team"}</button></div>
        </form>
      </ManagementModal>}
      {details && <ManagementModal title={details.name} subtitle={`${details.teamId} · ${details.project?.projectId || ""}`} onClose={() => setDetails(null)}><h3 className="mb-3 text-sm font-semibold text-zinc-200">Members ({details.members.length})</h3><ul className="space-y-2">{details.members.map((member, index) => <li key={`${member._id || member.name}-${index}`} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0b0b0b] p-4"><span className="font-medium text-zinc-100">{member.name}</span><span className="text-sm text-zinc-400">{member.designation}</span></li>)}</ul></ManagementModal>}
    </ManagementShell>
  );
}

export default Team;
