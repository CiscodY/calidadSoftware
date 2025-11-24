Backend simple con Express (simulado, sin persistencia):

Endpoints disponibles (POST):
- /auth/register    { email, password }
- /auth/login       { email, password }
- /card/recharge    { cardId, amount, userEmail }
- /bus/reserve      { userEmail, busId, seats }

Ejecutar:
  cd backend
  npm install
  npm run start
