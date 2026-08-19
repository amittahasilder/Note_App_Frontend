const NoteCard = ({ note }) => {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 transition hover:-translate-y-1 hover:border-purple-500">

      <div className="mb-3 flex items-start justify-between">

        <h3 className="text-xl font-semibold">
          {note.title}
        </h3>

        <button>
          ⋮
        </button>

      </div>

      <p className="mb-5 line-clamp-3 text-sm leading-6 text-zinc-400">
        {note.content}
      </p>

      <div className="flex items-center justify-between">

        <span className="rounded-lg bg-purple-500/10 px-3 py-1 text-xs text-purple-400">
          {note.category}
        </span>

        <span className="text-xs text-zinc-500">
          {note.date}
        </span>

      </div>

    </div>
  );
};

export default NoteCard;