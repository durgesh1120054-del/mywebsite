const pg=require("pg")
const data=new pg.Pool({
    host:"localhost",
    user:"postgres",
    password:"durgesh_48",
    database:"mydb",
    port:5432
})
module.exports=data;