import dotenv from "dotenv";
dotenv.config();

async function run() {
  const resp = await fetch(
    `${process.env.TOAST_API_SERVER}authentication/v1/authentication/login`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        clientId: process.env.CLIENT_ID,
        clientSecret: process.env.CLIENT_SECRET,
        userAccessType: process.env.USER_ACCESS_TYPE,
      }),
    },
  );

  const data = await resp.json();
  console.log(data);
}

run();
