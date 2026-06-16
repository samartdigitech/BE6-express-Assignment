import express from 'express'

const app = express()
const PORT = 3000

app.use(express.json())
app.get('/profiles', (req, res) => {
  return res.json(
    {
        "data":  {
          "name": "john",
          "age": 20
      }
    }
)
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})