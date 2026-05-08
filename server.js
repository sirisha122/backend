import express from 'express'
const app = express()

app.use(express.json())

app.get('/', (req, res) => {
  res.send("helloworldcse")
})
app.post('/login',(req, res) => {
    const {username,password}= req.body
  res.json({ message:`Login successful for user: ${username}`})
})
app.get('/user/:email',(req, res)=>{
    const email=req.params.email;
    res.json({email:email,name:'deepu'})
})
app.listen(5002, () => {
  console.log('Server is running on http://localhost:5002')
})