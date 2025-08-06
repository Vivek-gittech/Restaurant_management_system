// const express=require('express');
// const mysql=require('mysql2');
// const path=require('path');
// const app=express();
// app.use(express.json());
// app.use(express.urlencoded({extends:true}));
// app.use(express.static(path.join(__dirname,'view')));
// const db=mysql.createConnection({
//     host:'localhost',
//     user:'root',
//     password:'VIvekPatel@1146',
//     database:''
// });
// db.connect((err)=>{
//     if(err){
//         console.log('database is not connect');
//     }
//     else{
//         console.log('database is connect successfully');
        
//     }
// });
// app.get('/',(req,res)=>{
//     const sql='SELECT * FROM food';
//     db.query(sql,(err,result)=>{
//         if(err){
//             console.log('table not found');
//         }
//         res.json(result);
//     });
// });
// app.post('/insert',(req,res)=>{
//     const sql='INSERT INTO food(item,price,category,description) VALUES(?,?,?,?)';
//     db.query(sql,(err,result)=>{
//         if(err){
//             console.log('table not found');           
//         }
//         res.json(result);
//     });
// });
// app.listen(3000,()=>{
//     console.log('http://localhost:3000');
// });