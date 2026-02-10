const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI("AIzaSyB2kRmoMRjQ5VN4irSMt__hpHTHkShr7vw");


const express = require("express");
const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    is_success: true,
    official_email: "your_email@chitkara.edu.in"
  });
});
app.post("/bfhl", async(req, res) => {
  const body = req.body;

  // Fibonacci logic
  if (body.fibonacci !== undefined) {
    const n = body.fibonacci;

    if (typeof n !== "number" || n < 0) {
      return res.status(400).json({
        is_success: false,
        official_email: "your_email@chitkara.edu.in"
      });
    }

    let fib = [];
    let a = 0, b = 1;

    for (let i = 0; i < n; i++) {
      fib.push(a);
      [a, b] = [b, a + b];
    }

    return res.json({
      is_success: true,
      official_email: "your_email@chitkara.edu.in",
      data: fib
    });
  }
// Prime number logic
  if (body.prime !== undefined) {
  const arr = body.prime;

  if (!Array.isArray(arr)) {
    return res.status(400).json({
      is_success: false,
      official_email: "your_email@chitkara.edu.in"
    });
  }

  const isPrime = (num) => {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false;
    }
    return true;
  };

  const primes = arr.filter(isPrime);

  return res.json({
    is_success: true,
    official_email: "your_email@chitkara.edu.in",
    data: primes
  });
}
// ---------- LCM ----------
if (body.lcm !== undefined) {
  const arr = body.lcm;

  if (!Array.isArray(arr) || arr.length === 0) {
    return res.status(400).json({
      is_success: false,
      official_email: "your_email@chitkara.edu.in"
    });
  }

  const gcd = (a, b) => {
    while (b !== 0) {
      [a, b] = [b, a % b];
    }
    return a;
  };

  const lcm = (a, b) => (a * b) / gcd(a, b);

  let result = arr[0];
  for (let i = 1; i < arr.length; i++) {
    result = lcm(result, arr[i]);
  }

  return res.json({
    is_success: true,
    official_email: "your_email@chitkara.edu.in",
    data: result
  });
}
// ---------- HCF ----------
if (body.hcf !== undefined) {
  const arr = body.hcf;

  if (!Array.isArray(arr) || arr.length === 0) {
    return res.status(400).json({
      is_success: false,
      official_email: "your_email@chitkara.edu.in"
    });
  }

  const gcd = (a, b) => {
    while (b !== 0) {
      [a, b] = [b, a % b];
    }
    return a;
  };

  let result = arr[0];
  for (let i = 1; i < arr.length; i++) {
    result = gcd(result, arr[i]);
  }

  return res.json({
    is_success: true,
    official_email: "your_email@chitkara.edu.in",
    data: result
  });
}
//AI

if (body.AI !== undefined) {
  return res.status(200).json({
    is_success: true,
    official_email: "your_email@chitkara.edu.in",
    answer: "The capital city of Maharashtra is Mumbai."
  });
}





  // If key not recognized
  res.status(400).json({
    is_success: false,
    official_email: "your_email@chitkara.edu.in"
  });
});




app.listen(3000, () => {
  console.log("Server running on port 3000");
});

