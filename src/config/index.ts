import dotenv from "dotenv"
dotenv.config()

export const config = {
   server: {
      port: Number(process.env.PORT) || 5000
   },
   cors: {
      origin: process.env.CORS_ALLOWED_ORIGIN || "http://localhost:5173"
   },
   db: {
      url: process.env.DATABASE_URL || ""
   }
}