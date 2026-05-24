// ========================================================
// CORE MASTER ENGINE: DYNAMIC SYSTEM TERMINAL & CONTROL INTERACTORS
// ========================================================

// 1. DYNAMIC SYSTEM TERMINAL LOG WRITER
function writeLog(message, status = 'default') {
  const terminal = document.getElementById('log-terminal');
  if (!terminal) return;

  const timestamp = new Date().toLocaleTimeString('en-GB');
  const logLine = document.createElement('div');
  
  // Apply glowing colors based on the log type
  let statusColor = '#9ca3af'; // default gray
  if (status === 'success') statusColor = '#10b981'; // green
  if (status === 'cyber') statusColor = '#2563eb';   // blue
  if (status === 'warn') statusColor = '#ff6b00';    // orange

  logLine.style.color = statusColor;
  logLine.style.marginBottom = '6px';
  logLine.style.fontSize = '0.85rem';
  logLine.style.fontFamily = 'monospace';
  logLine.innerHTML = `[${timestamp}] ${message}`;
  
  terminal.appendChild(logLine);
  
  // Automatically scroll terminal to the bottom
  terminal.scrollTop = terminal.scrollHeight;
}

// 2. LIVE BACKGROUND METRICS AUTOMATION LOOP
function initMetricsEngine() {
  setInterval(() => {
    const coreView = document.getElementById('view-core');
    // Only update numbers if we are looking at the active core dashboard panel
    if (!coreView || !coreView.classList.contains('active')) return;

    const randomCPU = Math.floor(Math.random() * (58 - 28 + 1)) + 28; 
    const randomPipes = Math.floor(Math.random() * (12 - 4 + 1)) + 4;   

    const cpuTxt = document.getElementById('cpu-load');
    const pipeTxt = document.getElementById('active-pipes');
    const cpuBar = document.querySelector('.metric-card:nth-child(1) .progress-bar');
    const pipeBar = document.querySelector('.metric-card:nth-child(3) .progress-bar');

    if (cpuTxt) cpuTxt.textContent = `${randomCPU}%`;
    if (pipeTxt) pipeTxt.textContent = randomPipes.toString().padStart(2, '0');
    if (cpuBar) cpuBar.style.width = `${randomCPU}%`;
    if (pipeBar) pipeBar.style.width = `${(randomPipes / 12) * 100}%`;

    if (Math.random() > 0.75) {
      writeLog(`Cluster telemetry sync heartbeat state: OK. Current node load: ${randomCPU}%.`, 'default');
    }
  }, 4000); 
}

// 3. TAB DECK ROUTING SWAPPER
function initNavigation() {
  const menuButtons = document.querySelectorAll('.sidebar-menu li');
  const views = [
    document.getElementById('view-core'),
    document.getElementById('view-assets'),
    document.getElementById('view-endpoints'),
    document.getElementById('view-settings')
  ];

  menuButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      menuButtons.forEach(b => b.classList.remove('active'));
      views.forEach(v => { if(v) v.classList.remove('active'); });

      btn.classList.add('active');
      if (views[idx]) {
        views[idx].classList.add('active');
        writeLog(`Workspace session shifted context directly to: ${views[idx].id.toUpperCase()}`, 'cyber');
      }
    });
  });
}

// 4. BUTTON CLICK EVENT HANDLERS
function setupActionEvents() {
  // Clear Terminal Button Logic
  document.getElementById('clear-terminal')?.addEventListener('click', () => {
    const term = document.getElementById('log-terminal');
    if (term) {
      term.innerHTML = '';
      writeLog('Terminal cache logs cleared.', 'warn');
    }
  });

  // Run Render Button Logic
  document.getElementById('trigger-render')?.addEventListener('click', () => {
    writeLog('Compiling 3D polygon parameters... initializing asset pipeline render pass.', 'cyber');
    
    // Hyper-drive the visualizer animation speeds during render simulation
    const bars = document.querySelectorAll('.wave-bar');
    bars.forEach(bar => {
      bar.style.animationDuration = '0.2s'; 
    });

    // Artificially spike the CPU progress bar graphic to simulate layout workloads
    const cpuBar = document.querySelector('.metric-card:nth-child(1) .progress-bar');
    if (cpuBar) cpuBar.style.width = '98%';
    const cpuTxt = document.getElementById('cpu-load');
    if (cpuTxt) cpuTxt.textContent = '98%';

    // Return back to normal execution state after 2.5 seconds
    setTimeout(() => {
      writeLog('Scene trace node constructed successfully! Assets optimized.', 'success');
      bars.forEach(bar => {
        bar.style.animationDuration = '1.2s'; 
      });
    }, 2500);
  });

  // Flush Cache Button Logic
  document.getElementById('trigger-flush')?.addEventListener('click', () => {
    writeLog('Purging static asset tree variables... dropping volatile buffers.', 'warn');
    
    setTimeout(() => {
      writeLog('Garbage collection clean cycle complete. Memory system refreshed.', 'success');
    }, 1200);
  });
}

// 5. MASTER BOOTSTRAP INITIALIZER
document.addEventListener('DOMContentLoaded', () => {
  // Live ticking system clock widget
  setInterval(() => {
    const clock = document.getElementById('system-clock');
    if (clock) clock.textContent = new Date().toLocaleTimeString('en-GB');
  }, 1000);

  initNavigation();
  initMetricsEngine();
  setupActionEvents();

  writeLog('System Core completely ready. Infrastructure online.', 'success');
});