import express from "express";
import fs from "fs/promises";

const app = express();
const PORT = 3000;
app.use(express.json());

app.get("/users", async (req, res, next) => {
  const users = await fs.readFile("./users.json", "utf8");
  const js_users = JSON.parse(users);
  res.json(js_users);
});
app.get("/users/search", async (req, res) => {
  const { city } = req.query;
  const users = await fs.readFile("./users.json", "utf8");
  const js_users = JSON.parse(users);
  const filtered = js_users.filter((u) => u.city === city);

  if (filtered.length === 0) {
    res.status(404).send("not found user");
  } else {
    res.status(200).send(filtered);
  }
});

app.get("/users/:id", async (req, res) => {
  const { id } = req.params;
  const users = await fs.readFile("./users.json", "utf8");
  const js_users = JSON.parse(users);
  const user = js_users.find((user) => user.id === Number(id));
  if (!user) {
    res.status(404).send("not found user");
  } else {
    res.status(200).send(user);
  }
});

app.post("/users", async (req, res) => {
  const users = await fs.readFile("./users.json", "utf8");
  const js_users = JSON.parse(users);
  const maxId =
    js_users.length > 0 ? Math.max(...js_users.map((u) => u.id)) : 0;
  const newUser = {
    id: maxId + 1,
    ...req.body,
  };
  js_users.push(newUser);
  const jsonUsers = JSON.stringify(js_users, null, 2);
  await fs.writeFile("./users.json", jsonUsers);
  res.status(201).send("create user");
});

app.put("/users/:id", async (req, res) => {
  const { id } = req.params;
  const body = req.body;
  const users = await fs.readFile("./users.json", "utf8");
  const js_users = JSON.parse(users);
  console.log(js_users);
  const user = js_users.findIndex((user) => user.id === Number(id));
  if (user === -1) {
    res.status(404).send("not found user");
  } else {
    // console.log(body);

    js_users[user] = { ...user, ...body };
    // console.log(js_users);

    const jsonUsers = JSON.stringify(js_users, null, 2);
    await fs.writeFile("./users.json", jsonUsers);
    res.status(201).send("update user");
  }
});

app.delete("/users/:id", async (req, res) => {
  const { id } = req.params;
  const users = await fs.readFile("./users.json", "utf8");
  const js_users = JSON.parse(users);
  console.log(js_users);
  const user = js_users.findIndex((user) => user.id === Number(id));
  if (user === -1) {
    res.status(404).send("not found user");
  } else {
    js_users.splice(user, 1);
    const jsonUsers = JSON.stringify(js_users, null, 2);
    await fs.writeFile("./users.json", jsonUsers);
    res.status(201).send("delete user");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
