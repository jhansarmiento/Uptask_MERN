import { Link } from 'react-router-dom'
export default function CreateProjectView() {
  return (
    <>
      <h1 className="text-5xl font-black">New Project</h1>
      <p className="text-2xl text-gray-500 font-light mt-5">
        Handle and manage your projects.
      </p>

      <nav className="my-10">
        <Link
          className="bg-purple-400 hover:bg-purple-500 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors rounded-2xl"
          to="/"
        >
          Dashboard
        </Link>
      </nav>
    </>
  );
}
