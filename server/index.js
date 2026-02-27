const express = require('express');
const bodyParser = require('body-parser');
const corse = require('cors');
const { title, constrainedMemory } = require('node:process');
const app = express();
const port = process.env.PORT || 3000;

// dados simulados em memória 
let users = [

    {id: 1, username: 'aluno', password: 'senha123'}

];

let task = [

    {id: 1, title: 'Exemplo: estudar express', completed : false},
    {id: 2, title: 'Configurar SPA Básica', completed : false}

];

let nextTaskId = 3;

//midlewares
app.use(cors());
app.use(express.static(__dirname + '/public'));
app.use(bodyParser.json());

//rota de login
app.post('/login', (req, res) => {
 
    const {username, password} = req.body;
    const user = user.find(u => u.username === username && u.password === password);

    if(user){

        const token = Buffer.from(`${username} : ${password}`).toString('base64');
        return res.json({sucess:true, token});

    }

    return res.status(401).json({suces: false, message : 'Credenciais Inválidas'});

});


function auth(req, res, next){
    const authHeader =req.header['authorization'];

    if(!authHeader)
        return res.status(401).json({message: 'Token Ausente'});

    const token = authHeader.split('');

}

