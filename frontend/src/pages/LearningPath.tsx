export default function LearningPath() {
  const paths = [
    {
      title: "Full Stack Developer",
      duration: "6 Months",
      skills: ["HTML","CSS","JavaScript","React","Node.js","MongoDB"],
      courses: ["Frontend Development","Backend API Development","Database Management"],
      projects: ["Portfolio Website","E-Commerce Application","Real-time Chat Application"]
    },
    {
      title: "Cloud Engineer",
      duration: "5 Months",
      skills: ["Linux","Networking","AWS","Docker","CI/CD"],
      courses: ["AWS Cloud Fundamentals","Cloud Architecture","DevOps Basics"],
      projects: ["Deploy Web Application","Build Cloud Infrastructure","Create CI/CD Pipeline"]
    },
    {
      title: "Machine Learning Engineer",
      duration: "8 Months",
      skills: ["Python","Statistics","Machine Learning","Deep Learning"],
      courses: ["Python for Data Science","ML Algorithms","Neural Networks"],
      projects: ["Prediction Model","Recommendation System","AI Application"]
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">Learning Path</h1>
        <p className="text-gray-600 mt-3 text-lg">
          Build a structured roadmap to achieve your career goals through skills, courses and projects.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {paths.map((path)=>
          <div key={path.title} className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">
            <h2 className="text-2xl font-bold text-cyan-600">{path.title}</h2>

            <p className="mt-3">
              Duration:
              <span className="font-bold"> {path.duration}</span>
            </p>

            <div className="mt-5">
              <h3 className="font-bold">Required Skills</h3>
              <div className="flex flex-wrap gap-2 mt-3">
                {path.skills.map(skill=>
                  <span key={skill} className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                )}
              </div>
            </div>

            <div className="mt-5">
              <h3 className="font-bold">Learning Modules</h3>
              <ul className="list-disc ml-5 mt-2">
                {path.courses.map(course=><li key={course}>{course}</li>)}
              </ul>
            </div>

            <div className="mt-5">
              <h3 className="font-bold">Projects</h3>
              <ul className="list-disc ml-5 mt-2">
                {path.projects.map(project=><li key={project}>{project}</li>)}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}