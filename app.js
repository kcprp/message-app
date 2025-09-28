const path = require('node:path')
const express = require('express')
const messageRouter = require("./routes/messageRouter.js")

const app = express()
app.use(express.urlencoded({ extended: true }));
app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'ejs')

app.use('/', messageRouter)

const PORT = 3001

app.listen(PORT, () => {
  console.log('App running on port:', PORT)
})