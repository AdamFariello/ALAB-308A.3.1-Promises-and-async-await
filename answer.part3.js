// Importing database functions. DO NOT MODIFY THIS LINE.
import { central, db1, db2, db3, vault } from "./databases.js";

async function getUserData(id) {
  const dbs = {
    db1: db1,
    db2: db2,
    db3: db3
  };
	let result = central(id)
			.then((dbValue) => 
				dbs[dbValue](id).then((basicInfo) => ({dbValue, basicInfo}))
			.then(()
			.catch((err) => console.error("error"));

	try {
		if (isNaN(id) || id == undefined) throw new Error("Incorrect ID Input");
	
		const centralReturn = await central(id);
	
		//const basicInfo = await central(id);
			
		//const secureInfo = await vault(id);

		const [basicInfo, secureInfo] = await Promise.all(
			dbs[centralReturn](id), 
			vault(id)
		)
			
		return {id, ...basicInfo, ...secureInfo};
	
	} catch (err) {
		console.error("ERROR")
	}
}

getUserData(3).then(res => console.log(res));
//getUserData(2)
