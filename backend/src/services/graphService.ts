import driver from "../db/driver";

export async function getAllSkills() {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (s:Skill)-[:BELONGS_TO]->(c:Category)
      RETURN
        s.id AS id,
        s.name AS name,
        s.description AS description,
        c.name AS category
      ORDER BY s.name
    `);

    return result.records.map((record) => ({
      id: record.get("id"),
      name: record.get("name"),
      description: record.get("description"),
      category: record.get("category"),
    }));
  } finally {
    await session.close();
  }
}

export async function getAllJobs() {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (j:JobRole)

      RETURN
        j.id AS id,
        j.title AS title,
        j.salary AS salary

      ORDER BY j.title
    `);


    return result.records.map((record) => ({
      id: record.get("id"),
      title: record.get("title"),
      salary: record.get("salary"),
    }));


  } catch (error) {

    console.error("Job Fetch Error:", error);

    throw error;

  } finally {

    await session.close();

  }
}

export async function getAllCompanies() {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (c:Company)
      RETURN
        c.id AS id,
        c.name AS name,
        c.location AS location
      ORDER BY c.name
    `);

    return result.records.map((record) => ({
      id: record.get("id"),
      name: record.get("name"),
      location: record.get("location"),
    }));
  } finally {
    await session.close();
  }
}

export async function recommendBySkill(skill: string) {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (s:Skill {name:$skill})
      <-[:REQUIRES]-
      (j:JobRole)
      <-[:HIRING_FOR]-
      (c:Company)

      RETURN
        j.title AS role,
        c.name AS company,
        c.location AS location
      `,
      { skill }
    );

    return result.records.map((record) => ({
      role: record.get("role"),
      company: record.get("company"),
      location: record.get("location"),
    }));
  } finally {
    await session.close();
  }
}

export async function learningPath(skill: string) {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (s:Skill {name:$skill})
      -[:PREREQUISITE]->
      (p:Skill)

      RETURN p.name AS prerequisite
      `,
      { skill }
    );

    return result.records.map((record) => ({
      prerequisite: record.get("prerequisite"),
    }));
  } finally {
    await session.close();
  }
}

export async function searchEverything(keyword: string) {
  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH (n)
      WHERE
        toLower(n.name) CONTAINS toLower($keyword)
        OR
        toLower(n.title) CONTAINS toLower($keyword)

      RETURN
        labels(n)[0] AS type,
        coalesce(n.name, n.title) AS value
      `,
      { keyword }
    );

    return result.records.map((record) => ({
      type: record.get("type"),
      value: record.get("value"),
    }));
  } finally {
    await session.close();
  }
}