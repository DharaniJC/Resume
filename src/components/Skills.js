import React from 'react';

function Skills({ skills = [] }) {
  return (
    <section className="cv-skills">
      <h3>Skills</h3>
      <ul>
        {skills.length > 0 ? (
          skills.map((skill, index) => <li key={index}>{skill}</li>)
        ) : (
          <li>No skills added yet.</li>
        )}
      </ul>
    </section>
  );
}

export default Skills;
