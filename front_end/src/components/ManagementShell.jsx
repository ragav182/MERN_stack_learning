const buttonClass = "rounded-xl bg-green-400 px-5 py-3 text-sm font-semibold text-black transition hover:bg-green-300 focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2 focus:ring-offset-[#0a0a0a]";

export const fieldClass = "w-full rounded-xl border border-white/10 bg-[#0b0b0b] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-green-400 focus:ring-2 focus:ring-green-400/15";
export const secondaryButtonClass = "rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white";

export function ManagementModal({ title, subtitle, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="management-modal-title" className="my-auto max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/10 bg-[#141414] p-5 shadow-2xl shadow-black/50 sm:p-7">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-green-400">Workspace</p>
            <h2 id="management-modal-title" className="text-2xl font-semibold">{title}</h2>
            {subtitle && <p className="mt-1 text-sm text-zinc-400">{subtitle}</p>}
          </div>
          <button type="button" onClick={onClose} aria-label="Close dialog" className="rounded-lg p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}

export default function ManagementShell({ title, description, items, loading, error, success, search, onSearch, onAdd, columns, rowKey, filters = [], children }) {
  const query = search.trim();
  const filteredItems = items.filter((item) => {
    const matchesSearch = !query || columns.some((column) => column.searchText && column.searchText(item).toLowerCase().includes(query.toLowerCase()));
    return matchesSearch && filters.every((filter) => !filter.value || filter.getValue(item) === filter.value);
  });

  return (
    <main className="min-h-screen bg-[#0a0a0a] px-4 py-8 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-5 border-b border-white/10 pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-green-400">Workspace / Management</p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
            <p className="mt-2 text-sm text-zinc-400 sm:text-base">{description}</p>
          </div>
          <button type="button" onClick={onAdd} className={`${buttonClass} inline-flex w-fit items-center gap-2`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" d="M12 5v14m-7-7h14" /></svg>
            Add {title.slice(0, -1).toLowerCase()}
          </button>
        </header>

        <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#121212] shadow-2xl shadow-black/20">
          <div className="flex flex-col gap-4 border-b border-white/10 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div><h2 className="text-lg font-semibold">{title} list</h2><p className="mt-1 text-sm text-zinc-400">{loading ? "Loading..." : `${filteredItems.length} ${filteredItems.length === 1 ? title.slice(0, -1).toLowerCase() : title.toLowerCase()}${query ? " found" : ""}`}</p></div>
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
              {filters.map((filter) => <label key={filter.label} className="block sm:w-48"><span className="sr-only">Filter by {filter.label}</span><select value={filter.value} onChange={(event) => filter.onChange(event.target.value)} className={`${fieldClass} py-2.5`}><option value="">All {filter.label}</option>{filter.options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>)}
              <label className="relative block w-full sm:w-64">
                <span className="sr-only">Search {title.toLowerCase()}</span>
                <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path strokeLinecap="round" d="m16 16 4 4" /></svg>
                <input type="search" value={search} onChange={(event) => onSearch(event.target.value)} placeholder={`Search ${title.toLowerCase()}...`} className={`${fieldClass} py-2.5 pl-10`} />
              </label>
            </div>
          </div>
          {error && <p role="alert" className="mx-5 mt-4 rounded-lg border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300 sm:mx-6">{error}</p>}
          {success && <p role="status" className="mx-5 mt-4 rounded-lg border border-green-400/20 bg-green-400/10 px-4 py-3 text-sm text-green-300 sm:mx-6">{success}</p>}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] table-auto text-left">
              <thead className="bg-white/[0.03] text-xs uppercase tracking-wider text-zinc-400"><tr>{columns.map((column) => <th key={column.label} scope="col" className="px-5 py-4 font-semibold">{column.label}</th>)}</tr></thead>
              <tbody className="divide-y divide-white/[0.07]">
                {loading ? <tr><td colSpan={columns.length} className="px-6 py-16 text-center text-sm text-zinc-400">Loading {title.toLowerCase()}...</td></tr>
                  : filteredItems.length ? filteredItems.map((item) => <tr key={rowKey(item)} className="align-top transition hover:bg-white/[0.025]">{columns.map((column) => <td key={column.label} className="px-5 py-4 text-sm text-zinc-300">{column.render(item)}</td>)}</tr>)
                    : <tr><td colSpan={columns.length} className="px-6 py-16 text-center"><p className="font-medium text-zinc-200">{items.length ? "No matching records" : `No ${title.toLowerCase()} yet`}</p><p className="mt-1 text-sm text-zinc-500">{items.length ? "Try a different search." : `Use Add ${title.slice(0, -1).toLowerCase()} to get started.`}</p></td></tr>}
              </tbody>
            </table>
          </div>
        </section>
      </div>
      {children}
    </main>
  );
}
