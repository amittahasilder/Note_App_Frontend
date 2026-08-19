import NoteCard from "../components/NoteCard";

const notes = [
  {
    id: 1,
    title: "Learn React",
    content:
      "Today I learned about components, props and state in React.",
    category: "Study",
    date: "Aug 18, 2026",
  },

  {
    id: 2,
    title: "Project Ideas",
    content:
      "Build a modern note application using React and Tailwind CSS.",
    category: "Work",
    date: "Aug 17, 2026",
  },

  {
    id: 3,
    title: "Daily Tasks",
    content:
      "Complete React practice and work on the NoteFlow project.",
    category: "Personal",
    date: "Aug 16, 2026",
  },
];

const Home = () => {
  return (
    <div>

      <div className="mb-8">
        <h2 className="text-3xl font-bold">
          My Notes
        </h2>

        <p className="mt-2 text-zinc-500">
          Manage your notes in one place.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
          />
        ))}

      </div>

    </div>
  );
};

export default Home;