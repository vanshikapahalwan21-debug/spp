const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());

app.get("/convert", (req,res)=> {
    let sp = parseFloat(req.query.speed);
    let ms = sp * 5/18;
    let msg = ms.toFixed(2) + " m/s";

    let info = "\nSpeed = " + sp +
               " Date and Time " + new Date().toString() +
               "\n" + msg;

    fs.appendFile("log.txt", info, (err) => {
        if(err) console.log(err);
    });

    res.send({msg: msg});
});

app.listen(9001, () => {
    console.log("ready @ 9001");
});
