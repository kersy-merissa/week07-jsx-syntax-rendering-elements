import { Fragment } from 'react';
import Exercise01 from './exercises/Exercise01.jsx';
import Exercise02 from './exercises/Exercise02.jsx';
import Exercise03 from './exercises/Exercise03.jsx';
import Exercise04 from './exercises/Exercise04.jsx';
import Exercise05 from './exercises/Exercise05.jsx';
import Exercise06 from './exercises/Exercise06.jsx';
import Exercise07 from './exercises/Exercise07.jsx';
import Exercise08 from './exercises/Exercise08.jsx';
import Exercise09 from './exercises/Exercise09.jsx';
import Exercise10 from './exercises/Exercise10.jsx';
import CourseRegistration from './components/CourseRegistration.jsx';

const learner = {
  name: 'Aline Uwase',
  track: 'Advanced Frontend',
  cohort: 17,
  active: true,
  skills: [
    { id: 'html', name: 'HTML' },
    { id: 'css', name: 'CSS' },
    { id: 'jsx', name: 'JSX' },
  ],
};

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 py-8 text-slate-900">
      <main className="mx-auto max-w-3xl space-y-8 px-4">
        <Fragment key="course-profile-card">
          <article className="rounded-2xl border bg-white p-6 shadow-sm">
            <img
              src="/images/profile.jpg"
              alt={`Portrait of ${learner.name}`}
              className="h-24 w-24 rounded-full object-cover"
            />
            <h1 className="mt-4 text-2xl font-bold">{learner.name}</h1>
            <p className="text-slate-600">{learner.track}</p>
            <p className="mt-1">Cohort {learner.cohort}</p>
            <p className="mt-1 font-medium">
              {learner.active ? 'Currently enrolled' : 'Inactive'}
            </p>
            <h2 className="mt-4 font-semibold">Skills</h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {learner.skills.map((skill) => (
                <li
                  key={skill.id}
                  className="rounded-lg bg-slate-100 px-3 py-1 text-sm"
                >
                  {skill.name}
                </li>
              ))}
            </ul>
          </article>
        </Fragment>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">JSX Gym Exercises (01–10)</h2>
          <Exercise01 />
          <Exercise02 />
          <Exercise03 />
          <Exercise04 />
          <Exercise05 />
          <Exercise06 />
          <Exercise07 />
          <Exercise08 />
          <Exercise09 />
          <Exercise10 />
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">HTML-to-JSX Conversion</h2>
          <CourseRegistration />
        </section>
      </main>
    </div>
  );
}
