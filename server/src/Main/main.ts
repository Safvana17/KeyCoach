import app from "./app";
import dotenv from 'dotenv'
import { env } from "../shared/config/env";

dotenv.config()
const PORT = env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Server started at ${PORT}`)
})