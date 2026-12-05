// Sentence counter shared by the Word Counter and its tests.
// A period only ends a sentence when it is not part of a common abbreviation
// (Portuguese + English), an initial ("J. K. Rowling") or a number ("3.14").
const ABBR = new Set((
  // Portuguese
  'sr sra srta srs sras dr dra drs prof profa profs eng exmo exma ilmo ilma av r pág págs pag pags cap caps art arts fig vol vols tel ltda cia obs ex p.ex min máx séc sec ref nº bairro apto apt esq dir ' +
  // English
  'mr mrs ms mx jr st vs e.g i.e cf approx dept est inc ltd no'
).split(' '));

const END = /[.!?…]+["'”’»)\]]*/gu;

export function countSentences(text) {
  const t = String(text || '');
  let n = 0, lastEnd = 0, m;
  END.lastIndex = 0;
  while ((m = END.exec(t))) {
    const after = t.slice(m.index + m[0].length);
    // must be followed by whitespace or the end of the text (so 3.14 and example.com do not count)
    if (after && !/^\s/.test(after)) continue;
    const run = m[0].replace(/["'”’»)\]]+$/u, '');
    if (run === '.' && /\S/.test(after)) {
      const prev = (t.slice(0, m.index).match(/([\p{L}.]+)$/u) || [])[1] || '';
      const key = prev.toLowerCase();
      if (ABBR.has(key)) continue;                                   // Sr. Dra. Prof. e.g.
      if (/^\p{Lu}$/u.test(prev) && /^\s+\p{Lu}/u.test(after)) continue; // initials: J. K. Rowling
    }
    n++; lastEnd = m.index + m[0].length;
  }
  if (/[\p{L}\p{N}]/u.test(t.slice(lastEnd))) n++; // trailing text without a final mark counts as a sentence
  return n;
}
