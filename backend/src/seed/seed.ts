import driver from "../db/driver";
import { env } from "../config/env";

import { categories } from "./categories";
import { skills } from "./skills";
import { jobs } from "./jobs";
import { companies } from "./companies";
import { courses } from "./courses";

import {
  jobRequirements,
  companyHiring,
  courseSkills,
  prerequisites,
} from "./relationships";

async function seed() {
  const session = driver.session();

  try {
    console.log(`
====================================
DATABASE CONNECTION
====================================
`);

    console.log("DATABASE URI:", env.uri);
    console.log("DATABASE USER:", env.username);

    const connection = await session.run(`
      RETURN "Connected Successfully" AS message
    `);

    console.log(connection.records[0].get("message"));

    const dbCheck = await session.run(`
  RETURN "CognoDB Connected Successfully" AS status
`);

console.log(
  "DATABASE STATUS:",
  dbCheck.records[0].get("status")
);

    dbCheck.records.forEach(record => {
      console.log("DATABASE NAME:", record.get("name"));
    });

    const countCheck = await session.run(`
      MATCH(n)
      RETURN count(n) AS total
    `);

    console.log(
      "CURRENT TOTAL NODES:",
      countCheck.records[0].get("total").toNumber()
    );

    console.log(`
====================================
CareerGraph Database Seeding Started
====================================
`);

    console.log("Clearing database...");

    await session.run(`
      MATCH(n)
      DETACH DELETE n
    `);


    console.log("Creating Categories...");

    await session.run(
      `
      UNWIND $data AS item

      CREATE (:Category{
        id:item.id,
        name:item.name
      })
      `,
      {
        data: categories
      }
    );


    console.log("Creating Skills...");

    await session.run(
      `
      UNWIND $data AS item

      CREATE (:Skill{
        id:item.id,
        name:item.name,
        description:item.description
      })
      `,
      {
        data: skills
      }
    );


    console.log("Connecting Skills...");

    await session.run(
      `
      UNWIND $data AS item

      MATCH(s:Skill{id:item.id})
      MATCH(c:Category{name:item.category})

      MERGE(s)-[:BELONGS_TO]->(c)
      `,
      {
        data: skills
      }
    );


    console.log("Creating Jobs...");

    await session.run(
      `
      UNWIND $data AS item

      CREATE(:JobRole{
        id:item.id,
        title:item.title,
        salary:item.salary
      })
      `,
      {
        data: jobs
      }
    );


    console.log("Creating Job Requirements...");

    await session.run(
      `
      UNWIND $data AS item

      MATCH(j:JobRole{
        title:item.job
      })

      MATCH(s:Skill{
        name:item.skill
      })

      MERGE(j)-[:REQUIRES]->(s)
      `,
      {
        data: jobRequirements
      }
    );


    console.log("Creating Companies...");

    await session.run(
      `
      UNWIND $data AS item

      CREATE(:Company{
        id:item.id,
        name:item.name,
        location:item.location
      })
      `,
      {
        data: companies
      }
    );


    console.log("Creating Hiring Relationships...");

    await session.run(
      `
      UNWIND $data AS item

      MATCH(c:Company{
        name:item.company
      })

      MATCH(j:JobRole{
        title:item.job
      })

      MERGE(c)-[:HIRING_FOR]->(j)
      `,
      {
        data: companyHiring
      }
    );


    console.log("Creating Courses...");

    await session.run(
      `
      UNWIND $data AS item

      CREATE(:Course{
        id:item.id,
        title:item.title,
        duration:item.duration
      })
      `,
      {
        data: courses
      }
    );


    console.log("Connecting Courses...");

    await session.run(
      `
      UNWIND $data AS item

      MATCH(c:Course{
        title:item.course
      })

      MATCH(s:Skill{
        name:item.skill
      })

      MERGE(c)-[:TEACHES]->(s)
      `,
      {
        data: courseSkills
      }
    );


    console.log("Creating Prerequisites...");

    await session.run(
      `
      UNWIND $data AS item

      MATCH(s:Skill{
        name:item.skill
      })

      MATCH(p:Skill{
        name:item.prerequisite
      })

      MERGE(s)-[:PREREQUISITE]->(p)
      `,
      {
        data: prerequisites
      }
    );


    console.log(`
====================================
Database Seeded Successfully
====================================
`);


    console.log("NODE VERIFICATION");

    const nodes = await session.run(`
      MATCH(n)
      RETURN labels(n)[0] AS label,
      count(n) AS total
      ORDER BY total DESC
    `);


    nodes.records.forEach(record => {
      console.log(
        record.get("label"),
        record.get("total").toNumber()
      );
    });


    console.log(`
====================================
RELATIONSHIP VERIFICATION
====================================
`);


    const relations = await session.run(`
      MATCH()-[r]->()

      RETURN type(r) AS relation,
      count(r) AS total
    `);


    relations.records.forEach(record => {
      console.log(
        record.get("relation"),
        record.get("total").toNumber()
      );
    });


    console.log(`
====================================
FINAL JOB-SKILL CHECK
====================================
`);


    const finalCheck = await session.run(`
      MATCH(j:JobRole)-[:REQUIRES]->(s:Skill)

      RETURN 
      j.title AS Role,
      collect(s.name) AS Skills

      ORDER BY Role
    `);


    finalCheck.records.forEach(record => {
      console.log({
        role: record.get("Role"),
        skills: record.get("Skills")
      });
    });


  } catch(error) {

    console.log("SEED FAILED");
    console.error(error);

  } finally {

    await session.close();
    await driver.close();

  }
}

seed();