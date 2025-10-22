const { json } = require("express");
var express = require("express");
var router = express.Router();

router.post("/user", function (req, res, next) {
  const { name, age, email, phone } = req.body;
  res.json({name, age, email, phone});
});

// curl -X POST http://localhost:3000/registration/user -H "Content-Type: application/json" -d '{ "name":"Joao Silva", "age":30, "email":"joao@gmail.com", "phone":"11999999999" }'

module.exports = router;
