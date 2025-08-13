| HTTP Method | Controller Function | Response Status | URI         | Use Case                                     |
|-------------|---------------------|-----------------|-------------|----------------------------------------------|
| POST        | createTrack         | 201 Created / 500 Internal Server Error | `/tracks`         | Create a new track in the database           |
| GET         | getTracks           | 200 OK / 204 No Content / 500 Internal Server Error | `/tracks`         | List all tracks                          |
| GET         | showTrack           | 200 OK / 404 Not Found / 500 Internal Server Error | `/tracks/:id`      | Get a specific track by its ID          |
| PUT         | updateTrack         | 200 OK / 404 Not Found / 500 Internal Server Error | `/tracks/:id`      | Update an existing track by its ID           |
| DELETE      | deleteTrack         | 200 OK / 404 Not Found / 500 Internal Server Error | `/tracks/:id`      | Delete an existing track by its ID           |
