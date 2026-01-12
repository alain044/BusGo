const http = require('http');

function testLogin() {
  const data = JSON.stringify({
    email: 'admin@busgo.com',
    password: 'admin123'
  });

  const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/admin/login',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': data.length
    }
  };

  console.log('Testing admin login endpoint...\n');
  console.log('Sending:', data, '\n');

  const req = http.request(options, (res) => {
    let responseData = '';

    res.on('data', (chunk) => {
      responseData += chunk;
    });

    res.on('end', () => {
      console.log('Status Code:', res.statusCode);
      console.log('Response:', responseData);
      
      try {
        const parsed = JSON.parse(responseData);
        if (res.statusCode === 200) {
          console.log('\n✅ Login successful!');
          console.log('Token:', parsed.token);
          console.log('Admin:', parsed.admin);
        } else {
          console.log('\n❌ Login failed!');
          console.log('Message:', parsed.message);
          if (parsed.error) {
            console.log('Error:', parsed.error);
          }
        }
      } catch (e) {
        console.log('Response (raw):', responseData);
      }
    });
  });

  req.on('error', (error) => {
    console.error('Request error:', error.message);
    console.log('\nMake sure the server is running on port 5000!');
  });

  req.write(data);
  req.end();
}

testLogin();
