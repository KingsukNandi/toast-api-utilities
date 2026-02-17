import dotenv from "dotenv";
import fs from "fs";
dotenv.config();

async function run() {
  const resp = await fetch(`${process.env.TOAST_API_SERVER}menus/v2/menus`, {
    method: "GET",
    headers: {
      "Toast-Restaurant-External-ID":
        process.env.RASA_BALLPARK_TOAST_RESTAURANT_EXTERNAL_ID,
      Authorization: `Bearer ${process.env.AUTH_TOKEN}`,
    },
  });

  const data = await resp.text();

  fs.writeFile("menus.json", data, (err) => {
    if (err) {
      console.error("Error writing file:", err);
      return;
    }
    console.log("File written successfully!");
  });
}

run();
