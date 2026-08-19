const Sidebar = () => {
  return (
    <aside className="min-h-[calc(100vh-73px)] w-64 border-r border-zinc-800 p-5">

      <button className="mb-6 w-full rounded-xl bg-purple-600 px-4 py-3 font-semibold hover:bg-purple-700">
        + New Note
      </button>

      <div className="space-y-2">

        <button className="w-full rounded-lg bg-zinc-800 px-4 py-3 text-left">
          📝 All Notes
        </button>

        <button className="w-full rounded-lg px-4 py-3 text-left hover:bg-zinc-900">
          ⭐ Favorites
        </button>

        <button className="w-full rounded-lg px-4 py-3 text-left hover:bg-zinc-900">
          📌 Pinned
        </button>

      </div>

      <div className="mt-8">

        <h3 className="mb-3 text-sm font-semibold text-zinc-500">
          CATEGORIES
        </h3>

        <div className="space-y-2">

          <button className="w-full rounded-lg px-4 py-2 text-left hover:bg-zinc-900">
            📚 Study
          </button>

          <button className="w-full rounded-lg px-4 py-2 text-left hover:bg-zinc-900">
            💼 Work
          </button>

          <button className="w-full rounded-lg px-4 py-2 text-left hover:bg-zinc-900">
            🏠 Personal
          </button>

        </div>

      </div>

    </aside>
  );
};

export default Sidebar;