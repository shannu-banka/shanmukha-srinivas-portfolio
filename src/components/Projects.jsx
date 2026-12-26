function Projects(){
        const projects=[{name:'Smart Expense Manager', status:'Planned', description:'Will track daily expenses and show summaries, highest spending and recommendations. '},
            {name:'Customer Churn Prediction Platform',status: 'Planned',description: 'Will predict which customers are likely to leave, so businesses can act to keep them.\n'},
            {name:'AI Job & Skill Gap Analyzer',status: 'Planned',description:'Will compare job descriptions with a candidate\'s skills to show what\'s missing.'}];
    return(
        <section>
            <h2>
                Projects
            </h2>
            {projects.map((project)=>
                <article className="card" key={project.name}>
                    <h3>
                        {project.name}
                    </h3>
                     <p>
                        {project.status}
                    </p>
                    <p>
                        {project.description}
                    </p>
                </article>)}
        </section>
    )
}
export default Projects