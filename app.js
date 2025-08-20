const express=require('express');
const mysql=require('mysql2');
const path=require('path');
const app=express();
app.use(express.json());
app.use(express.urlencoded({extends:true}));
// app.use(express.static(path.join(__dirname,'view')));
const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'restaurant'
});
db.connect((err)=>{
    if(err){
        console.log('database is not connect');
    }
    else{
        console.log('database is connect successfully');
        
    }
});
app.set('view engine','ejs');
app.set('views','./view')
app.get('/',(req,res)=>{res.render('add_item')});
app.get('/getdata',(req,res)=>{
    const sql='SELECT * FROM restaurant_item';
    db.query(sql,(err,result)=>{
        if(err){
            console.log('table not found');
        }
        res.json(result);
    });
});
app.post('/insert',(req,res)=>{
    const sql='INSERT INTO restaurant_item(item_name,item_price,item_category,item_description) VALUES(?,?,?,?)';
    const {item_name,item_price,item_category,item_description}=req.body;
    db.query(sql,[item_name,item_price,item_category,item_description],(err,result)=>{
        if(err){
            console.log('table not found',err);           
        }
        res.json(result);
    });
});
app.post('/update',(req,res)=>{
    const sql='UPDATE restaurant_item SET item_name=?,item_price=?,item_category=?,item_description=? WHERE item_id=?';
    const{item_id,item_name,item_price,item_category,item_description}=req.body;
    db.query(sql,[item_name,item_price,item_category,item_description,item_id],(err,result)=>{
        if(err){
            console.log('Error');
        }
        res.json(result);
    });
});
app.delete('/delete/:id',(req,res)=>{
    const sql='DELETE FROM restaurant_item WHERE item_Id=?';
    db.query(sql,[req.params.id],(err,result)=>{
        if(err){
            console.log('Error',err);
        }
        res.json(result);
    });
});
app.listen(3000,()=>{
    console.log('http://localhost:3000');
});
