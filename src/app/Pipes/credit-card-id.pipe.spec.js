import { CreditCardIdPipe } from './credit-card-id.pipe';

describe('CreditCardIdPipe', () => {
  it('create an instance', () => {
    const pipe = new CreditCardIdPipe();
    expect(pipe).toBeTruthy();
  });
});
