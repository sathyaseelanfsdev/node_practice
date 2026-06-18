const http = require('http')
const server = http.createServer((req,res)=>{
  if(req.url==="/"){
    return res.end("Home page")
  }
  if(req.url==="/about"){
    return res.end("About page")
  }
  res.end(`<h1>oops</h1><p>cant find anything you're looking for</p><a href="/">Home page</a>`)
})

server.listen(5000)