import express from "express";
import bodyParser from "body-parser";
import localStorage from "localStorage";

const app = express();
const port = 3000;
app.use(express.static("public"));
let title = [];
let content = [];
localStorage.setItem(title, content);
// localStorage.setItem("title1", "content1");

app.use(bodyParser.urlencoded( {extended : true }));

app.get("/", (req, res) => {
    res.render("index.ejs");
});

app.get("/home", (req, res) => {
    // localStorage.setItem(title[title.length-1], content[content.length-1]);
    res.render("partials/home.ejs", {title : title, content : content});
    // localStorage.getItem(title);
})

app.post("/writing", (req, res) => {
    title.push(req.body["title"]);
    res.render("partials/writing.ejs", { blogTitle : title[title.length-1]});
    console.log(title)
});

app.post("/submit", (req, res) => {
    content.push(req.body["content"]);
    localStorage.setItem(title[title.length-1], content[content.length-1]);
    res.render("partials/submission.ejs", { blogTitle : title[title.length-1], blogContent : content[content.length-1]});
    console.log(localStorage);
});

app.get("/about", (req, res) => {
    res.render("partials/about.ejs");
})

app.listen(port, () => {
    console.log(`Server running on port ${port}.`);
});

