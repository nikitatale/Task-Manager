

const jwt = require("jsonwebtoken");


function generateToken(id, rememberMe) {

  const expiresIn = rememberMe ? process.env.JWT_EXPIRES_REMEMBER : process.env.JWT_EXPIRES;

  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn });

}

module.exports = generateToken;
