
// import * as fs from 'fs';
// import path from 'path';
// const CSVToJSON = (data, delimiter = ',') => {
//     const titles = data.slice(0, data.indexOf('\n')).split(delimiter);
//     return data
//       .slice(data.indexOf('\n') + 1)
//       .split('\n')
//       .map((v) => {
//         const values = v.split(delimiter);
//         return titles.reduce(
//           (obj, title, index) => ((obj[title.trim()] = values[index].trim()), obj),
//           {}
//         );
//       });
//   };



import fs from "fs";
import path from "path";
import CSVTOJSON from "csvtojson";

const srcDir = __dirname;
const testdataDir = path.resolve(srcDir, "testdata");

export const convertCsvFileToJsonFile = async (
  csvFileName: string,
  jsonFileName: string,
  delimiter: string = ";"
): Promise<void> => {
  try {
    // Read the CSV file
    const csvData = fs.readFileSync(path.join(testdataDir, csvFileName), "utf8");

    // Convert CSV to JSON
    const jsonData = await CSVTOJSON({ delimiter }).fromString(csvData);

    // Write JSON data to a new file
    fs.writeFileSync(
      path.join(testdataDir, jsonFileName),
      JSON.stringify(jsonData, null, 2)
    );

    console.log(
      `✅ Conversion completed. JSON data written to: ${path.join(
        testdataDir,
        jsonFileName
      )}`
    );
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error("❌ Error converting CSV to JSON:", error.message);
    } else {
      console.error("❌ Unknown error converting CSV to JSON:", error);
    }
  }
};
