import dotenv from 'dotenv'
import  { z } from 'zod'

dotenv.config()

export const envSchema = z.object({
    PORT: z.coerce.number().positive(),
    MONGO_URI: z.string().min(1),
    JWT_ACCESS_TOKEN_SECRET: z.string().min(30),
    JWT_rEFRESH_TOKEN_SECRET: z.string().min(30),
})

const parsedEnv = envSchema.safeParse(process.env)
if(!parsedEnv.success){
    console.error('env validation failed')
    process.exit(1)
}

export const env = parsedEnv.data