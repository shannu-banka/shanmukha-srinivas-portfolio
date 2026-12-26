function Skills(){
    const skills=['Python','DSA','HTML','CSS','PHP','MySQL','GenAI'];
    return(
        <section>
            <h2>
                Skills
            </h2>
            <ul className="skills">
                {skills.map((skill)=>(
                    <li key={skill}>{skill}</li>
                ))}
            </ul>
        </section>
    )
}
export default Skills