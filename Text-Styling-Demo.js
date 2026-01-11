// ========================================
// PROGRAM 3: Text Styling Demo (Extended)
// ========================================
console.log("\n=== PROGRAM 3: Text Styling Demo (Extended) ===\n");

function program3_textStyling() {
  const bold = '\x1b[1m';
  const dim = '\x1b[2m';
  const italic = '\x1b[3m';
  const underline = '\x1b[4m';
  const reset = '\x1b[0m';

  // Colors
  const red = '\x1b[31m';
  const green = '\x1b[32m';
  const yellow = '\x1b[33m';
  const blue = '\x1b[34m';
  const magenta = '\x1b[35m';
  const cyan = '\x1b[36m';

  console.log(`${bold}This is BOLD text${reset}`);
  console.log(`${dim}This is DIM text${reset}`);
  console.log(`${italic}This is ITALIC text${reset}`);
  console.log(`${underline}This is UNDERLINED text${reset}`);

  // Combine styles
  console.log(`${red}${bold}This is BOLD and RED${reset}`);
  console.log(`${green}${underline}This is GREEN and UNDERLINED${reset}`);
  console.log(`${yellow}${italic}This is YELLOW and ITALIC${reset}`);
  console.log(`${cyan}${bold}${underline}This is CYAN, BOLD, and UNDERLINED${reset}`);
}

program3_textStyling();
