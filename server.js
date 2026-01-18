const express = require('express');
const app = express();
const path = require('path');
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('./'));

// होम पेज
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// लॉगिन पेज
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'login.html'));
});

// पासवर्ड चेक करने का सिस्टम (यहाँ बदलाव किया गया है)
app.post('/check-login', (req, res) => {
    const { username, password } = req.body;
    
    // यूज़रनेम 'admin' और पासवर्ड '12345'
    if (username === 'admin' && password === '12345') {
        // अब यह लाइन सादे मैसेज की जगह dashboard.html फाइल को खोलेगी
        res.sendFile(path.join(__dirname, 'dashboard.html'));
    } else {
        res.send('<h1>गलत पासवर्ड! कृपया दोबारा कोशिश करें।</h1>');
    }
});

app.listen(port, () => {
  console.log(`सर्वर एक्टिव है: http://localhost:${port}`);
});