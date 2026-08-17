import { UNIT_PRICE } from './constants';

export const numWord = (number: number, words: string[]) => {
    const value = Math.abs(number) % 100;
    const num = value % 10;
    if (value > 10 && value < 20) return words[2];
    if (num > 1 && num < 5) return words[1];
    if (num === 1) return words[0];
    return words[2];
};

export const numWordProductToString = (number: number) => {
    const num = Math.round(number);
    const world = numWord(num, ['товар', 'товара', 'товаров']);
    return `${num} ${world}`;
};

const stringClear = (str: string) => str.replace(/\s/g, '');

const replaceWithPoint = (str: string) => str.replace(',', '.');

const roundNumber = (num: number) => +num.toFixed(2);

export const priceToLocale = (price: string | number) => {
    let num = 0;
    if (!price) return `${num} ${UNIT_PRICE}`;
    if (typeof price === 'string') {
        const res = parseFloat(String(stringClear(price)));
        num = roundNumber(res);
    } else {
        num = roundNumber(price);
    }
    const str = `${num.toLocaleString('ru')} ${UNIT_PRICE}`;
    return replaceWithPoint(str);
};
