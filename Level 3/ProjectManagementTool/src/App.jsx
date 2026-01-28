import { useState } from "react";
import "./App.css";

function App() {
  const [projects, setProjects] = useState([]);
  const [projectName, setProjectName] = useState("");
  const [taskInputs, setTaskInputs] = useState({});

  const addProject = () => {
    if (projectName.trim() === "") return;

    setProjects([
      ...projects,
      { name: projectName, tasks: [] }
    ]);
    setProjectName("");
  };

  const handleTaskChange = (index, value) => {
    setTaskInputs({
      ...taskInputs,
      [index]: value
    });
  };

  const addTask = (index) => {
    if (!taskInputs[index] || taskInputs[index].trim() === "") return;

    const updatedProjects = [...projects];
    updatedProjects[index].tasks.push(taskInputs[index]);
    setProjects(updatedProjects);

    setTaskInputs({
      ...taskInputs,
      [index]: ""
    });
  };

  return (
    <div className="app">
      <h1>Project Management Tool</h1>

      <div className="add-project">
        <input
          type="text"
          placeholder="Project Name"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
        />
        <button onClick={addProject}>Add Project</button>
      </div>

      {projects.map((project, index) => (
        <div className="project" key={index}>
          <h2>{project.name}</h2>

          <input
            type="text"
            placeholder="Task Name"
            value={taskInputs[index] || ""}
            onChange={(e) =>
              handleTaskChange(index, e.target.value)
            }
          />
          <button onClick={() => addTask(index)}>
            Add Task
          </button>

          <ul>
            {project.tasks.map((task, i) => (
              <li key={i}>{task}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default App;
