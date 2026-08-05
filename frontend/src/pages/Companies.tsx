import { useEffect, useState } from "react";
import api from "../api/api";

interface Company {
  id: string;
  name: string;
  location: string;
}

export default function Companies() {
  const [companies, setCompanies] = useState<Company[]>([]);

  useEffect(() => {
    api.get("/companies")
      .then((response) => {
        console.log("Companies API Response:", response.data);
        setCompanies(response.data.data);
      })
      .catch((error) => {
        console.error("Error fetching companies:", error);
      });
  }, []);

  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-4xl font-bold">
          Company Graph
        </h1>

        <p className="text-gray-600 mt-3 text-lg">
          Explore companies, locations and career opportunities connected through the graph database.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {companies.map((company) => (
          <div
            key={company.id}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition"
          >
            <h2 className="text-2xl font-bold text-cyan-600">
              {company.name}
            </h2>

            <p className="mt-3">
              Location:
              <span className="font-semibold">
                {" "}{company.location}
              </span>
            </p>

            <div className="mt-5">
              <h3 className="font-bold">
                Connected Information
              </h3>

              <div className="flex flex-wrap gap-2 mt-3">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                  Jobs
                </span>

                <span className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-sm">
                  Skills
                </span>

                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                  Courses
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-md p-8">

        <h2 className="text-2xl font-bold">
          Company Relationship Graph
        </h2>

        <p className="text-gray-600 mt-3">
          Neo4j connects companies with jobs, skills and learning paths.
        </p>

        <div className="mt-6 grid md:grid-cols-3 gap-5">

          <div className="border rounded-lg p-5">
            <h3 className="font-bold">
              Company Nodes
            </h3>

            <ul className="list-disc ml-5 mt-3">
              {companies.map((company) => (
                <li key={company.id}>
                  {company.name}
                </li>
              ))}
            </ul>
          </div>

          <div className="border rounded-lg p-5">
            <h3 className="font-bold">
              Connected Jobs
            </h3>

            <ul className="list-disc ml-5 mt-3">
              <li>Software Developer</li>
              <li>Cloud Engineer</li>
              <li>Full Stack Developer</li>
            </ul>
          </div>

          <div className="border rounded-lg p-5">
            <h3 className="font-bold">
              Required Skills
            </h3>

            <ul className="list-disc ml-5 mt-3">
              <li>Programming</li>
              <li>Cloud</li>
              <li>Database</li>
            </ul>
          </div>

        </div>
      </div>

    </div>
  );
}