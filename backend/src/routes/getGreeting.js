const GREETINGS = [
  "Hola mundo!",
  "Hector6362 bievenido aqui!",
  "Esta es mi primera ruta en docker con nodejs",
];

module.exports = async (req, res) => {
    res.send({
        greeting: GREETINGS[Math.floor(Math.random() * GREETINGS.length)],
    });
};
