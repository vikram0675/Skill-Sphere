import driver from "./db/driver";
import { env } from "./config/env";


async function test(){

console.log("URI:",env.uri);
console.log("USER:",env.username);


const session = driver.session();


try{


const result = await session.run(`

MATCH (j:JobRole)-[:REQUIRES]->(s:Skill)

RETURN 
j.title AS role,
collect(s.name) AS skills

`);


console.log("Records:",result.records.length);


result.records.forEach(record=>{

console.log({
role:record.get("role"),
skills:record.get("skills")
});


});


}
catch(error){

console.error(error);

}

finally{

await session.close();
await driver.close();

}

}


test();