const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.login = (req,res)=>{
    const {email,password} = req.body;

    db.query("SELECT * FROM users WHERE email=?", [email], async (err,result)=>{
        if(result.length==0){
            return res.send("User tidak ditemukan");
        }

        const user = result[0];
        if(password !== user.password){
   return res.send("Password salah");
}

        const token = jwt.sign(
            {id:user.id, role:user.role},
            "secretkey"
        );

        res.json({
            message:"Login berhasil",
            token:token
        });
    });
};