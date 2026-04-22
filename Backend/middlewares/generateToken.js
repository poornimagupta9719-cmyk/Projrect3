const jwt = require('jsonwebtoken');

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      isAdmin:user.isAdmin,
      email: user.emailId
    },
    process.env.SECRET,
    {
      expiresIn: "1d"
    }
  );
};

module.exports = generateToken;