# CareerGraph 🚀

Short Description


## Features

- Career graph visualization
- Job discovery
- Skill mapping
- Company hiring insights
- Learning paths


## Project Architecture

Frontend
   |
Backend API
   |
Neo4j Graph Database


## Technology Stack

Frontend:
- React
- TypeScript
- Vite
- Tailwind CSS


Backend:
- Node.js
- Express
- TypeScript


Database:
- Neo4j


## Database Model

Nodes:

- Skill
- JobRole
- Company
- Course
- Category


Relationships:

Skill --BELONGS_TO--> Category

JobRole --REQUIRES--> Skill

Company --HIRING_FOR--> JobRole

Course --TEACHES--> Skill


## Current Dataset

Categories: 10

Skills: 41

Job Roles: 6

Companies: 4

Courses: 3


## Installation


Backend:

npm install

npm run seed

npm run dev


Frontend:

npm install

npm run dev


## API Endpoints

GET /api/jobs

GET /api/skills

GET /api/companies

GET /api/recommend/:skill


## Future Enhancements

- AI career recommendation
- Skill gap analysis
- User profiles
- Graph visualization


## Author

Ajith Pusuluri
