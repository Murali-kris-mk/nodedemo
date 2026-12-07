const http = require("http");
const app = http.createServer((req,res) => {
   res.write("welcome to my first server")
   res.end(); 
})
app.listen(3000);