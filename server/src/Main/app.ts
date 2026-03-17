import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import cookieParser from 'cookie-parser'


const app = express()
app.use(express.json())
app.use(helmet())
app.use(cors())
app.use(cookieParser())
app.use(express.urlencoded({extended: true}))

app.get('/test', (req, res) => {
    res.send('welcome')
})

export default app;