import { useEffect, useState } from "react";
import api from "../api/api";

interface Skill {
  id: string;
  name: string;
  description: string;
  category: string;
}

export default function Skills() {
  const [skills, setSkills] = useState<Skill[]>([]);

  useEffect(() => {
    api.get("/skills")
      .then((response) => {
        console.log("Skills API Response:", response.data);
        setSkills(response.data.data);
      })
      .catch((error) => {
        console.error("Error fetching skills:", error);
      });
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">
          Skills Graph
        </h1>

        <p className="text-gray-600 mt-3 text-lg">
          Explore technical skills, their categories, and connections with jobs and companies.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition"
          >
            <h2 className="text-2xl font-bold text-cyan-600">
              {skill.name}
            </h2>

            <p className="mt-3">
              Description:
              <span className="font-semibold">
                {" "}{skill.description}
              </span>
            </p>

            <p className="mt-2">
              Category:
              <span className="font-semibold">
                {" "}{skill.category}
              </span>
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-md p-8">
        <h2 className="text-2xl font-bold">
          Skill Relationship Graph
        </h2>

        <p className="text-gray-600 mt-3">
          Skills are connected with jobs, companies, courses and career paths through the graph database.
        </p>

        <div className="mt-6 grid md:grid-cols-3 gap-5">

          <div className="border rounded-lg p-5">
            <h3 className="font-bold text-lg">
              Skill
            </h3>

            <p className="mt-2 text-gray-600">
              Connected relationships:
            </p>

            <ul className="list-disc ml-5 mt-2">
              <li>Required By Jobs</li>
              <li>Used By Companies</li>
              <li>Taught By Courses</li>
            </ul>
          </div>


          <div className="border rounded-lg p-5">
            <h3 className="font-bold text-lg">
              Career Path
            </h3>

            <p className="mt-2 text-gray-600">
              Skills help identify:
            </p>

            <ul className="list-disc ml-5 mt-2">
              <li>Suitable Jobs</li>
              <li>Learning Roadmaps</li>
              <li>Career Growth</li>
            </ul>
          </div>


          <div className="border rounded-lg p-5">
            <h3 className="font-bold text-lg">
              Graph Intelligence
            </h3>

            <p className="mt-2 text-gray-600">
              Neo4j analyzes:
            </p>

            <ul className="list-disc ml-5 mt-2">
              <li>Skill Connections</li>
              <li>Demand Trends</li>
              <li>Recommendations</li>
            </ul>
          </div>

        </div>
      </div>

    </div>
  );
}