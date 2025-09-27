import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/database.js'
import leadRoutes from './routes/leads.js'

dotenv.config()
const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/leads', leadRoutes)

app.get('/', (req, res) => {
  res.send('api works')
})

connectDB().then(() => {
  app.listen(5000, () => {
    console.log('Server running on port 5000')
  })
})