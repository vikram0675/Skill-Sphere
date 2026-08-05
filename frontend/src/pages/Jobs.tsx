import { useEffect, useState } from "react";
import api from "../api/api";

interface Job {
  id: string;
  title: string;
  salary: string;
}

export default function Jobs() {

  const [jobs, setJobs] = useState<Job[]>([]);


  useEffect(() => {

    api.get("/jobs")
      .then((response) => {

        console.log("Jobs API Response:", response.data);

        setJobs(response.data.data);

      })
      .catch((error) => {

        console.error("Error fetching jobs:", error);

      });

  }, []);


  return (
    <div className="space-y-8">


      <div>

        <h1 className="text-4xl font-bold">
          Job Graph
        </h1>

        <p className="text-gray-600 mt-3 text-lg">
          Discover career opportunities and understand
          the skills connected to each role.
        </p>

      </div>



      <div className="grid md:grid-cols-2 gap-6">


        {jobs.map((job) => (

          <div
            key={job.id}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition"
          >


            <h2 className="text-2xl font-bold text-cyan-600">
              {job.title}
            </h2>


            <p className="mt-3">
              Salary:
              <span className="font-semibold">
                {" "}{job.salary}
              </span>
            </p>


            <div className="mt-4">

              <h3 className="font-bold">
                Connected Skills
              </h3>


              <div className="flex flex-wrap gap-2 mt-3">

                <span className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-sm">
                  Programming
                </span>

                <span className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-sm">
                  Problem Solving
                </span>

                <span className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-sm">
                  Database
                </span>

              </div>

            </div>


          </div>

        ))}


      </div>




      <div className="bg-white rounded-xl shadow-md p-8">


        <h2 className="text-2xl font-bold">
          Job Relationship Graph
        </h2>


        <p className="text-gray-600 mt-3">
          CareerGraph connects jobs with skills,
          companies and learning paths using Neo4j.
        </p>



        <div className="mt-6 grid md:grid-cols-3 gap-5">


          <div className="border rounded-lg p-5">

            <h3 className="font-bold">
              Job Nodes
            </h3>

            <p className="mt-2 text-gray-600">
              Available roles:
            </p>

            <ul className="list-disc ml-5 mt-2">

              {jobs.map((job)=>(
                <li key={job.id}>
                  {job.title}
                </li>
              ))}

            </ul>

          </div>




          <div className="border rounded-lg p-5">

            <h3 className="font-bold">
              Skill Connections
            </h3>

            <ul className="list-disc ml-5 mt-2">

              <li>Required Skills</li>
              <li>Technology Stack</li>
              <li>Learning Path</li>

            </ul>

          </div>




          <div className="border rounded-lg p-5">

            <h3 className="font-bold">
              Career Growth
            </h3>

            <ul className="list-disc ml-5 mt-2">

              <li>Skill Improvement</li>
              <li>Better Opportunities</li>
              <li>Role Transition</li>

            </ul>

          </div>


        </div>


      </div>


    </div>
  );
}