const vibepad = require('./index.js');

async function runTests() {
  console.log('🧪 Testing vibepad...\n');

  try {
    // Test basic padding
    console.log('Test 1: Basic padding');
    const result1 = await vibepad('hello', 10);
    console.log(`Result: "${result1}"`);
    console.log(`Length: ${result1.length}`);
    console.log(`✅ Pass: ${result1.length === 10 && result1.endsWith('hello')}\n`);

    // Test custom pad character
    console.log('Test 2: Custom pad character');
    const result2 = await vibepad('42', 5, '0');
    console.log(`Result: "${result2}"`);
    console.log(`Length: ${result2.length}`);
    console.log(`✅ Pass: ${result2.length === 5 && result2.endsWith('42')}\n`);

    // Test no padding needed
    console.log('Test 3: No padding needed');
    const result3 = await vibepad('toolong', 4);
    console.log(`Result: "${result3}"`);
    console.log(`✅ Pass: ${result3 === 'toolong'}\n`);

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

if (require.main === module) {
  runTests();
}
