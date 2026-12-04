const About = () => {
  return (
    <div className="panel">
      <h2>About</h2>
      <p>
        Task Manager is the final project of the Web System Development course
        (Universidad Loyola).
      </p>
      <p>Each user can register, log in and manage their own list of tasks:</p>
      <ul>
        <li>Create tasks with a title and a description</li>
        <li>Mark tasks as completed or pending</li>
        <li>Edit and delete tasks</li>
        <li>Filter the list by status</li>
      </ul>
      <p>
        Built with React + Vite on the frontend, Node.js + Express on the backend,
        PostgreSQL as the database and JWT for authentication.
      </p>
    </div>
  );
};

export default About;