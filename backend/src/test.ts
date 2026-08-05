import driver from "./db/driver";

async function test(){

const session = driver.session();

const result = await session.run(`
MATCH (n)
RETURN labels(n) AS label, count(*) AS total
`);

result.records.forEach(r=>{
 console.log(
   r.get("label"),
   r.get("total").toNumber()
 );
});

await session.close();
await driver.close();

}

test();