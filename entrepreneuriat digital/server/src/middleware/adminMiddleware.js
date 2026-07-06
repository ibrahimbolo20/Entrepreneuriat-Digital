const adminOnly = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ 
      message: "Accès administrateur requis. Vous devez être connecté en tant qu'admin." 
    });
  }
  next();
};

module.exports = { adminOnly };
