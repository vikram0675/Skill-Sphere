export default function Dashboard() {
  return (
    <div className="space-y-8">

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-700 text-white rounded-2xl p-10 shadow-lg">
        <h1 className="text-5xl font-bold">
          CareerGraph
        </h1>

        <p className="mt-4 text-xl">
          Explore Skills, Jobs, Companies and AI-powered Career
          Recommendations using a Graph Database.
        </p>
      </div>


      {/* Overview Cards */}
      <div className="grid md:grid-cols-4 gap-6">

        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">
          <h2 className="text-lg font-bold text-gray-700">
            Skills
          </h2>
          <p className="text-3xl font-bold mt-3 text-cyan-600">
            40+
          </p>
          <p className="text-gray-500 mt-2">
            Technical skills mapped
          </p>
        </div>


        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">
          <h2 className="text-lg font-bold text-gray-700">
            Jobs
          </h2>
          <p className="text-3xl font-bold mt-3 text-cyan-600">
            4
          </p>
          <p className="text-gray-500 mt-2">
            Career opportunities
          </p>
        </div>


        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">
          <h2 className="text-lg font-bold text-gray-700">
            Companies
          </h2>
          <p className="text-3xl font-bold mt-3 text-cyan-600">
            4
          </p>
          <p className="text-gray-500 mt-2">
            Company skill requirements
          </p>
        </div>


        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">
          <h2 className="text-lg font-bold text-gray-700">
            Courses
          </h2>
          <p className="text-3xl font-bold mt-3 text-cyan-600">
            3
          </p>
          <p className="text-gray-500 mt-2">
            Learning resources
          </p>
        </div>

      </div>


      {/* Graph Overview */}
      <div className="bg-white rounded-xl shadow-md p-8">

        <h2 className="text-2xl font-bold mb-4">
          Career Graph Overview
        </h2>

        <p className="text-gray-600">
          Connect skills with jobs, companies and learning paths
          through an intelligent graph-based career recommendation
          system.
        </p>

        <div className="mt-6 grid md:grid-cols-3 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-bold">
              Skill → Job
            </h3>
            <p className="text-gray-500">
              Find jobs based on your technical skills.
            </p>
          </div>


          <div className="border rounded-lg p-4">
            <h3 className="font-bold">
              Company → Skills
            </h3>
            <p className="text-gray-500">
              Explore technologies used by companies.
            </p>
          </div>


          <div className="border rounded-lg p-4">
            <h3 className="font-bold">
              Skill → Learning Path
            </h3>
            <p className="text-gray-500">
              Build your roadmap to master new skills.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}