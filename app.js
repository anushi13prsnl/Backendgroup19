const express = require('express')
const app = express()
const PORT = 4000

app.get('/', (req, res) => {
  res.send('Hello World, welcome to EC2 environment!')
})

app.listen(PORT, () => {
  console.log(`Backend is running on port ${PORT}`)
})
