const express = require('express');
const morgan = require('morgan');
const path = require('path');
const axios = require("axios");
require("dotenv").config();

const cache = {};


const app = express();

app.use(morgan("dev")); // log all requests in dev format


// When making calls to the OMDB API make sure to append the '&apikey=8730e0e' parameter
app.get("/movie", function (req, res) {
    const title = req.query.t;
    const year = req.query.y;
    const key = `${title}-${year}`;

    // Check cache first
    if (cache[key]) {
        console.log("Returned from cache");
        return res.json(cache[key]);
    }

    console.log("Calling OMDb");
    // If not cached, Axios calls OMDb
    // Send the resulting movie object back with res.json(...)
    axios
    .get("https://www.omdbapi.com/", {
      params: {
        t: title,
        y: year,
        apikey: process.env.OMDB_API_KEY
      }
    })
    .then(function (response) {

    cache[key] = response.data;

    res.json(response.data);
    })
    .catch(function (error) {
      console.error(error);
      res.status(500).json({
        error: "Could not retrieve movie data"
      });
    });

});

app.use(express.static(path.join(__dirname, "..", "front_end"))); // serves the entire front_end folder contents

module.exports = app;