const request = require('supertest');
const app = require('./app');

describe('Pruebas de la aplicación web', () => {

    test('Debe responder con estado 200', async () => {
        const response = await request(app).get('/');
        expect(response.status).toBe(200);
    });

    test('Debe mostrar Hola Mundo', async () => {
        const response = await request(app).get('/');
        expect(response.text).toBe('Hola Mundo');
    });

});