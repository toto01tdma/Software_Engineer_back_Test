const express = require("express");
const app = express();

// Middleware สำหรับอ่าน JSON
app.use(express.json());

function alienToInt(s) {
    // Input validation
    if (!s || typeof s !== 'string') {
      throw new Error('Input must be a non-empty string');
    }

    const values = {
      'A': 1,
      'B': 5,
      'Z': 10,
      'L': 50,
      'C': 100,
      'D': 500,
      'R': 1000
    };

    // Check for invalid characters
    const validChars = Object.keys(values);
    for (let i = 0; i < s.length; i++) {
      if (!validChars.includes(s[i])) {
        throw new Error(`Invalid character '${s[i]}' found. Valid characters are: ${validChars.join(', ')}`);
      }
    }
  
    let total = 0;
  
    for (let i = 0; i < s.length; i++) {
      const current = values[s[i]];
      const next = values[s[i + 1]];
  
      if (next && current < next) {
        total -= current; // ใช้กฎลบ
      } else {
        total += current;
      }
    }
  
    return total;
  }

// API เส้นนี้รับ input และ response กลับ
app.post("/echo", (req, res) => {
  try {
    const { input } = req.body; // ดึงข้อความจาก body
    
    // Validate request body
    if (!req.body || input === undefined) {
      return res.status(400).json({ 
        error: "Missing 'input' field in request body" 
      });
    }
    
    const result = alienToInt(input);
    res.json({ response: result }); // ส่งกลับข้อความ
  } catch (error) {
    res.status(400).json({ 
      error: error.message 
    });
  }
});

// เริ่มต้น server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
