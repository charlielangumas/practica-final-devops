const obtenerSaludo = require('./saludo');

test('Debe retornar Hola Mundo', () => {
    expect(obtenerSaludo()).toBe('Hola Mundo');
});