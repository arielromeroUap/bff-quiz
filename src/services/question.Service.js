const apiClient = require('./apiClient');

const responseCodeMap = {
	1: { statusCode: 404, message: 'No hay suficientes preguntas para la consulta solicitada.' },
	2: { statusCode: 400, message: 'Los parámetros enviados no son válidos.' },
	3: { statusCode: 404, message: 'El token de sesión no existe.' },
	4: { statusCode: 409, message: 'El token de sesión no tiene más preguntas disponibles.' },
	5: { statusCode: 429, message: 'Se superó el límite de solicitudes permitido por la API externa.' },
};

const getQuestions = async (params = {}) => {
	try {
		const response = await apiClient.get('/api.php', { params });
		const data = response.data || {};

		const code = Number(data.response_code ?? 0);
		if (code !== 0) {
			const mapped = responseCodeMap[code] || { statusCode: 502, message: 'La API externa devolvió un código de error no esperado.' };
			const err = new Error(mapped.message);
			err.statusCode = mapped.statusCode;
			err.response_code = code;
			throw err;
		}

		const results = Array.isArray(data.results) ? data.results : [];
		return results;
	} catch (err) {
		// Axios error with response
		if (err.response) {
			const e = new Error('Error al comunicarse con la API externa');
			e.statusCode = err.response.status || 502;
			throw e;
		}

		// Request made but no response
		if (err.request) {
			const e = new Error('La API externa no está disponible. Intente más tarde.');
			e.statusCode = 503;
			throw e;
		}

		throw err;
	}
};

module.exports = { getQuestions };