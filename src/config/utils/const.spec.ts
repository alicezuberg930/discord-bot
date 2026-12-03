import { INSTRUCTION_PROMPT } from './const.js';

describe('INSTRUCTION_PROMPT', () => {
  it('loads the UTF-8 game wiki from the Markdown asset', () => {
    expect(INSTRUCTION_PROMPT).toContain('# Vấn Đạo: Nghịch Mệnh');
    expect(INSTRUCTION_PROMPT).toContain('<wiki>');
    expect(INSTRUCTION_PROMPT).toMatch(/<\/wiki>$/);
    expect(INSTRUCTION_PROMPT).not.toContain('Váº¥n Äáº¡o');
  });
});
