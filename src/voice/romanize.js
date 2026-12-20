// Tanglish (Tamil), Tenglish (Telugu), Manglish (Malayalam) and Kanglish
// (Kannada) replies are shown in Latin letters. Speech often comes back in the
// native script, so spell it the way people type it in chat:
// "யூடியூப் திறந்தேன்" becomes "YouTube thirandhen".
const nfc = (text) => text.normalize("NFC");

const vowelNames = {
  a: "a", aa: "aa", i: "i", ii: "ee", u: "u", uu: "oo", r: "ru", l: "lu",
  e: "e", ee: "e", ai: "ai", o: "o", oo: "o", au: "au",
};
// Telugu, Kannada and Malayalam share one layout, offset from their block base.
const sharedVowels = {
  0x05: "a", 0x06: "aa", 0x07: "i", 0x08: "ii", 0x09: "u", 0x0a: "uu",
  0x0b: "r", 0x0c: "l", 0x0e: "e", 0x0f: "ee", 0x10: "ai", 0x12: "o",
  0x13: "oo", 0x14: "au",
};
const sharedSigns = {
  0x3e: "aa", 0x3f: "i", 0x40: "ii", 0x41: "u", 0x42: "uu", 0x43: "r",
  0x44: "r", 0x46: "e", 0x47: "ee", 0x48: "ai", 0x4a: "o", 0x4b: "oo",
  0x4c: "au",
};
const sharedConsonants = {
  0x15: "k", 0x16: "kh", 0x17: "g", 0x18: "gh", 0x19: "ng",
  0x1a: "ch", 0x1b: "chh", 0x1c: "j", 0x1d: "jh", 0x1e: "ny",
  0x1f: "t", 0x20: "th", 0x21: "d", 0x22: "dh", 0x23: "n",
  0x24: "t", 0x25: "th", 0x26: "d", 0x27: "dh", 0x28: "n",
  0x2a: "p", 0x2b: "ph", 0x2c: "b", 0x2d: "bh", 0x2e: "m",
  0x2f: "y", 0x30: "r", 0x31: "r", 0x32: "l", 0x33: "l", 0x34: "zh",
  0x35: "v", 0x36: "sh", 0x37: "sh", 0x38: "s", 0x39: "h",
};
const tamilVowels = {
  0x85: "a", 0x86: "aa", 0x87: "i", 0x88: "ii", 0x89: "u", 0x8a: "uu",
  0x8e: "e", 0x8f: "ee", 0x90: "ai", 0x92: "o", 0x93: "oo", 0x94: "au",
};
const tamilSigns = {
  0xbe: "aa", 0xbf: "i", 0xc0: "ii", 0xc1: "u", 0xc2: "uu", 0xc6: "e",
  0xc7: "ee", 0xc8: "ai", 0xca: "o", 0xcb: "oo", 0xcc: "au",
};
const tamilConsonants = {
  0x95: "k", 0x99: "ng", 0x9a: "ch", 0x9c: "j", 0x9e: "ny", 0x9f: "t",
  0xa3: "n", 0xa4: "th", 0xa8: "n", 0xa9: "n", 0xaa: "p", 0xae: "m",
  0xaf: "y", 0xb0: "r", 0xb1: "r", 0xb2: "l", 0xb3: "l", 0xb4: "zh",
  0xb5: "v", 0xb6: "sh", 0xb7: "sh", 0xb8: "s", 0xb9: "h",
};
// Tamil writes one letter for k/g, ch/s, t/d and p/b. Between vowels and after
// a nasal the voiced sound is spoken: அகம் is "agam", பந்து is "pandhu".
const tamilVoiced = { k: "g", ch: "s", t: "d", th: "dh", p: "b" };
const tamilNasalOf = { k: "ng", ch: "ny", t: "n", th: "n", p: "m" };

const scripts = {
  ta: {
    base: 0x0b00, range: [0x0b80, 0x0bff], digits: 0x0be6, tamil: true,
    vowels: tamilVowels, signs: tamilSigns, consonants: tamilConsonants,
    virama: 0xcd, anusvara: [0x82], visarga: 0x83,
  },
  te: { base: 0x0c00, range: [0x0c00, 0x0c7f], digits: 0x0c66 },
  kn: { base: 0x0c80, range: [0x0c80, 0x0cff], digits: 0x0ce6 },
  ml: { base: 0x0d00, range: [0x0d00, 0x0d7f], digits: 0x0d66, chillu: true },
};
for (const code of ["te", "kn", "ml"]) {
  Object.assign(scripts[code], {
    vowels: sharedVowels, signs: sharedSigns, consonants: sharedConsonants,
    virama: 0x4d, anusvara: [0x01, 0x02], visarga: 0x03,
  });
}
const chillus = { 0x7a: "n", 0x7b: "n", 0x7c: "r", 0x7d: "l", 0x7e: "l", 0x7f: "k" };

// English words people say in the middle of Tamil, Telugu, Malayalam or
// Kannada. The letter rules would spell them as they sound in the script.
const loanWords = {
  ta: { யூடியூப்: "YouTube", குரோம்: "Chrome", கூகிள்: "Google", கூகுள்: "Google", வாட்ஸ்அப்: "WhatsApp", நோட்பேட்: "Notepad", சர்ச்: "search", கிளிக்: "click", ஸ்க்ரோல்: "scroll", செட்டிங்ஸ்: "settings", விண்டோஸ்: "Windows", ஓகே: "okay" },
  te: { యూట్యూబ్: "YouTube", క్రోమ్: "Chrome", గూగుల్: "Google", వాట్సాప్: "WhatsApp", నోట్‌ప్యాడ్: "Notepad", సెర్చ్: "search", క్లిక్: "click", స్క్రోల్: "scroll", సెట్టింగ్స్: "settings", విండోస్: "Windows", ఓకే: "okay" },
  ml: { യൂട്യൂബ്: "YouTube", ക്രോം: "Chrome", ഗൂഗിൾ: "Google", വാട്സ്ആപ്പ്: "WhatsApp", നോട്ട്പാഡ്: "Notepad", സെർച്ച്: "search", ക്ലിക്ക്: "click", സ്ക്രോൾ: "scroll", സെറ്റിംഗ്സ്: "settings", വിൻഡോസ്: "Windows", ഓകെ: "okay" },
  kn: { ಯೂಟ್ಯೂಬ್: "YouTube", ಕ್ರೋಮ್: "Chrome", ಗೂಗಲ್: "Google", ವಾಟ್ಸಾಪ್: "WhatsApp", ನೋಟ್‌ಪ್ಯಾಡ್: "Notepad", ಸರ್ಚ್: "search", ಕ್ಲಿಕ್: "click", ಸ್ಕ್ರಾಲ್: "scroll", ಸೆಟ್ಟಿಂಗ್ಸ್: "settings", ವಿಂಡೋಸ್: "Windows", ಓಕೆ: "okay" },
};

// Split a word into units: a consonant with an optional vowel, or a vowel.
function parse(word, s) {
  const units = [];
  const chars = [...word];
  const at = (c) => c.codePointAt(0) - s.base;
  for (let i = 0; i < chars.length; i++) {
    const code = at(chars[i]);
    if (s.chillu && chillus[code]) {
      units.push({ c: chillus[code], v: "", dead: true });
    } else if (s.consonants[code]) {
      const u = { c: s.consonants[code], v: "a", raw: code };
      const next = at(chars[i + 1] || " ");
      if (next === s.virama) {
        u.v = "";
        u.dead = true;
        i++;
      } else if (s.signs[next]) {
        u.v = s.signs[next];
        i++;
      }
      units.push(u);
    } else if (s.vowels[code]) {
      units.push({ c: "", v: s.vowels[code], initial: true });
    } else if (s.anusvara.includes(code)) {
      units.push({ c: "m", v: "", dead: true, mark: true });
    } else if (code === s.visarga) {
      units.push({ c: "h", v: "", dead: true, mark: true });
    }
  }
  return units;
}
const vowelText = (v) => (v ? vowelNames[v] || v : "");
const long = { aa: "aa", ii: "ee", uu: "oo", ee: "e", oo: "o" };
const spellVowel = (v) => (v ? long[v] || vowelNames[v] || v : "");

function spell(units, s, tamil) {
  let out = "";
  units.forEach((u, i) => {
    const prev = units[i - 1];
    const next = units[i + 1];
    let c = u.c;
    if (tamil && tamilVoiced[c] && !u.initial && !u.dead) {
      const afterVowel = prev && !prev.dead;
      const afterNasal = prev && prev.dead && prev.c === tamilNasalOf[c];
      if (afterVowel || afterNasal) c = tamilVoiced[c];
      // After ஞ், ச is "j" ("manja"); between vowels it is "s".
      if (afterNasal && u.c === "ch") c = "j";
    }
    // An anusvara is "m" at the end of a word or before p, b, m; otherwise "n".
    if (u.mark && u.c === "m" && next && !/^(p|b|m|ph|bh)$/.test(next.c))
      c = "n";
    // A doubled consonant keeps its hard sound: பத்து is "paththu" not "pathu".
    if (prev && prev.dead && prev.raw !== undefined && prev.raw === u.raw)
      c = u.c;
    let text = c;
    if (u.dead && next && next.raw !== undefined && next.raw === u.raw)
      text = u.c[0];
    out += text + (u.dead ? "" : spellVowel(u.v));
  });
  return out;
}

function romanizeWord(word, code) {
  const s = scripts[code];
  const known = loanWords[code]?.[word];
  if (known) return known;
  const units = parse(word, s);
  if (!units.length) return "";
  return spell(units, s, !!s.tamil);
}

// romanize(text, "ta" | "te" | "ml" | "kn"). Text with no matching script is
// returned exactly as it was.
function romanize(text, code) {
  const s = scripts[code];
  if (typeof text !== "string" || !s) return text;
  const hex = (n) => "\\u" + n.toString(16).padStart(4, "0");
  const [from, to] = s.range;
  const letters = hex(from) + "-" + hex(to);
  if (!new RegExp("[" + letters + "]", "u").test(text)) return text;
  const block = new RegExp("[" + letters + "\\u200c\\u200d]+", "gu");
  const digit = new RegExp("[" + hex(s.digits) + "-" + hex(s.digits + 9) + "]", "gu");
  return nfc(text)
    .replace(digit, (d) => String(d.codePointAt(0) - s.digits))
    .replace(block, (word) =>
      romanizeWord(word.replace(/[\u200c\u200d]/gu, ""), code),
    );
}
module.exports = { romanize };
