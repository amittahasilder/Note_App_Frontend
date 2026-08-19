const Navbar = () => {
  return (
    <nav className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">

      <h1 className="text-2xl font-bold">
        📝 NoteFlow
      </h1>

      <div className="flex items-center gap-3">

        <input
          type="text"
          placeholder="Search notes..."
          className="w-64 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm outline-none focus:border-purple-500"
        />

        <button className="rounded-xl bg-zinc-800 px-4 py-2 hover:bg-zinc-700">
          🌙
        </button>

      </div>

    </nav>
  );
};

export default Navbar;