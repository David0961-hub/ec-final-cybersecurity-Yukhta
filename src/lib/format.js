/**
 * Чистые функции форматирования без привязки к UI.
 */

/**
 * Склонение существительного после числительного.
 * @param {number} n
 * @param {[string, string, string]} forms — [1 яблоко, 2 яблока, 5 яблок]
 * @returns {string}
 */
export function pluralRu(n, forms) {
  const [one, few, many] = forms;
  const value = Math.abs(Math.round(n));
  const mod10 = value % 10;
  const mod100 = value % 100;

  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
  return many;
}

const SECOND = 1;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const MONTH = 30 * DAY;
const YEAR = 365 * DAY;
const THOUSAND_YEARS = 1000 * YEAR;
const MILLION_YEARS = 1e6 * YEAR;
const BILLION_YEARS = 1e9 * YEAR;
const AGE_OF_UNIVERSE = 13.8e9 * YEAR;

/**
 * Человекочитаемая длительность подбора пароля.
 * @param {number} seconds
 * @returns {string}
 */
export function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return 'мгновенно';
  if (seconds < 1) return 'меньше секунды';
  if (seconds >= AGE_OF_UNIVERSE) return 'больше возраста Вселенной';

  const pick = (unit, forms) => {
    const value = Math.round(seconds / unit);
    return `${value.toLocaleString('ru-RU')} ${pluralRu(value, forms)}`;
  };

  if (seconds < MINUTE) return pick(SECOND, ['секунду', 'секунды', 'секунд']);
  if (seconds < HOUR) return pick(MINUTE, ['минуту', 'минуты', 'минут']);
  if (seconds < DAY) return pick(HOUR, ['час', 'часа', 'часов']);
  if (seconds < MONTH) return pick(DAY, ['день', 'дня', 'дней']);
  if (seconds < YEAR) return pick(MONTH, ['месяц', 'месяца', 'месяцев']);
  if (seconds < THOUSAND_YEARS) return pick(YEAR, ['год', 'года', 'лет']);
  if (seconds < MILLION_YEARS) return pick(THOUSAND_YEARS, ['тысячу лет', 'тысячи лет', 'тысяч лет']);
  if (seconds < BILLION_YEARS) return pick(MILLION_YEARS, ['миллион лет', 'миллиона лет', 'миллионов лет']);
  return pick(BILLION_YEARS, ['миллиард лет', 'миллиарда лет', 'миллиардов лет']);
}
