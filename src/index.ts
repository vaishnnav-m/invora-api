import express from "express"
import { sequelize } from "./config/database.js";

const app = express();
const port = 5000

sequelize.authenticate().then(() => {
   app.listen(port, () => {
      console.log(`Server started at port ${port}`)
   })
}).catch((err) => {
   console.log("Db connection error",err)
})
