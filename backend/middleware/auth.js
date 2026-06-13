const jwt = require('jsonwebtoken');

module.exports = async function (req, res, next) {
  // 1. Token-ah headers-la irundhu edukkurom (Bearer format)
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  // 2. Token illana error
  if (!token) {
    return res.status(401).json({ error: 'No token, authorization denied' });
  }

  try {
    // 3. Secret key vachu verify panroam
    // Unga .env-la JWT_SECRET kandeepa irukanum
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 4. Decoded user data-va request-la yethurom
    req.user = decoded; 
    next(); 
  } catch (err) {
    res.status(401).json({ error: 'Token is not valid' });
  }
};