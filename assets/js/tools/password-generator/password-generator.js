/* ========================================================================
   MonkeyTactics.com — Password Generator logic
   Pure functions, fully unit-testable. No DOM access here.
   ======================================================================== */

const CHARSETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  digits: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{}|;:,.<>?"
};

const COMMON_WORDS = Object.freeze((
  "acorn actor airfield almond anchor animal apple apron archer arrow artist " +
  "autumn badge baker bamboo banana basket beach beacon berry bicycle bird " +
  "blanket blossom blue boat bottle branch brave breeze bridge brook button " +
  "cabin cactus candle canyon captain castle cedar cherry circle cloud clover " +
  "coast comet coral cotton creek cricket crown crystal daisy dancer dawn " +
  "desert diamond dolphin dragon dream eagle earth ember engine falcon feather " +
  "field firefly flame flower forest fox frost garden giant ginger glacier " +
  "globe grape green guitar harbor hazel heron hill honey horse island ivory " +
  "jacket jasmine jewel journey jungle kettle kiwi lantern lemon lighthouse " +
  "lilac lion lotus maple meadow melon meteor mint mirror monkey moon mountain " +
  "mouse muffin mushroom ocean olive orange orchid otter owl panda paper peach " +
  "pearl pebble pepper phoenix piano pine planet plum pocket pond poppy pumpkin " +
  "rabbit rainbow raven river robin rocket rose sail salmon shadow shell silver " +
  "sky sparrow spice spring star stone storm summit sunflower sunset tiger " +
  "timber train tulip turtle valley velvet violet walnut waterfall wave whale " +
  "willow wind winter wolf woodland zebra"
).split(" "));

const OFFENSIVE_WORDS = new Set([
  "arse", "ass", "bastard", "bitch", "bollock", "crap", "damn", "dick",
  "fuck", "hell", "penis", "piss", "prick", "shit", "slut", "vagina", "whore"
]);

const dictionaryCache = new Map();
const DICTIONARY_BASE = "/assets/data/words/";
const DICTIONARY_SUFFIX = ".enable-v1.txt.gz";

/**
 * Generate a random password using crypto.getRandomValues.
 * @param {object} options
 * @param {number} options.length      - password length (min 4, max 2048)
 * @param {boolean} options.uppercase   - include uppercase letters
 * @param {boolean} options.lowercase   - include lowercase letters
 * @param {boolean} options.digits     - include digits
 * @param {boolean} options.symbols     - include symbols
 * @param {number} options.minDigits    - minimum digit count (1–10 when enabled)
 * @param {number} options.minSymbols   - minimum symbol count (1–10 when enabled)
 * @param {boolean} options.excludeAmbiguous - exclude ambiguous chars like l, 1, I, O, 0
 * @param {boolean} options.noDuplicates - prevent repeated characters
 * @param {string} options.word          - include this contiguous word
 * @param {string} options.beginsWith    - begin the password with this text
 * @param {string} options.endsWith      - end the password with this text
 * @returns {string} generated password
 * @throws {Error} if no character sets are selected
 */
export function generatePassword(options) {
  return generatePasswordDetails(options).password;
}

function isSequence(a, b, c) {
  if (!a || !b || !c) return false;
  const triple = (a + b + c).toLowerCase();
  if (!/^(?:[a-z]{3}|\d{3})$/.test(triple)) return false;
  const step = triple.charCodeAt(1) - triple.charCodeAt(0);
  return Math.abs(step) === 1 && triple.charCodeAt(2) - triple.charCodeAt(1) === step;
}

function fitsAt(chars, i, c, rules) {
  if (rules.noAdjacent && (chars[i - 1] === c || chars[i + 1] === c)) return false;
  return !rules.noSequences || !(
    isSequence(chars[i - 2], chars[i - 1], c) ||
    isSequence(chars[i - 1], c, chars[i + 1]) ||
    isSequence(c, chars[i + 1], chars[i + 2])
  );
}

function preparePolicy(options) {
  const length = Math.min(2048, Math.max(4, Number(options.length ?? 16)));
  const min = Number(options.minLength ?? 4);
  const max = Number(options.maxLength ?? 2048);
  if (![length, min, max].every(Number.isInteger) || min < 4 || max > 2048 || min > max)
    throw new Error("Choose a valid minimum and maximum between 4 and 2,048.");
  if (length < min || length > max) throw new Error('Choose a password length between ' + min + ' and ' + max + '.');

  const prefix = options.beginsWith || "";
  const suffix = options.endsWith || "";
  const word = (options.word || "").trim();
  const fixed = prefix + word + suffix;
  const excluded = new Set((options.excluded || "") + (options.excludeAmbiguous ? "Il1O0" : ""));
  const symbols = options.allowedSymbols || CHARSETS.symbols;
  if (options.symbols && /[^\x21-\x7e]|[a-z0-9]/i.test(symbols))
    throw new Error("Use only punctuation in Allowed symbols.");
  const sets = [
    ["uppercase", options.uppercase !== false, CHARSETS.uppercase, options.minUpper],
    ["lowercase", options.lowercase !== false, CHARSETS.lowercase, options.minLower],
    ["digits", options.digits !== false, CHARSETS.digits, options.minDigits],
    ["symbols", options.symbols, symbols, options.minSymbols]
  ].filter(([, enabled]) => enabled).map(([name, , chars, count]) => {
    const pool = [...new Set(chars)].filter(c => !excluded.has(c));
    if (!pool.length) throw new Error("No " + name + " characters remain. Check your exclusions.");
    const minimum = Number(count ?? 1);
    if (!Number.isInteger(minimum) || minimum < 1 || minimum > 2048)
      throw new Error("Enter a valid minimum for " + name + ".");
    const needed = Math.max(0, minimum - [...fixed].filter(c => pool.includes(c)).length);
    if (options.noDuplicates && minimum > pool.length) throw new Error("Not enough unique " + name + " characters.");
    return { name, pool, minimum, needed };
  });
  if (!sets.length) throw new Error("Select at least one character set.");
  const pool = sets.flatMap(set => set.pool);
  if ([...fixed].some(c => !pool.includes(c)))
    throw new Error("The prefix, suffix or word contains a character outside the allowed set.");
  if (options.noDuplicates && (new Set(fixed).size !== fixed.length || length > pool.length))
    throw new Error("Remove duplicate fixed characters or choose a length up to " + pool.length + ".");
  const required = fixed.length + sets.reduce((sum, set) => sum + set.needed, 0);
  if (required > length) throw new Error("These settings require at least " + required + " characters.");
  for (const part of [prefix, word, suffix]) {
    if ([...part].some((c, i) => !fitsAt(part, i, c, options)))
      throw new Error("A repeat or sequence in your fixed text conflicts with the policy.");
  }
  if (options.startLetter && (prefix ? !/^[a-z]/i.test(prefix) : !pool.some(c => /[a-z]/i.test(c))))
    throw new Error("Enable letters and use a prefix that starts with a letter.");
  return { length, min, max, pool, sets, prefix, suffix, word, fixed };
}

// Shuffle positions, then satisfy scarce requirements before filling unrestricted slots.
// Count only actual character choices, without credit for placement or fixed text.
export function generatePasswordDetails(options = {}) {
  const { length, pool, sets, prefix, suffix, word, fixed } = preparePolicy(options);
  const free = length - fixed.length;
  for (let attempt = 0; attempt < 80; attempt++) {
    const offset = word ? cryptoRandom(free + 1) : 0;
    const chars = [...prefix, ...Array(offset), ...word, ...Array(free - offset), ...suffix];
    if (chars.some((c, i) => c && !fitsAt(chars, i, c, options))) continue;
    const slots = [];
    chars.forEach((c, i) => { if (!c) slots.push(i); });
    const required = sets.flatMap(set => Array(set.needed).fill(set.pool));
    if (options.startLetter) {
      if (chars[0] && !/[a-z]/i.test(chars[0])) continue;
      if (!chars[0]) {
        slots.shift();
        const letters = required.filter(group => /[a-z]/i.test(group[0]));
        if (!letters.length && required.length > slots.length) continue;
        const first = letters.length ? randomItem(letters) : pool.filter(c => /[a-z]/i.test(c));
        if (letters.length) required.splice(required.indexOf(first), 1);
        required.unshift(first);
      }
    }
    // Fill one-set policies in order so even two allowed characters can alternate.
    for (let i = sets.length > 1 ? slots.length - 1 : 0; i > 0; i--) {
      const j = cryptoRandom(i + 1);
      [slots[i], slots[j]] = [slots[j], slots[i]];
    }
    if (options.startLetter && !chars[0]) slots.unshift(0);
    const used = new Set(fixed);
    let bits = 0;
    let complete = true;
    for (const [index, i] of slots.entries()) {
      const group = required[index] || pool;
      const choices = options.noDuplicates || options.noAdjacent || options.noSequences
        ? group.filter(c => (!options.noDuplicates || !used.has(c)) && fitsAt(chars, i, c, options))
        : group;
      if (!choices.length) { complete = false; break; }
      bits += Math.log2(choices.length);
      chars[i] = randomItem(choices);
      used.add(chars[i]);
    }
    if (complete) return { password: chars.join(""), bits: Math.floor(bits + 1e-9) };
  }
  throw new Error("Could not fit these rules together. Try more characters or relax a rule.");
}

export function passwordChecks(password, options) {
  const { min, max, pool, sets, prefix, suffix, word } = preparePolicy(options);
  const chars = [...password];
  const checks = [
    [min + "–" + max + " characters", chars.length >= min && chars.length <= max],
    ["Allowed characters only", chars.every(c => pool.includes(c))],
    ...sets.map(({ name, pool, minimum }) =>
      [minimum + "+ " + name, chars.filter(c => pool.includes(c)).length >= minimum])
  ];
  if (options.startLetter) checks.push(["Letter first", /^[a-z]/i.test(password)]);
  if (options.noDuplicates) checks.push(["All unique", new Set(chars).size === chars.length]);
  if (options.noAdjacent) checks.push(["No adjacent repeats", chars.every((c, i) => c !== chars[i - 1])]);
  if (options.noSequences) checks.push(["No runs of three", chars.every((c, i) => !isSequence(chars[i - 2], chars[i - 1], c))]);
  if (prefix || word || suffix) {
    const middle = password.slice(prefix.length, password.length - suffix.length);
    checks.push(["Fixed text", password.startsWith(prefix) && password.endsWith(suffix) && middle.includes(word)]);
  }
  return checks;
}

export function generatePin({ length = 6, noDuplicates = false, noSequences = false } = {}) {
  if (!Number.isInteger(length) || length < 4 || length > 32) throw new Error("Choose 4 to 32 digits.");
  if (noDuplicates && length > 10) throw new Error("Unique PINs can have at most 10 digits.");
  return generatePassword({ length, uppercase: false, lowercase: false, digits: true, noDuplicates, noSequences });
}

/**
 * Estimate password entropy in bits.
 * @param {number} length
 * @param {number} poolSize - size of the character pool used
 * @returns {number} entropy bits
 */
export function estimateEntropy(length, poolSize) {
  if (poolSize <= 0 || length <= 0) return 0;
  return Math.floor(length * Math.log2(poolSize));
}

/**
 * Return a strength label based on entropy bits.
 * @param {number} bits
 * @returns {{ label: string, color: string, percent: number }}
 */
export function getStrengthLabel(bits) {
  if (bits < 28) return { label: "Very Weak", color: "#fb7185", percent: 10 };
  if (bits < 36) return { label: "Weak", color: "#fb923c", percent: 25 };
  if (bits < 60) return { label: "Fair", color: "#fbbf24", percent: 50 };
  if (bits < 80) return { label: "Strong", color: "#5eead4", percent: 75 };
  return { label: "Very Strong", color: "#2dd4bf", percent: 100 };
}

/** Crypto-secure random integer in [0, max). */
function cryptoRandom(max) {
  if (!Number.isSafeInteger(max) || max < 1) {
    throw new Error("Random range must be a positive integer");
  }
  const arr = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / max) * max;
  do {
    crypto.getRandomValues(arr);
  } while (arr[0] >= limit);
  return arr[0] % max;
}

function randomItem(items) {
  if (!items.length) throw new Error("No words are available with these filters");
  return items[cryptoRandom(items.length)];
}

function titleCase(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function filterDictionaryWords(words, options = {}) {
  const excludeOffensive = options.excludeOffensive !== false;
  return words.filter((word) => {
    const normalized = word.trim().toLowerCase();
    return /^[a-z]{4,10}$/.test(normalized) &&
      (!excludeOffensive || !OFFENSIVE_WORDS.has(normalized));
  });
}

async function decodeDictionaryResponse(response) {
  if (!response.ok) {
    throw new Error(`Dictionary request failed with status ${response.status}`);
  }
  const bytes = new Uint8Array(await response.arrayBuffer());
  const isGzip = bytes[0] === 0x1f && bytes[1] === 0x8b;
  if (!isGzip) return new TextDecoder().decode(bytes);
  if (!("DecompressionStream" in window)) {
    throw new Error("This browser does not support the bundled dictionary format");
  }
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
  return new Response(stream).text();
}

async function loadDictionaryChunk(letter) {
  if (!dictionaryCache.has(letter)) {
    const request = fetch(`${DICTIONARY_BASE}${letter}${DICTIONARY_SUFFIX}`)
      .then(decodeDictionaryResponse)
      .then((text) => text.split(/\r?\n/).map((word) => word.trim().toLowerCase()).filter(Boolean));
    dictionaryCache.set(letter, request);
  }
  return dictionaryCache.get(letter);
}

/**
 * Return a passphrase word pool. The default curated pool removes extremely
 * obscure terms; disabling that filter draws from bundled Standard ENABLE data.
 */
export async function getPassphraseWordPool(options = {}) {
  if (options.excludeObscure !== false) {
    return filterDictionaryWords(COMMON_WORDS, options);
  }

  const letters = "abcdefghijklmnopqrstuvwxyz".split("");
  const selected = [];
  while (selected.length < 5) {
    const letter = randomItem(letters);
    if (!selected.includes(letter)) selected.push(letter);
  }
  const chunks = await Promise.all(selected.map(loadDictionaryChunk));
  return filterDictionaryWords(chunks.flat(), options);
}

/**
 * Generate an XKCD-style passphrase from a supplied word pool.
 */
export function generatePassphrase(options, wordPool) {
  const count = Math.min(12, Math.max(3, Number(options.wordCount) || 4));
  const separator = String(options.separator ?? "-").slice(0, 3);
  const words = [];
  for (let index = 0; index < count; index += 1) {
    let word = randomItem(wordPool);
    if (options.capitalize) word = titleCase(word);
    words.push(word);
  }
  if (options.includeNumber) {
    words.push(String(cryptoRandom(10000)).padStart(4, "0"));
  }
  return words.join(separator);
}

export function estimatePassphraseEntropy(wordCount, poolSize, includeNumber) {
  if (poolSize < 1) return 0;
  return Math.floor((wordCount * Math.log2(poolSize)) + (includeNumber ? Math.log2(10000) : 0));
}

export function generateRandomUsername(options = {}, wordPool = COMMON_WORDS) {
  let username = randomItem(filterDictionaryWords(wordPool, { excludeOffensive: true }));
  if (options.capitalize) username = titleCase(username);
  if (options.includeNumber) username += String(cryptoRandom(10000)).padStart(4, "0");
  return username;
}

export function generatePlusAddress(email, wordPool = COMMON_WORDS) {
  const value = String(email || "").trim();
  const match = value.match(/^([^@\s]+)@([^@\s]+\.[^@\s]+)$/);
  if (!match) throw new Error("Enter a valid email address");
  const baseLocalPart = match[1].split("+")[0];
  const tag = randomItem(filterDictionaryWords(wordPool, { excludeOffensive: true }));
  return `${baseLocalPart}+${tag}${String(cryptoRandom(100)).padStart(2, "0")}@${match[2].toLowerCase()}`;
}

export function generateCatchAllEmail(domain, wordPool = COMMON_WORDS) {
  const normalized = String(domain || "")
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "")
    .replace(/^@/, "");
  if (!/^(?=.{3,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(normalized)) {
    throw new Error("Enter a valid domain name, such as example.com");
  }
  return `${generateRandomUsername({ includeNumber: true }, wordPool)}@${normalized}`;
}
