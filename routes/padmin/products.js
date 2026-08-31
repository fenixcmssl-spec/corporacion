const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Middleware de seguridad: Asegura que la petición pertenece a una tienda
// En producción, extraerás esto del token de sesión (JWT) del cliente logueado
const requireStoreAuth = (req, res, next) => {
    // Simulamos leer el storeId de las cabeceras o sesión
    const storeId = req.headers['x-store-id']; 
    
    if (!storeId) {
        return res.status(403).json({ error: "Acceso denegado. No se identificó la tienda." });
    }
    
    req.storeId = storeId;
    next();
};

// GET: Obtener el catálogo de productos de ESTA tienda
router.get('/', requireStoreAuth, async (req, res) => {
    try {
        const products = await prisma.product.findMany({
            where: { storeId: req.storeId } // Regla Multi-tenant
        });
        res.json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al cargar el inventario" });
    }
});

// POST: Crear un nuevo producto para ESTA tienda
router.post('/', requireStoreAuth, async (req, res) => {
    const { name, description, price, stock } = req.body;
    
    try {
        const newProduct = await prisma.product.create({
            data: {
                name,
                description,
                price: parseFloat(price),
                stock: parseInt(stock),
                storeId: req.storeId // Regla Multi-tenant
            }
        });
        res.json(newProduct);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al crear el producto" });
    }
});

module.exports = router;
