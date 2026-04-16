import 'dotenv/config';

import express from 'express';
import mysql from 'mysql2/promise';
const app = express();
app.set('view engine', 'ejs');
app.use(express.static('public'));
//for Express to get values using the POST method
app.use(express.urlencoded({extended:true}));
//setting up database connection pool, replace values in red
const pool = mysql.createPool({
    host: "mgs0iaapcj3p9srz.cbetxkdyhwsb.us-east-1.rds.amazonaws.com",
    user: process.env.DB_USERNAME,
    password: process.env.DB_PWD,
    database: "qemlz4ywiclau6w4",
    connectionLimit: 10,
    waitForConnections: true
});
//routes

app.get('/', async(req, res) => {
    let sql = `SELECT authorId, firstName, lastName
                FROM authors
                ORDER BY lastName`

    let categorySql = "SELECT DISTINCT category FROM quotes";

    const [authors] = await pool.query(sql);
     const [categories] = await pool.query(categorySql);
   res.render('home.ejs', {authors, categories})
});

app.get('/searchByAuthor', async(req, res) => {
    let authorId = req.query.authorId;
    let sql = `SELECT quote, firstName, lastName, authorId
    FROM quotes 
    NATURAL JOIN authors 
    WHERE authorId = ?;`;
    let sqlParams =[ authorId ];
    const [rows] = await pool.query(sql, [authorId]);
    res.render('quotes.ejs', {rows})
});

app.get('/searchByCategory', async(req, res) => {
    let category = req.query.category;
    let sql = `SELECT quote, firstName, lastName, category, authorId
    FROM quotes 
    NATURAL JOIN authors 
    WHERE category = ?;`;
    let sqlParams =[ category ];
    const [rows] = await pool.query(sql, [category]);
    res.render('quotes.ejs', {rows})
});

//switching quotes by keyword
//newver have user input with the SQL statement!!
app.get("/searchByKeyword", async(req, res) => {
   try {
        //console.log(req);
        let keyword = req.query.keyword;
        let sql = `SELECT quote, firstName, lastName, authorId
        FROM quotes 
        NATURAL JOIN authors
        WHERE quote LIKE ?`;
        let sqlParams = [`%${keyword}%`]

        const [rows] = await pool.query(sql, sqlParams);
        res.render("quotes.ejs", {rows});
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database error!");
    }
});//dbTest

app.get("/dbTest", async(req, res) => {
   try {
        const [rows] = await pool.query("SELECT CURDATE()");
        res.send(rows);
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database error!");
    }
});//dbTest

//API to get author information based on a author ID
app.get('/api/author/:author_Id', async(req, res) => {
    console.log(req);
    let authorId = req.params.author_Id
    let sql = `SELECT *
                FROM authors
                WHERE authorId = ?`;
    
    const [authorInfo] = await pool.query(sql,[authorId]);
   res.send(authorInfo);//displays info in json format
});


app.get('/searchByLikes', async (req, res) => {
    let min = req.query.minLikes;
    let max = req.query.maxLikes;

    let sql = `
        SELECT quote, firstName, lastName, likes, authorId
        FROM quotes
        NATURAL JOIN authors
        WHERE likes BETWEEN ? AND ?
    `;

    const [rows] = await pool.query(sql, [min, max]);

    res.render("quotes.ejs", { rows });
});

app.listen(3000, ()=>{
    console.log("Express server running")
})
