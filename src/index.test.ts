import express from 'express';

describe('Application Basics', () => {
  test('express app should be an object', () => {
    const app = express();
    expect(typeof app).toBe('function');
  });

  test('should have necessary middleware', () => {
    const app = express();
    // Test that static middleware can be added
    expect(() => {
      app.use(express.static('public'));
    }).not.toThrow();
  });

  test('should be able to define routes', () => {
    const app = express();
    expect(() => {
      app.get('/', (req, res) => {
        res.send('Hello');
      });
    }).not.toThrow();
  });
});
