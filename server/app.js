const express = require("express");
const morgan = require("morgan");
const path = require("path");
const axios = require("axios");
require("dotenv").config();

const cache = {};
const app = express();

app.use(morgan("dev"));

app.get("/", function (req, res, next) {
    const imdbId = req.query.i;
    const title = req.query.t;
    const year = req.query.y;

    // No movie search: let Express serve index.html
    if (!imdbId && !title) {
        return next();
    }

    const key = imdbId
        ? `i-${imdbId}`
        : `t-${title}-${year || ""}`;

    // Return cached data
    if (cache[key]) {
        console.log("Returned from cache");
        return res.json(cache[key]);
    }

    const params = {
        apikey: process.env.OMDB_API_KEY
    };

    if (imdbId) {
        params.i = imdbId;
    }

    if (title) {
        params.t = title;
    }

    if (year) {
        params.y = year;
    }

    console.log("Calling OMDb");

    axios
        .get("https://www.omdbapi.com/", {
            params: params
        })
        .then(function (response) {
            cache[key] = response.data;
            res.status(200).json(response.data);
        })
        .catch(function (error) {
            console.error(
                error.response?.data || error.message
            );

            res.status(500).json({
                error: "Could not retrieve movie data"
            });
        });
});

app.use(
    express.static(
        path.join(__dirname, "..", "front_end")
    )
);

module.exports = app;