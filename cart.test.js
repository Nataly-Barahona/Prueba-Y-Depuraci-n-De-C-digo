const {calculateTotal,applyDiscount}= require('./cart');

test('debe sumar correctamente 10,20,30', () => {
    expect(calculateTotal([10,20,30])).toBe(60);
});

test('debe sumar correctamente 5,5', () => {
    expect(calculateTotal([5,5])).toBe(10);
});
test('debe retornar 0 cuando el carrito está vacío', () => {
expect(calculateTotal([])).toBe(0);
});

test('debe retornar el mismo valor cuando hay un solo precio', () => {
    expect(calculateTotal([42])).toBe(42);
});

test('debe aplicar correctamente 10%', () => {
    expect(applyDiscount(100,10)).toBe(90);
});

test('debe aplicar correctamente 50%', () => {
    expect(applyDiscount(200,50)).toBe(100);
});
