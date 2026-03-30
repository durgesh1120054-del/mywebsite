const bcrypt=require("bcrypt");
const express=require("express");
const pool=require("./sql.js");
const cors = require('cors');
const app=express()
const saltround=10;

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.post("/user-info", async(req,res)=>{
    const name=req.body.name;
    console.log(name)
    const email=req.body.email;
    const password=req.body.password;
    const hash = await bcrypt.hash(password,saltround);
    
    try{
        const data= await pool.query("INSERT INTO userinfo(name,email,password) VALUES($1,$2,$3)",[name,email,hash]);
        res.json({message:"Signup successful"});
    }catch(e){
        res.json({error:"wrong email or password"})
    }
})
app.post("/loguser",async (req,res)=>{
    const email=req.body.email;
    const password=req.body.password;
    console.log(email)
    const data= await pool.query("SELECT email,password FROM userinfo WHERE email=$1",[email])
    const hash=data.rows[0]
    if(email===hash.email){
        const bool=bcrypt.compare(password,hash.password)
        if(bool){
            res.json({log:"login successful"})
        }else{
            res.json({error:"wrong password"})
        }
    }else{
        res.json({error:"wrong email"})
    }
    
})
app.listen(3000,()=>{
    console.log("server is running on port 3000")
})