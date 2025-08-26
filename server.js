const express = require('express');
const app = express();

const collectibles = [
    { name1: 'shiny ball', price: 5.95 },
    { name1: 'autographed picture of a dog', price: 10 },
    { name1: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
];

const shoes = [
    { name: "Birkenstocks", price: 50, type: "sandal" },
    { name: "Air Jordans", price: 500, type: "sneaker" },
    { name: "Air Mahomeses", price: 501, type: "sneaker" },
    { name: "Utility Boots", price: 20, type: "boot" },
    { name: "Velcro Sandals", price: 15, type: "sandal" },
    { name: "Jet Boots", price: 1000, type: "boot" },
    { name: "Fifty-Inch Heels", price: 175, type: "heel" }
];


// 1. Be Polite, Greet the User
app.get('/greeting/:name2', (req, res) => {
    res.send(`Hello there, ${req.params.name2}!`);
});
//URL: http://localhost:3000/greeting/Mel

//2. Rolling the Dice
app.get('/roll/:number', (req, res) => {
    const number = parseInt(req.params.number, 16);
    if (isNaN(number)) {
        return res.send("You must specify a number");
    }
    res.send(`You rolled a ${req.params.number}!`);
})
//URL: http://localhost:3000/roll/10

//3. I Want THAT One!
app.get('/collectibles/:index', (req, res) => {
    const index = parseInt(req.params.index, 3)
    if (isNaN(index) || index < 0 || index >= collectibles.length) {
        return res.send('The item is not in stock. Chck back soon');
    }
    const item = collectibles[index];
    res.send(`So, you want a ${item.name1}? for ${item.price}, it can be yours!`);
})

//4. Filter Shoes by Query Parameters
app.get('/shoes', (req, res) => {
    let results = shoes;

    const minPrice = parseFloat(req.query['min-price']);
    const maxPrice = parseFloat(req.query['max-price']);
    const type = req.query.type;

    if (!isNaN(minPrice)) {
        results = results.filter(shoe => shoe.price >= minPrice);
    }
    if (!isNaN(maxPrice)) {
        results = results.filter(shoe => shoe.price <= maxPrice);
    }
    if (type) {
        results = results.filter(shoe => shoe.type.toLowerCase() === String(type).toLowerCase());
    }
    res.send(results);
})
//URL: http://localhost:3000/shoes

//Listerner
app.listen(3000, () => {
    console.log('Listening on port 3000');
});