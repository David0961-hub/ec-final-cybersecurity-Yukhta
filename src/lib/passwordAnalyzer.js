/**
 * Ядро анализатора надёжности пароля.
 * Чистые функции: никакого доступа к DOM и состоянию React.
 */

import { formatDuration } from './format.js';

/** Скорость перебора: офлайн-атака по украденным хешам (быстрые GPU-фермы). */
export const OFFLINE_RATE = 1e10;
/** Скорость перебора: онлайн-атака с контролем частоты попыток. */
export const ONLINE_RATE = 100;

/** Максимум учитываемой длины — защита от переполнения при экстремально длинных вводах. */
const MAX_ANALYZED_LENGTH = 128;

const DICTIONARY = new Set([
  'password', 'passw0rd', 'letmein', 'welcome', 'login', 'admin', 'root',
  'qwerty', 'asdfgh', 'zxcvbn', 'iloveyou', 'monkey', 'dragon', 'master',
  'sunshine', 'princess', 'football', 'baseball', 'superman', 'batman',
  'trustno1', 'starwars', 'freedom', 'shadow', 'michael', 'hunter',
  'ranger', 'soccer', 'harley', 'secret', 'abcdef', 'abcd',
  '1234', '12345', '123456', '1234567', '12345678', '111111', '000000',
]);

const SEQUENCES = [
  'abcdefghijklmnopqrstuvwxyz',
  '0123456789',
  'qwertyuiop',
  'asdfghjkl',
  'zxcvbnm',
];

export const CRITERIA = [
  { id: 'length', label: 'Длина — минимум 12 символов', test: (p) => p.length >= 12 },
  { id: 'case', label: 'Строчные и заглавные буквы', test: (p) => /[a-zа-яё]/.test(p) && /[A-ZА-ЯЁ]/.test(p) },
  { id: 'digit', label: 'Хотя бы одна цифра', test: (p) => /\d/.test(p) },
  { id: 'symbol', label: 'Хотя бы один спецсимвол', test: (p) => /[^\p{L}\p{N}]/u.test(p) },
  { id: 'patterns', label: 'Нет словарных слов и последовательностей', test: (p) => !findPatterns(p).length },
];

const LEVELS = [
  { max: 24, key: 'very-weak', label: 'Очень слабый' },
  { max: 44, key: 'weak', label: 'Слабый' },
  { max: 64, key: 'fair', label: 'Средний' },
  { max: 84, key: 'strong', label: 'Хороший' },
  { max: 100, key: 'excellent', label: 'Очень надёжный' },
];

/**
 * Найденные слабые паттерны: повторы, восходящие последовательности, слова из словаря.
 * @param {string} password
 * @returns {string[]} — человекочитаемые описания
 */
export function findPatterns(password) {
  const found = [];
  const lower = password.toLowerCase();

  for (const word of DICTIONARY) {
    if (word.length >= 4 && lower.includes(word)) {
      found.push(`словарное слово или типовой пароль («${word}»)`);
      break;
    }
  }

  if (/(.)\1{2,}/.test(password)) {
    found.push('три и более одинаковых символа подряд');
  }

  const repeatedBlock = password.match(/(.{3,8}?)\1{2,}/);
  if (repeatedBlock) {
    found.push(`повторяющийся блок («${repeatedBlock[1]}»)`);
  }

  for (const sequence of SEQUENCES) {
    const reversed = [...sequence].reverse().join('');
    for (let i = 0; i <= sequence.length - 3; i += 1) {
      const chunk = sequence.slice(i, i + 3);
      const backChunk = reversed.slice(i, i + 3);
      if (lower.includes(chunk)) {
        found.push(`восходящая последовательность («${chunk}»)`);
        break;
      }
      if (lower.includes(backChunk)) {
        found.push(`обратная последовательность («${backChunk}»)`);
        break;
      }
    }
  }

  return [...new Set(found)];
}

/** Размер алфавита, реально использованного в пароле. */
function estimatePool(password) {
  let pool = 0;
  if (/[a-z]/.test(password)) pool += 26;
  if (/[A-Z]/.test(password)) pool += 26;
  if (/[а-яё]/.test(password)) pool += 33;
  if (/[А-ЯЁ]/.test(password)) pool += 33;
  if (/\d/.test(password)) pool += 10;
  if (/[^\p{L}\p{N}]/u.test(password)) pool += 33;
  return Math.max(pool, 1);
}

/**
 * Оценка надёжности пароля: баллы, энтропия, время подбора и рекомендации.
 * @param {string} rawPassword
 */
export function analyzePassword(rawPassword) {
  const password = typeof rawPassword === 'string' ? rawPassword : '';
  const isEmpty = password.length === 0;
  const sample = password.slice(0, MAX_ANALYZED_LENGTH);

  const classes = {
    lower: /[a-zа-яё]/.test(sample),
    upper: /[A-ZА-ЯЁ]/.test(sample),
    digit: /\d/.test(sample),
    symbol: /[^\p{L}\p{N}]/u.test(sample),
  };
  const classCount = Object.values(classes).filter(Boolean).length;

  const pool = estimatePool(sample);
  const entropy = sample.length > 0 ? Math.min(sample.length * Math.log2(pool), 900) : 0;
  const patterns = findPatterns(sample);

  const uniqueRatio = sample.length > 0 ? new Set(sample).size / sample.length : 0;
  const lengthPart = Math.min(Math.max((sample.length - 7) / 9, 0), 1) * 45;
  const varietyPart = (classCount / 4) * 35;
  const uniquenessPart = uniqueRatio * 20;
  const penalty = (patterns.length > 0 ? 25 : 0) + (sample.length > 0 && uniqueRatio < 0.5 ? 10 : 0);

  const score = isEmpty
    ? 0
    : Math.max(0, Math.min(100, Math.round(lengthPart + varietyPart + uniquenessPart - penalty)));

  const level = LEVELS.find((item) => score <= item.max) ?? LEVELS[LEVELS.length - 1];

  const criteria = CRITERIA.map(({ id, label, test }) => ({
    id,
    label,
    passed: !isEmpty && test(sample),
  }));

  return {
    isEmpty,
    score,
    level: level.key,
    levelLabel: level.label,
    length: password.length,
    classes,
    classCount,
    pool,
    entropy: Math.round(entropy),
    patterns,
    criteria,
    failed: criteria.filter((item) => !item.passed),
    suggestions: buildSuggestions(sample, classes, patterns),
    crackTime: {
      offline: formatDuration(Math.pow(2, Math.max(entropy - 1, 0)) / OFFLINE_RATE),
      online: formatDuration(Math.pow(2, Math.max(entropy - 1, 0)) / ONLINE_RATE),
    },
  };
}

/** Конкретные рекомендации по усилению — от самого эффективного шага к менее значимым. */
function buildSuggestions(password, classes, patterns) {
  const suggestions = [];

  if (password.length < 12) {
    suggestions.push(
      `Увеличьте длину до 12 и более символов: сейчас ${password.length}. Каждый лишний символ добавляет около ${Math.round(Math.log2(estimatePool(password)))} бит энтропии.`,
    );
  }
  if (!classes.upper || !classes.lower) {
    suggestions.push('Используйте буквы в двух регистрах — например, «Cyber» вместо «cyber».');
  }
  if (!classes.digit) {
    suggestions.push('Добавьте хотя бы одну цифру, но не ставьте её в предсказуемое место («Passw0rd!» — это тоже слабо).');
  }
  if (!classes.symbol) {
    suggestions.push('Добавьте спецсимвол (!, @, #, %, &, *), это резко расширяет алфавит перебора.');
  }
  if (patterns.length > 0) {
    suggestions.push(`Уберите предсказуемые элементы: ${patterns.join('; ')}.`);
  }
  if (password.length >= 12 && !suggestions.length) {
    suggestions.push('Пароль выглядит надёжным. Для полной защиты включите двухфакторную аутентификацию и храните секреты в менеджере паролей.');
  }
  if (password.length >= 12 && suggestions.length > 0) {
    suggestions.push('Рассмотрите парольную фразу из 4–5 случайных слов — она и длиннее, и легче запоминается.');
  }

  return suggestions;
}
