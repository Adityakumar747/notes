import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    if (!title.trim() || !details.trim()) return;

    setTask([...task, { title, details }]);

    setTitle("");
    setDetails("");
  };

  const deleteNote = (idx) => {
    const updatedTasks = task.filter((_, index) => index !== idx);
    setTask(updatedTasks);
  };

  return (
    <div className="min-h-screen bg-zinc-900 text-white">
      {/* Header */}
      <h1 className="text-5xl font-bold text-center pt-8">
        Notes App
      </h1>

      {/* Form */}
      <form
        onSubmit={submitHandler}
        className="max-w-3xl mx-auto mt-10 bg-zinc-800 p-6 rounded-2xl shadow-lg"
      >
        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Enter note title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-zinc-700 border border-zinc-600 outline-none focus:border-blue-500"
          />

          <textarea
            placeholder="Enter note details..."
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            className="w-full h-32 px-4 py-3 rounded-lg bg-zinc-700 border border-zinc-600 outline-none focus:border-blue-500 resize-none"
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 transition-all py-3 rounded-lg font-semibold"
          >
            Add Note
          </button>
        </div>
      </form>

      {/* Notes Section */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold mb-6">Recent Notes</h2>

        {task.length === 0 ? (
          <div className="text-center text-zinc-500 text-lg py-10">
            No notes added yet 📒
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {task.map((elem, idx) => (
              <div
                key={idx}
                className="bg-zinc-800 rounded-2xl p-5 shadow-lg hover:scale-105 transition-all duration-300 flex flex-col justify-between min-h-[240px]"
              >
                <div>
                  <h3 className="text-xl font-bold break-words">
                    {elem.title}
                  </h3>

                  <p className="mt-3 text-zinc-400 break-words">
                    {elem.details}
                  </p>
                </div>

                <button
                  onClick={() => deleteNote(idx)}
                  className="mt-5 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-medium transition-all"
                >
                  Delete Note
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;