const db = require('../db/fake-db');

exports.register = (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'email y password requeridos' });
  const exists = db.users.find(u => u.email === email);
  if (exists) return res.status(400).json({ message: 'El usuario ya existe' });
  const user = { id: db.users.length+1, email, password };
  db.users.push(user);
  res.json({ message: 'Usuario registrado exitosamente', user });
};

exports.login = (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'email y password requeridos' });
  const user = db.users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: 'Credenciales incorrectas' });
  res.json({ message: 'Login exitoso', user });
};
