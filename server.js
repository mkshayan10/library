const http = require("http")
const PORT = 3003
const url = require("url")
const fs = require("fs")
const { MongoClient, ObjectId } = require("mongodb") 
const { json } = require("stream/consumers")
const client = new MongoClient("mongodb://127.0.0.1:27017/")


const server = http.createServer(async (req,res) => {
    const path = url.parse(req.url).pathname

    const db = client.db("NodeProject");
    const collection = db.collection("Users");
    const bookstore=db.collection("bookstore");

    const urlparam = url.parse(req.url,true)
    const query = urlparam.query

    if(path == "/"){
        res.writeHead(200,{"content-type":"text/html"})
        res.end(fs.readFileSync("./home.html"))
    }if(path == "/home.css"){
        res.writeHead(200,{"content-type":"text/css"})
        res.end(fs.readFileSync("./home.css"))
    }if(path == "/home.js"){
        res.writeHead(200,{"content-type":"text/js"})
        res.end(fs.readFileSync("./home.js"))
        
    }if(path == "/login.css"){
        res.writeHead(200,{"content-type":"text/css"})
        res.end(fs.readFileSync("./login.css"))}
    
    
    if(path == "/login.js"){
        res.writeHead(200,{"content-type":"text/js"})
        res.end(fs.readFileSync("./login.js"))
    }if(path == "/login"){
        res.writeHead(200,{"content-type":"text/html"})
    res.end(fs.readFileSync("./login.html"))}
    if(path == "/profile.js"){
    res.writeHead(200,{"content-type":"application/javascript"})
    res.end(fs.readFileSync("./profile.js"))

    }if(path == "/profile"){
        res.writeHead(200,{"content-type":"text/html"})
    res.end(fs.readFileSync("./profile.html"))}
    if(path == "/profile.css"){
    res.writeHead(200,{"content-type":"text/css"})
    res.end(fs.readFileSync("./profile.css"))
}

if (path == "/bookstore") {
  res.writeHead(200, { "content-type": "text/html" });
  res.end(fs.readFileSync("./bookstore.html"));
}
if (path == "/bookstore.js") {
  res.writeHead(200, { "content-type": "application/javascript" });
  res.end(fs.readFileSync("./bookstore.js"));
}
if (path == "/bookstore.css") {
  res.writeHead(200, { "content-type": "text/css" });
  res.end(fs.readFileSync("./bookstore.css"));
}


if (path == "/cart") {
  res.writeHead(200, { "content-type": "text/html" });
  res.end(fs.readFileSync("./cart.html"));
}
if (path == "/cart.js") {
  res.writeHead(200, { "content-type": "application/javascript" });
  res.end(fs.readFileSync("./cart.js"));
}
if (path == "/cart.css") {
  res.writeHead(200, { "content-type": "text/css" });
  res.end(fs.readFileSync("./cart.css"));
};
if (path == "/addbooks") {
  res.writeHead(200, { "content-type": "text/html" });
  res.end(fs.readFileSync("./addbooks.html"));
}
if (path == "/addbooks.js") {
  res.writeHead(200, { "content-type": "application/javascript" });
  res.end(fs.readFileSync("./addbooks.js"));
}
if (path == "/addbooks.css") {
  res.writeHead(200, { "content-type": "text/css" });
  res.end(fs.readFileSync("./addbooks.css"));
}






    

    if(path == "/register" && req.method == "POST"){
        let body = ``;

        req.on("data",(chunks) => {
            body += chunks.toString();
            console.log(body);
        });

        req.on("end",() => {
            const objectData = JSON.parse(body);

            const create = collection.insertOne(objectData);
            console.log(objectData);

            if(create) {
                res.writeHead(200, {"content-type" : "text/plain"});
                res.end("success");
            }else{
                res.writeHead(500, {"content-type" : "text/plain"});
                res.end("something went wrong");
            }
        });

    }

    if(path == "/loginpage" && req.method == "POST"){
        let body = ``;

        req.on("data",(chunks) => {
            body += chunks.toString();
            console.log(body);
        });

        req.on("end", async() => {
            const objectData = JSON.parse(body);
            const email = objectData.email;
            const password = objectData.password;

            const checkdata =await collection.findOne({email,password});
            console.log(checkdata);
            

            if(checkdata) {
                res.writeHead(200, {"content-type" : "application/js"});
                res.end(JSON.stringify(checkdata._id));
            }else{
                res.writeHead(404, {"content-type" : "application/js"});
                res.end("something went wrong");
            }
        });

    }

    if (path == "/getprofile" && req.method == "GET") {
        console.log("haii");
        
    const userId = query.id; 
    console.log(userId);
    
    try {
        const user = await collection.findOne({_id: new ObjectId(userId)});
        if (user) {
            res.writeHead(200, {"content-type": "application/json"});
            res.end(JSON.stringify(user));
        } else {
            res.writeHead(404, {"content-type": "application/json"});
            res.end(JSON.stringify({error: "User not found"}));
        }
    } catch (err) {
        res.writeHead(500, {"content-type": "application/json"});
        res.end(JSON.stringify({error: "Something went wrong"}));
    }
}


if(path == "/addbooks" && req.method == "POST"){
        let body = ``;

        req.on("data",(chunks) => {
            body += chunks.toString();
            console.log(body);
        });

        req.on("end",() => {
            const objectData = JSON.parse(body);

            const create = bookstore.insertOne(objectData);
            console.log(objectData);

            if(create) {
                res.writeHead(200, {"content-type" : "text/plain"});
                res.end("success");
            }else{
                res.writeHead(500, {"content-type" : "text/plain"});
                res.end("something went wrong");
            }
        });

    }

})
server.listen(PORT,()=>{
    console.log(`server created at http://localhost:${PORT}`);
})
