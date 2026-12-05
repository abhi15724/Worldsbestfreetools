import test from 'node:test';
import assert from 'node:assert/strict';
import { countSentences as c } from '../src/scripts/sentences.mjs';

test('customer report: Portuguese Sr. is not a sentence break', () => {
  assert.equal(c('O Sr. Silva chegou.'), 1);
  assert.equal(c('O Silva chegou.'), 1);
});
test('common Portuguese abbreviations', () => {
  for (const s of ['A Sra. Costa saiu.', 'A Dra. Ana atende hoje.', 'O Prof. João chegou.', 'A Profa. Lia leu o art. 5 da lei.',
    'Moro na Av. Paulista.', 'O Exmo. Sr. Dr. Silva falou.', 'Veja a pág. 10.', 'Cia. Ltda. abriu.'])
    assert.equal(c(s), 1, s);
});
test('real sentence breaks still count', () => {
  assert.equal(c('O Sr. Silva chegou. Ele sentou.'), 2);
  assert.equal(c('Olá! Tudo bem? Sim.'), 3);
  assert.equal(c('Fale com o Dr.'), 1);          // abbreviation at the very end still ends the text
  assert.equal(c('Chegou o Dr. Depois saiu.'), 1); // ambiguous: treated as abbreviation
});
test('numbers, initials, english abbreviations, no final mark, empty', () => {
  assert.equal(c('Custa 3.14 reais. Pague R$ 1.000,50 hoje.'), 2);
  assert.equal(c('J. K. Rowling escreveu muito.'), 1);
  assert.equal(c('Mr. Smith met Mrs. Jones, e.g. on Monday.'), 1);
  assert.equal(c('Olá mundo'), 1);
  assert.equal(c(''), 0);
  assert.equal(c('   '), 0);
});
