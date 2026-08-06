const express = require("express");

const app = new express();

app.get("/", (req, res) => {
	res.status(200).json( { status: "success", message: "hello world" } );
})

module.exports = app;