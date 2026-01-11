// ========================================
// PROGRAM 6: Progress Bar (Hardened)
// ========================================
console.log("\n=== PROGRAM 6: Progress Bar ===\n");

const readline = require('readline');

async function program6_progressBar() {
  const green = '\x1b[32m';
  const reset = '\x1b[0m';

  // Hide cursor (and ensure we restore it on exit)
  const hideCursor = () => process.stdout.write('\x1b[?25l');
  const showCursor = () => process.stdout.write('\x1b[?25h');

  const isTTY = process.stdout.isTTY;

  function showProgress(percent, label) {
    // Compute dynamic bar length based on terminal width
    const termWidth = isTTY ? process.stdout.columns || 80 : 80;
    // Reserve space for prefix/suffix text: " 100% - label"
    const reserved = 20 + Math.max(0, label.length);
    const barLength = Math.max(10, Math.min(50, termWidth - reserved));

    const filled = Math.floor((percent / 100) * barLength);
    const empty = barLength - filled;
    const bar = '█'.repeat(filled) + '░'.repeat(empty);

    const pct = String(percent).padStart(3, ' '); // right-align: "  5", " 25", "100"

    if (isTTY) {
      // Clear line and rewrite from column 0 for clean updates
      readline.clearLine(process.stdout, 0);
      readline.cursorTo(process.stdout, 0);
      process.stdout.write(`${green}${bar}${reset} ${pct}% - ${label}`);
    } else {
      // Non-TTY fallback (e.g., piped output)
      console.log(`${pct}% - ${label}`);
    }
  }

  console.log("Downloading file...");

  let interrupted = false;
  const onExit = () => {
    if (isTTY) showCursor();
    if (!interrupted) console.log("\n"); // ensure newline on exit
  };

  if (isTTY) {
    hideCursor();
    process.on('SIGINT', () => {
      interrupted = true;
      onExit();
      process.exit(1);
    });
  }

  // Smoother animation: 0..100 by 2%
  for (let i = 0; i <= 100; i += 2) {
    showProgress(i, "Please wait...");
    await new Promise(resolve => setTimeout(resolve, 80)); // ~4s total
  }

  if (isTTY) {
    showCursor();
    // Move to next line cleanly after completion
    readline.clearLine(process.stdout, 0);
    readline.cursorTo(process.stdout, 0);
  }
  console.log(`${green}✓ Download complete!${reset}`);
}

// Uncomment to run (it has a delay):
program6_progressBar();
