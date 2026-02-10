import express from "express"
import { sequelize } from "./config/database";

const app = express();
const port = 5000

sequelize.authenticate().then(() => {
   console.log("Db connected successfully")
   app.listen(port, () => {
      console.log(`Server started at port ${port}`)
   })
}).catch((err: unknown) => {
   console.log("Db connection error", err)
})
