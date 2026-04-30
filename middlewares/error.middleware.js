app.use((_req, res) => {
    res.status(404).json({ message: 'Ruta no encontrada' });
});

app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(err.status || 500).json({
        message: err.message || 'Error interno del servidor',
    });
});