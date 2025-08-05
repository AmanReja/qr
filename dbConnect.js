const mysql = require("mysql2");

const dbConnect = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "employees",
  password: "Aman@12345",
});

dbConnect.connect((error) => {
  if (error) {
    console.log(error);
  }
  console.log("connected to mysql");
});

module.exports = dbConnect;
