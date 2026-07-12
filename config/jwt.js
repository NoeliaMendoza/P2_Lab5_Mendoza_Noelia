const jwt = require('jsonwebtoken');

//Funcion que recibe el objeto usuario
const generarToken = (usuario) => {
    //Funcion de jsonwebtoken (payload, jwt secreto, opciones)
    return jwt.sign(
        {
            id: usuario.id,
            nombre: usuario.nombre,
            rol: usuario.rol,
        },

        process.env.JWT_SECRET,
        {
            expiresIn: '1h',
        },
    );
};

module.exports = generarToken;
