const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('./app');

test('GET / should return application information', async (t) => {
  const server = app.listen(0);

  await new Promise((resolve) => server.once('listening', resolve));

  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));

  const port = server.address().port;
  const response = await fetch(`http://127.0.0.1:${port}/`);

  assert.equal(response.status, 200);

  const body = await response.json();

  assert.equal(body.application, 'CloudShip');
  assert.equal(body.message, 'Welcome to CloudShip CI/CD Demo!');
});

test('GET /health should return healthy status', async (t) => {
  const server = app.listen(0);

  await new Promise((resolve) => server.once('listening', resolve));

  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));

  const port = server.address().port;
  const response = await fetch(`http://127.0.0.1:${port}/health`);

  assert.equal(response.status, 200);

  const body = await response.json();

  assert.equal(body.status, 'healthy');
});
