const db = require('../db/fake-db');

exports.recharge = (req, res) => {
  const { cardId, amount, userEmail } = req.body;
  if (!cardId || !amount || !userEmail) return res.status(400).json({ message: 'cardId, amount y userEmail requeridos' });
  db.cards.push({ id: db.cards.length+1, cardId, amount, userEmail, date: new Date().toISOString() });
  res.json({ message: 'Recarga registrada', recharge: { cardId, amount } });
};
