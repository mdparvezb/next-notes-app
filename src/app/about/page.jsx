import React from "react";

const About = () => {
  return (
    <div className="mt-10">
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="max-w-3xl bg-white shadow-lg rounded-2xl p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            About Next Notes App
          </h1>
          <p className="text-gray-600 leading-relaxed mb-4">
            Welcome to <span className="font-semibold">Next Notes App</span>,
            your modern companion for organizing thoughts, tasks, and ideas
            seamlessly. We designed this app with simplicity and productivity in
            mind—helping you focus on what truly matters.
          </p>

          <p className="text-gray-600 leading-relaxed mb-4">
            Whether you’re a student, professional, or creative thinker, Next
            Notes App offers a clean interface and powerful features that make
            note-taking effortless. From jotting quick reminders to managing
            detailed projects, everything stays neatly organized and accessible
            whenever you need it.
          </p>

          <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">
            Our Mission
          </h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
            <li>
              <span className="font-medium">Keep it simple</span> – No clutter,
              just a smooth note-taking experience.
            </li>
            <li>
              <span className="font-medium">Stay productive</span> – Tools that
              adapt to your workflow, not the other way around.
            </li>
            <li>
              <span className="font-medium">Access anywhere</span> – Your notes
              are with you, anytime, on any device.
            </li>
          </ul>

          <p className="text-gray-600 leading-relaxed">
            At Next Notes App, we believe that the right tool can spark better
            ideas and smarter work. That’s why we’re constantly improving to
            deliver the fastest, most reliable note-taking experience possible.
          </p>

          <p className="text-gray-700 font-medium mt-6">
            Take your notes to the next level with{" "}
            <span className="text-indigo-600">Next Notes App</span> – because
            your ideas deserve the best place to grow.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
