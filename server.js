const express = require('express');

const app = express();

const greetings = [
    {'language': 'English', 'greeting': 'Hello'},
    {'language': 'French', 'greeting': 'Bonjour'},
    {'language': 'Arabic', 'greeting': 'As-salamu alaikum'},
    {'language': 'Indonesian', 'greeting': 'Selamat pagi'},
    {'language': 'Malay', 'greeting': 'Selamat siang'},
    {'language': 'Spanish', 'greeting': 'Hola'},
    {'language': 'Italian', 'greeting': 'Ciao'},
    {'language': 'German', 'greeting': 'Hallo'},
    {'language': 'Portuguese', 'greeting': 'Olá'},
    {'language': 'Dutch', 'greeting': 'Hallo'},
    {'language': 'Russian', 'greeting': 'Здравствуйте'},
    {'language': 'Japanese', 'greeting': 'こんにちは'},
    {'language': 'Korean', 'greeting': '안녕하세요'},
    {'language': 'Chinese', 'greeting': '你好'},
    {'language': 'Thai', 'greeting': 'สวัสดี'},
    {'language': 'Vietnamese', 'greeting': 'Xin chào'},
];

app.get('/', (req, res) => {
    const randomIndex = Math.floor(Math.random() * greetings.length);

    res.send(greetings[randomIndex]);
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});