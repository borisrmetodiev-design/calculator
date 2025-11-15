import { runMath } from './src/libs/mathBridge.js';

(async () => {
  try {
    console.log('* 6 7 ->', await runMath('*', '6', '7'));    // expect 42
    console.log('× 3 5 ->', await runMath('×', 3, 5));      // expect 15
    console.log('+ 2 4 ->', await runMath('+', 2, 4));      // expect 6
    console.log('/ 10 2 ->', await runMath('/', 10, 2));    // expect 5
    console.log('named op multiply 4 8 ->', await runMath('multiply', 4, 8)); // expect 32
  } catch (err) {
    console.error('runMath error:', err);
  }
})();