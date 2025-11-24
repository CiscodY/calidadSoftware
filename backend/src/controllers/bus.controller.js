const db = require('../db/fake-db');

exports.reserve = (req, res) => {
  const { userEmail, busId, seats } = req.body;
  if (!userEmail || !busId || !seats) return res.status(400).json({ message: 'userEmail, busId y seats requeridos' });
  const reservation = { id: db.busReservations.length+1, userEmail, busId, seats, date: new Date().toISOString() };
  db.busReservations.push(reservation);
  res.json({ message: 'Reserva registrada', reservation });
};
