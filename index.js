const jsonServer=require("json-server")//import json server file
const RBserver=jsonServer.create()//returns an express server
const middleware=jsonServer.defaults()//middle ware to  parsejson format
const router=jsonServer.router('db.json')
RBserver.use(middleware)//use middleware
RBserver.use(router)//use router
const PORT='4000' || process.env.PORT
RBserver.listen(PORT,()=>{ console.log("server running successfully  at"+PORT)})
