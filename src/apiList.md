Auth Router
post /signup
post /login
post /logout

Profile Router
GET /profile/view
Patch /profile/edit
patch /profile/password

conection request router
post /request/send/interseted/:userId
post /request/send/ignored/:userId
post /request/review/accepted/:requestId
post /request/review/rejected/:requestId


users router
GET /connections
GET request/recieved
GET /feed - profiles of other users