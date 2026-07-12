const express = require('express');
const router = express.Router();
const conexion = require('../database/conexion');

const authentication = require('../middlewares/authentication');
const authorization = require('../middlewares/authorization');

// Listar productos - ADMIN y USER
router.get('/', authentication, authorization('ADMIN', 'USER'), async (req, res) => {
    try {
        const resultado = await conexion.query('SELECT * FROM productos ORDER BY id;');
        res.status(200).json(resultado.rows);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

router.get('/:id', authentication, authorization('ADMIN', 'USER'), async (req, res) => {
    try {
        const { id } = req.params;
        const resultado = await conexion.query('SELECT * FROM productos WHERE id = $1;', [id]);
        if (resultado.rows.length === 0) {
            return res.status(404).json({ mensaje: 'Producto no encontrado.' });
        }
        res.status(200).json(resultado.rows[0]);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error interno del servidor.' });
    }
});
// Crear producto - solo ADMIN
router.post('/', authentication, authorization('ADMIN'), async (req, res) => {
    try {
        const { nombre, descripcion, precio, stock, imagen } = req.body;

        if (!nombre || !precio || !stock) {
            return res.status(400).json({
                mensaje: 'Nombre, precio y stock son obligatorios.',
            });
        }

        const consulta = `
                INSERT INTO productos (nombre, descripcion, precio, stock, imagen)
                VALUES ($1, $2, $3, $4, $5)
                RETURNING *;
            `;

        const resultado = await conexion.query(consulta, [
            nombre,
            descripcion,
            precio,
            stock,
            imagen,
        ]);

        res.status(201).json({
            mensaje: 'Producto creado correctamente.',
            producto: resultado.rows[0],
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error interno del servidor.' });
    }
});

// Editar producto - solo ADMIN
router.put('/:id', authentication, authorization('ADMIN'), async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion, precio, stock, imagen } = req.body;

        const consulta = `
                UPDATE productos
                SET nombre = $1, descripcion = $2, precio = $3, stock = $4, imagen = $5
                WHERE id = $6
                RETURNING *;
            `;

        const resultado = await conexion.query(consulta, [
            nombre,
            descripcion,
            precio,
            stock,
            imagen,
            id,
        ]);

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado.',
            });
        }

        res.status(200).json({
            mensaje: 'Producto actualizado correctamente.',
            producto: resultado.rows[0],
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error interno del servidor.' });
    }
});

// Eliminar producto - solo ADMIN
router.delete('/:id', authentication, authorization('ADMIN'), async (req, res) => {
    try {
        const { id } = req.params;

        const consulta = `
                DELETE FROM productos
                WHERE id = $1
                RETURNING *;
            `;

        const resultado = await conexion.query(consulta, [id]);

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado.',
            });
        }

        res.status(200).json({
            mensaje: 'Producto eliminado correctamente.',
            producto: resultado.rows[0],
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error interno del servidor.' });
    }
});

module.exports = router;
