const fetch = global.fetch || require('node-fetch');
const BASE = 'http://localhost:5000';

(async () => {
  try {
    // Register
    const reg = await fetch(`${BASE}/api/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test User', email: 'test@example.com', password: 'password123' })
    });
    const regData = await reg.json();
    console.log('REGISTER', reg.status, regData);

    // Login
    const login = await fetch(`${BASE}/api/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@example.com', password: 'password123' })
    });
    const loginData = await login.json();
    console.log('LOGIN', login.status, loginData);

    const token = loginData.token || regData.token;
    if (!token) {
      console.error('No token received; aborting tests.');
      process.exit(1);
    }
    const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` };

    // Create task
    const create = await fetch(`${BASE}/api/tasks`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ text: 'Test task from script' })
    });
    const created = await create.json();
    console.log('CREATE', create.status, created);

    // List tasks
    const listRes = await fetch(`${BASE}/api/tasks`, { headers });
    const list = await listRes.json();
    console.log('LIST', listRes.status, list);

    if (list && list.length) {
      const id = list[0]._id;
      // Update task
      const updRes = await fetch(`${BASE}/api/tasks/${id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({ completed: true })
      });
      const upd = await updRes.json();
      console.log('UPDATE', updRes.status, upd);

      // Delete task
      const delRes = await fetch(`${BASE}/api/tasks/${id}`, { method: 'DELETE', headers });
      const del = await delRes.json();
      console.log('DELETE', delRes.status, del);
    }

    // Get me
    const meRes = await fetch(`${BASE}/api/users/me`, { headers });
    const me = await meRes.json();
    console.log('ME', meRes.status, me);

    process.exit(0);
  } catch (err) {
    console.error('Test script error:', err);
    process.exit(1);
  }
})();
