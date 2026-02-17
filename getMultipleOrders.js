import fs from "fs";
import dotenv from "dotenv";
dotenv.config();

async function run() {
  const query = new URLSearchParams({
    businessDate: "string",
    endDate: "string",
    page: "0",
    pageSize: "0",
    startDate: "string",
  }).toString();

  const created = new Date("2026-02-11");
  const delivery = new Date("2026-02-22");

  const startDate = new Date(created);
  startDate.setHours(0, 0, 0, 0);

  const endDate = new Date(delivery);
  endDate.setHours(23, 59, 59, 999);

  //  startDate = startDate.toISOString();
  //  endDate = endDate.toISOString();

  const resp = await fetch(
    `${process.env.TOAST_API_SERVER}orders/v2/ordersBulk?businessDate=20260205`,
    //`https://ws-api.toasttab.com/orders/v2/ordersBulk?startDate=${startDate.toISOString()}&endDate=${endDate.toISOString()}`,
    {
      method: "GET",
      headers: {
        "Toast-Restaurant-External-ID":
          process.env.RASA_BALLPARK_TOAST_RESTAURANT_EXTERNAL_ID,
        Authorization: `Bearer ${process.env.AUTH_TOKEN}`,
      },
    },
  );

  const data = await resp.text();
  //  console.log(data);

  fs.writeFile("Janice.json", data, (err) => {
    if (err) {
      console.error("Error writing file:", err);
      return;
    }
    console.log("File written successfully!");
  });
}

run();
