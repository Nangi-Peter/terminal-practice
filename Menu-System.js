// ========================================
// PROGRAM 5: Menu System (Improved)
// ========================================
console.log("\n=== PROGRAM 5: Menu System (Improved) ===\n");

function program5_menuSystem() {
  const cyan = '\x1b[36m';
  const green = '\x1b[32m';
  const yellow = '\x1b[33m';
  const bold = '\x1b[1m';
  const reset = '\x1b[0m';

  // Top border
  console.log(`${cyan}${bold}╔══════════════════════════════════════╗${reset}`);
  // Title row (centered)
  console.log(`${cyan}${bold}║              MAIN MENU               ║${reset}`);
  // Divider
  console.log(`${cyan}${bold}╠══════════════════════════════════════╣${reset}`);
  // Menu options
  console.log(`${green}${bold}║ 1.${reset} Start Game                          ${cyan}${bold}║${reset}`);
  console.log(`${green}${bold}║ 2.${reset} Settings                            ${cyan}${bold}║${reset}`);
  console.log(`${green}${bold}║ 3.${reset} High Scores                         ${cyan}${bold}║${reset}`);
  console.log(`${yellow}${bold}║ 4.${reset} Exit                                ${cyan}${bold}║${reset}`);
  // Bottom border
  console.log(`${cyan}${bold}╚══════════════════════════════════════╝${reset}`);
}

program5_menuSystem();
