import config from "../src/config"
import express from "express"
import router from "./router";

const app = express()

app.use(express.json())
app.use('/', router)

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000")
  console.log("DATABASE URL:", config.databaseUrl)
})