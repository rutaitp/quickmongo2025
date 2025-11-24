//Set up a server
let express = require('express');
let app = express();

//Serve a public folder
app.use(express.static('public'));
app.use(express.json()); //parse the data

//Start a server
let port = 3000;
app.listen(port, () => {
  console.log(`Server is listening on localhost: ${port}`);
});

/*DATABASE */
const { Database } = require('quickmongo');
const db = new Database(process.env.MONGODB_URI);

db.on('ready', () => {
  console.log('Connected to the database');
});
db.connect();

//ROUTES
app.get('/messages', (request, response) => {
  //get data from the db
  db.get('messages')
  .then(data => {
    console.log(data);
    let messages = data;
    let messagesData = {
      data: messages
    }
    response.json(messagesData);
  })
});

app.post('/new-message', (request, response) => {
  // console.log(request.body);
  let messageData = request.body;
  console.log(messageData);

  //push to the db using quickmongo
  db.push('messages', messageData);

  //Send the message back to the client
  let messageObject = {
    task: "success",
    message: messageData
  }

  response.json(messageObject)
});
