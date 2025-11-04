import React from 'react'
import '../styles/Project.css'

function Projects() {
  const projects = [
    {
      id: 1,
      name: "Recipe App",
      description: "A simple recipe app that has different food menu",
      techStack: ["JavaScript", "HTML", "CSS", "Tailwind"],
      module: "JavaScript module"
    }
  ]
  return (
    // I need a solid understanding on methods of array esp "foreach and map"
    <div>
      <h2>My projects</h2>

      <ul>
        {projects.map(projects => (
          <li key={projects.id}>
            <h3>{projects.name}</h3>
            <p>{projects.description}</p>
            <b><p>{projects.module}</p></b>
            <div>
              <span>Tech Stack:</span>
              <ul>
                {projects.techStack.map((tecch, index) => (
                  <li key={index}>{tecch}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Projects