const validateQuestionParams = (req, res, next) => {
    // Valores por defecto 
    const { amount = 10 } = req.query;
    
    // Intentamos convertirlo a un número entero
    const parsedAmount = parseInt(amount, 10);

    // Validamos: ¿Es un NaN (Not a Number)? ¿Es menor a 1? 
    if (isNaN(parsedAmount) || parsedAmount < 1 || parsedAmount > 50) {
        // Detenemos la petición aquí mismo y devolvemos un error 400 (Bad Request)
        return res.status(400).json({
            success: false,
            message: "El parámetro 'amount' es inválido. Debe ser un número entero entre 1 y 50."
        });
    }

    //Sobrescribimos el valor en la petición con el número limpio
    // el controlador recibe un número real, no un texto como "10"
    req.query.amount = parsedAmount;

    next(); // Si todo está bien, pasamos al controlador
};

module.exports = { validateQuestionParams };