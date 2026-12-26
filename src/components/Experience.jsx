function Experience(){
        const points = [
            'Built, as part of a team, an admin system using PHP, MySQL, HTML and CSS to create, view, update and delete records for mobiles, customers and orders.',
            'Developed backend PHP files and connected them to a MySQL database, using XAMPP for local development.'];
        return(
        <section>
            <h2>
                Experience
            </h2>
            <h3>
                Backend Developer Intern, Mobile Storage
            </h3>
            <p>
                Completed 45-day team internship
            </p>
            <ul>
            {points.map((point)=>(
                <li key={point}>{point}</li>))}
            </ul>
        </section>
    )
}
export default Experience