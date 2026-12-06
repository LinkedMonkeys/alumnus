const express = require('express');
const { name } = require('ejs');
const app = express();

const { DatabaseSync } = require('node:sqlite');
const db = new DatabaseSync('./database/Alumni.db'); 

const getVar = db.prepare('SELECT * FROM People');
const getUserStmt = db.prepare('SELECT * FROM People WHERE FirstName=?');

app.set('view engine', 'ejs'); // Set up for .ejs

// New Router for DB
app.get('/db', (req, res) => {
    const results = getVar.all();

    // db.get('SELECT * FROM People', (err, row) => {
    //     console.log(row);
    // });
    res.render('allStudents', {data: results});
});

app.get('/db/:first_name',(req,res)=> { // NEW - 11/13 attempt at accessing different last names
    const user = getUserStmt.get(req.params.first_name);

    res.render('user', {user: user});
});



// BRAINSTORMING
// With this, you can pass in /edit/1234 (or any code) to the end of the URL
app.get('/edit/:code', (req, res) => {
    console.log("Someone just visited.");
    const user = getUserStmt.get(req.params.code);

    // if(req.params.code[0] == 'a'){
    //     type = 'alumnus';
    // } else {
    //     type = 'admin';
    // }

    res.render('change-info', {user: user})
});





// Start the server on port 3000
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
})



