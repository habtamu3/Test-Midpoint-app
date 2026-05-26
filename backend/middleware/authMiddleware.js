const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  // 👇 PUT IT HERE
  console.log('TOKEN:', req.headers.authorization);

  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, 'mysecretkey');
    req.user = decoded;

    console.log('DECODED USER:', decoded); // optional (very helpful)

    next();
  } catch (err) {
    console.log('TOKEN ERROR:', err.message); // debug
    return res.status(401).json({ message: 'Invalid token' });
  }
};

module.exports = authMiddleware;