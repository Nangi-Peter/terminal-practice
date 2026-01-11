// ========================================
// PROGRAM 4: Background Colors (Extended)
// ========================================
console.log("\n=== PROGRAM 4: Background Colors (Extended) ===\n");

function program4_backgrounds() {
  const reset = '\x1b[0m';

  // Backgrounds
  const bgRed = '\x1b[41m';
  const bgGreen = '\x1b[42m';
  const bgYellow = '\x1b[43m';
  const bgBlue = '\x1b[44m';

  // Foregrounds
  const white = '\x1b[37m';
  const black = '\x1b[30m';
  const cyan = '\x1b[36m';

  // Styles
  const bold = '\x1b[1m';
  const underline = '\x1b[4m';

  console.log(`${bgRed}${white} Red Background + White Text ${reset}`);
  console.log(`${bgGreen}${black} Green Background + Black Text ${reset}`);
  console.log(`${bgYellow}${black} Yellow Background + Black Text ${reset}`);
  console.log(`${bgBlue}${white} Blue Background + White Text ${reset}`);

  // Combining styles
  console.log(`${bgRed}${bold}${white} Bold White on Red ${reset}`);
  console.log(`${bgBlue}${underline}${cyan} Underlined Cyan on Blue ${reset}`);
  console.log(`${bgYellow}${bold}${black} Bold Black on Yellow ${reset}`);
}

program4_backgrounds();
