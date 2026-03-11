import API_URL from '../config/api';

describe('API configuration', () => {
  const originalEnv = process.env;

  afterEach(() => {
    process.env = originalEnv;
  });

  test('API_URL should be defined', () => {
    expect(API_URL).toBeDefined();
    expect(typeof API_URL).toBe('string');
  });

  test('API_URL should be a valid URL format', () => {
    expect(API_URL).toMatch(/^https?:\/\/.+/);
  });

  test('default API_URL should point to localhost:5000', () => {
    // In test env, REACT_APP_API_URL is not set, so it falls back to default
    expect(API_URL).toBe('http://localhost:5000');
  });
});
