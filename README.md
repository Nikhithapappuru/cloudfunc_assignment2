# JWT Auth Assignment

This is a basic JWT-based authentication system built with Node.js.

It has 3 routes:

1. `/register` - Register a new user
2. `/login` - Login and get a JWT token
3. `/invoke` - Protected route that requires a valid JWT token

All routes use **query parameters** and can be tested using a browser.



## How to Run

1. Install [Node.js](https://nodejs.org/) if not installed.

2. Open this project folder (`jwt-auth`) in VS Code.

3. Open the integrated terminal in VS Code:

   - Menu: **Terminal → New Terminal**
   - Make sure the path ends with `jwt-auth`.

4. Install dependencies:

 
   npm install

5. Create a `.env` file in the project folder with the following:
       
       JWT_SECRET=my_super_secret_key_123
       PORT=3000

6. Start the server:

       node server.js

## How to Test in Browser

### Register:

http://localhost:3000/register?email=test@gmail.com&password=123


### Login:

http://localhost:3000/login?email=test@gmail.com&password=123 

Copy the token shown in the browser.

### Invoke (Protected Route):


http://localhost:3000/invoke?token=PASTE_TOKEN_HERE

## Project Structure

jwt_auth/
│── server.js
│── README.md
│── .gitignore
│── package.json
│── package-lock.json