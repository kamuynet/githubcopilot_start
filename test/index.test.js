const { myFunction } = require('../src/myFunction');

describe('myFunction', () => {
  it('should return the expected result', () => {
    const result = myFunction();
    expect(result).toBe('expected result');
  });
});