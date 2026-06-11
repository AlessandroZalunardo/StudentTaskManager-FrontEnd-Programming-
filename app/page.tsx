import Link from "next/link";
import StudyCounter from "./components/StudyCounter";

export default function Home() {
  return (
    <section className="card home-page">
      <h2>Welcome to the Student Task Manager</h2>

      <p>
        This application is for students to organize their school tasks and view
        useful study tips.
      </p>

      <p>
        Use the navigation menu above or click the button below to begin adding
        tasks.
      </p>

      <Link href="/tasks" className="button-link">
        View Task Manager
      </Link>

      <StudyCounter title="Study Session Counter" />
    </section>
  );
}