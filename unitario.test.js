const {
    multiplicarTresNumeros,
    dividir,
    celsiusFahrenheit,
    fahrenheitCelsius,
    calcularMedia,
    contarCaracteres,
    calculadora,
} = require('./index.js');

// 1
describe("Exercício 1: multiplicarTresNumeros", () => {
    it("deve retornar 24 para a entrada (2, 3, 4)", () => {
        expect(multiplicarTresNumeros(2, 3, 4)).toBe(24);
    });
    it("deve retornar 10 para a entrada (1, 5, 2)", () => {
        expect(multiplicarTresNumeros(1, 5, 2)).toBe(10);
    });
    it("deve retornar 0 quando um dos números for 0 (1, 0, 3)", () => {
        expect(multiplicarTresNumeros(1, 0, 3)).toBe(0);
    });
    it("deve funcionar com números negativos", () => {
        expect(multiplicarTresNumeros(-2, 3, 4)).toBe(-24);
        expect(multiplicarTresNumeros(-1, -5, 2)).toBe(10);
    });
});

// 2
describe("Exercício 2: dividir", () => {
    it("deve retornar 5 para a divisão de 10 por 2", () => {
        expect(dividir(10, 2)).toBe(5);
    });
    it('deve retornar "Não é possível dividir por 0" quando o divisor é 0', () => {
        expect(dividir(7, 0)).toBe("Não é possível dividir por 0");
    });
    it("deve lidar com divisões que resultam em número decimal", () => {
        expect(dividir(10, 3)).toBeCloseTo(3.33333); // Usa toBeCloseTo para precisão de ponto flutuante
    });
    it("deve funcionar com números negativos", () => {
        expect(dividir(-10, 2)).toBe(-5);
        expect(dividir(10, -2)).toBe(-5);
        expect(dividir(-10, -2)).toBe(5);
    });
});

// 3
describe("Exercício 3: Conversão de Temperatura", () => {
    describe("celsiusFahrenheit", () => {
        it("deve converter 0°C para 32°F", () => {
            expect(celsiusFahrenheit(0)).toBe(32);
        });
        it("deve converter 10°C para 50°F", () => {
            expect(celsiusFahrenheit(10)).toBe(50);
        });
        it("deve converter 100°C para 212°F (ponto de ebulição da água)", () => {
            expect(celsiusFahrenheit(100)).toBe(212);
        });
    });

    describe("fahrenheitCelsius", () => {
        it("deve converter 32°F para 0°C", () => {
            expect(fahrenheitCelsius(32)).toBe(0);
        });
        it("deve converter 50°F para 10°C", () => {
            expect(fahrenheitCelsius(50)).toBe(10);
        });
        it("deve converter 212°F para 100°C (ponto de ebulição da água)", () => {
            expect(fahrenheitCelsius(212)).toBe(100);
        });
        it("deve converter -40°F para -40°C", () => {
            expect(fahrenheitCelsius(-40)).toBe(-40);
        });
    });

    it("deve ser capaz de converter Celsius para Fahrenheit e voltar a Celsius com precisão", () => {
        const tempC = 25;
        const tempF = celsiusFahrenheit(tempC);
        const tempC_volta = fahrenheitCelsius(tempF);
        expect(tempC_volta).toBeCloseTo(tempC);
    });
});

// 4: 
describe("Exercício 4: calcularMedia", () => {
    it("deve retornar 4 para a média de (3, 4, 5)", () => {
        expect(calcularMedia(3, 4, 5)).toBe(4);
    });
    it("deve retornar 20 para a média de (10, 20, 30)", () => {
        expect(calcularMedia(10, 20, 30)).toBe(20);
    });
    it("deve lidar com números decimais no resultado", () => {
        expect(calcularMedia(1, 1, 1)).toBe(1);
        expect(calcularMedia(1, 2, 3)).toBe(2);
        expect(calcularMedia(1, 1, 2)).toBeCloseTo(1.33333);
    });
    it("deve funcionar com números negativos", () => {
        expect(calcularMedia(-10, 10, 0)).toBe(0);
        expect(calcularMedia(-5, -1, 0)).toBeCloseTo(-2);
    });
});

// 5
describe("Exercício 5: contarCaracteres", () => {
    it('deve retornar 5 para a string "hello"', () => {
        expect(contarCaracteres("hello")).toBe(5);
    });
    it('deve retornar 5 para a string "12345"', () => {
        expect(contarCaracteres("12345")).toBe(5);
    });
    it("deve retornar 0 para uma string vazia", () => {
        expect(contarCaracteres("")).toBe(0);
    });
    it("deve contar espaços e caracteres especiais", () => {
        expect(contarCaracteres("olá mundo!")).toBe(10); // 'o', 'l', 'á', ' ', 'm', 'u', 'n', 'd', 'o', '!'
    });
});

// 6
describe("Exercício 6: calculadora", () => {

    it('deve retornar 6 para a operação 4 + 2', () => {
        expect(calculadora(4, 2, "+")).toBe(6);
    });

    it('deve retornar 2 para a operação 4 - 2', () => {
        expect(calculadora(4, 2, "-")).toBe(2);
    });

    it('deve retornar 8 para a operação 4 * 2', () => {
        expect(calculadora(4, 2, "*")).toBe(8);
    });

    it('deve retornar 2 para a operação 4 / 2', () => {
        expect(calculadora(4, 2, "/")).toBe(2);
    });
    it('deve retornar "Não é possível dividir por 0" para a divisão por 0', () => {
        expect(calculadora(4, 0, "/")).toBe("Não é possível dividir por 0");
    });

    it('deve retornar "Operador inválido" para um operador desconhecido', () => {
        expect(calculadora(4, 2, "%")).toBe("Operador inválido");
    });

    it('deve lidar com números negativos na soma', () => {
        expect(calculadora(-5, 3, "+")).toBe(-2);
    });
    it('deve lidar com números negativos na subtração', () => {
        expect(calculadora(5, -3, "-")).toBe(8);
    });
});

