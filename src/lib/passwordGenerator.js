/**
 * Генератор криптостойких паролей (Web Crypto API).
 */

const SETS = {
  lower: 'abcdefghijkmnopqrstuvwxyz',
  upper: 'ABCDEFGHJKLMNPQRSTUVWXYZ',
  digits: '23456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.?/',
};

/** Исключаем неоднозначные символы: l, I, 1, O, 0. */
const ALL = Object.values(SETS).join('');

function randomInt(max) {
  const limit = Math.floor(0x100000000 / max) * max;
  const buffer = new Uint32Array(1);
  let value;
  do {
    crypto.getRandomValues(buffer);
    value = buffer[0];
  } while (value >= limit);
  return value % max;
}

function pick(source) {
  return source[randomInt(source.length)];
}

/**
 * Случайный пароль, гарантированно содержащий все классы символов.
 * @param {number} length
 * @returns {string}
 */
export function generatePassword(length = 20) {
  const size = Math.min(Math.max(length, 8), 64);
  const required = [pick(SETS.lower), pick(SETS.upper), pick(SETS.digits), pick(SETS.symbols)];
  const rest = Array.from({ length: size - required.length }, () => pick(ALL));
  const chars = [...required, ...rest];

  // Перемешивание Фишера-Ята с криптостойким случайным источником.
  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join('');
}
