import { useEffect, useState } from "react";
import api from "../api/api";

interface Recommendation {
  job: string;
  company: string;
  location: string;
}

export default function Recommendations() {
  const [skill, setSkill] = useState("React");
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchRecommendations = () => {
    if (!skill.trim()) return;

    setLoading(true);

    api.get(`/recommend/${skill}`)
      .then((response) => {
        console.log("Recommendation API:", response.data);
        setRecommendations(response.data.data || []);
      })
      .catch((error) => {
        console.error("Recommendation Error:", error);
        setRecommendations([]);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchRecommendations();
  }, []);

  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-4xl font-bold">
          AI Career Recommendations
        </h1>

        <p className="text-gray-600 mt-3 text-lg">
          Find suitable career opportunities based on your skills using Graph Intelligence.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">

        <h2 className="text-xl font-bold">
          Enter Your Skill
        </h2>

        <div className="flex gap-4 mt-4">

          <input
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            className="border rounded-lg px-4 py-2 flex-1"
            placeholder="Example: React"
          />

          <button
            onClick={fetchRecommendations}
            className="bg-cyan-600 text-white px-5 py-2 rounded-lg"
          >
            Recommend
          </button>

        </div>

      </div>


      {loading && (
        <p className="text-gray-600">
          Loading recommendations...
        </p>
      )}


      {!loading && recommendations.length === 0 && (
        <div className="bg-white rounded-xl shadow-md p-6">

          <p className="text-gray-600">
            No recommendations found for "{skill}".
          </p>

        </div>
      )}


      <div className="grid md:grid-cols-3 gap-6">

        {recommendations.map((item, index) => (

          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition"
          >

            <h2 className="text-2xl font-bold text-cyan-600">
              {item.job}
            </h2>

            <p className="mt-4">
              Company:
              <span className="font-semibold">
                {" "}{item.company}
              </span>
            </p>

            <p className="mt-2">
              Location:
              <span className="font-semibold">
                {" "}{item.location}
              </span>
            </p>

          </div>

        ))}

      </div>


      <div className="bg-white rounded-xl shadow-md p-8">

        <h2 className="text-2xl font-bold">
          Recommendation Graph Flow
        </h2>

        <p className="text-gray-600 mt-3">
          Neo4j analyzes relationships between skills, jobs and companies to generate career recommendations.
        </p>


        <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <div className="border rounded-lg p-5 text-center">
            User Skill
          </div>

          <span className="text-2xl">
            →
          </span>

          <div className="border rounded-lg p-5 text-center">
            Skill Relationships
          </div>

          <span className="text-2xl">
            →
          </span>

          <div className="border rounded-lg p-5 text-center">
            Career Recommendation
          </div>

        </div>

      </div>

    </div>
  );
}