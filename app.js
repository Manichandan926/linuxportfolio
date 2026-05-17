document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initMobileMenu();
  initSpringBootSimulator();
  initDSAVisualizer();
  initAIBenchmark();
  initHardwareModals();
});

/* ==========================================================================
   1. Dynamic Scroll Navigation
   ========================================================================== */
function initNavigation() {
  const nav = document.querySelector('.global-nav-frosted');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let currentSection = '';
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;

      if (scrollPos >= top && scrollPos < top + height) {
        currentSection = section.getAttribute('id');
        
        // Check if section is light-colored
        if (section.classList.contains('section-parchment') || section.classList.contains('section-cream')) {
          nav.classList.add('nav-light');
        } else {
          nav.classList.remove('nav-light');
        }
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   2. Mobile Hamburger Menu
   ========================================================================== */
function initMobileMenu() {
  const hamburgerBtn = document.querySelector('.hamburger-btn');
  const closeBtn = document.querySelector('.mobile-close-btn');
  const overlayMenu = document.querySelector('.mobile-overlay-menu');
  const mobileLinks = overlayMenu ? overlayMenu.querySelectorAll('.nav-link') : [];

  if (hamburgerBtn && overlayMenu && closeBtn) {
    hamburgerBtn.addEventListener('click', () => {
      overlayMenu.classList.add('active');
      document.body.style.overflow = 'hidden';
    });

    closeBtn.addEventListener('click', () => {
      overlayMenu.classList.remove('active');
      document.body.style.overflow = '';
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        overlayMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }
}

/* ==========================================================================
   3. Spring Boot cURL Simulator
   ========================================================================== */
function initSpringBootSimulator() {
  const sendBtn = document.getElementById('send-curl-btn');
  const logsContainer = document.getElementById('terminal-logs-container');

  const simulatedResponses = [
    { method: 'POST', endpoint: '/api/v1/orders', status: '201 CREATED', time: '4.2ms', log: 'Order #8892 ingested. Saga transaction initiated.' },
    { method: 'GET', endpoint: '/api/v1/orders/8892', status: '200 OK', time: '1.8ms', log: 'Cache hit (Redis). Payload verified.' },
    { method: 'POST', endpoint: '/api/v1/auth/verify', status: '200 OK', time: '2.4ms', log: 'JWT Bearer token validated successfully.' },
    { method: 'GET', endpoint: '/api/v1/telemetry/stream', status: '200 OK', time: '0.9ms', log: 'Reactive Flux stream active. 10k e/sec.' }
  ];

  if (sendBtn && logsContainer) {
    sendBtn.addEventListener('click', () => {
      const randomResponse = simulatedResponses[Math.floor(Math.random() * simulatedResponses.length)];
      const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
      
      const logEntry = document.createElement('div');
      logEntry.className = `log-entry ${randomResponse.status.includes('200') || randomResponse.status.includes('201') ? 'success' : 'info'}`;
      logEntry.innerHTML = `[${timestamp}] ${randomResponse.method} ${randomResponse.endpoint} - <span class="str">${randomResponse.status}</span> - <span class="kw">${randomResponse.time}</span><br><span class="cmt">// ${randomResponse.log}</span>`;
      
      logsContainer.appendChild(logEntry);
      logsContainer.scrollTop = logsContainer.scrollHeight;
    });
  }
}

/* ==========================================================================
   4. DSA Algorithmic Visualizer
   ========================================================================== */
function initDSAVisualizer() {
  const stepBtn = document.getElementById('step-dsa-btn');
  const resetBtn = document.getElementById('reset-dsa-btn');
  const nodes = document.querySelectorAll('.tree-node');

  let currentIndex = 0;
  const traversalOrder = [0, 1, 3, 4, 2, 5, 6]; // Level order / BFS simulation

  if (stepBtn && resetBtn && nodes.length > 0) {
    stepBtn.addEventListener('click', () => {
      if (currentIndex < traversalOrder.length) {
        const nodeIndex = traversalOrder[currentIndex];
        
        // Remove active from previous
        nodes.forEach(n => n.classList.remove('active'));
        
        // Add active & visited to current
        nodes[nodeIndex].classList.add('visited', 'active');
        currentIndex++;
      } else {
        alert('Traversal Complete: O(n) Time, O(h) Space achieved.');
      }
    });

    resetBtn.addEventListener('click', () => {
      nodes.forEach(n => n.classList.remove('visited', 'active'));
      currentIndex = 0;
    });
  }
}

/* ==========================================================================
   5. AI Benchmark Latency Counter
   ========================================================================== */
function initAIBenchmark() {
  const runBtn = document.getElementById('run-ai-benchmark');
  const latencyVal = document.getElementById('ai-latency-val');

  if (runBtn && latencyVal) {
    runBtn.addEventListener('click', () => {
      let currentVal = 68.5;
      const targetVal = 12.4;
      const decrement = 2.4;
      
      runBtn.disabled = true;
      runBtn.textContent = "BENCHMARKING...";

      const interval = setInterval(() => {
        currentVal -= decrement;
        if (currentVal <= targetVal) {
          currentVal = targetVal;
          clearInterval(interval);
          runBtn.disabled = false;
          runBtn.textContent = "RUN BENCHMARK";
        }
        latencyVal.textContent = `${currentVal.toFixed(1)}ms`;
      }, 50);
    });
  }
}

/* ==========================================================================
   6. Hardware PCB Pinout Modals
   ========================================================================== */
function initHardwareModals() {
  const pinoutChips = document.querySelectorAll('.pinout-chip');
  const modalOverlay = document.querySelector('.spec-modal-overlay');
  const modalClose = document.querySelector('.modal-close');
  
  const modalTitle = document.getElementById('modal-spec-title');
  const specCore = document.getElementById('spec-val-core');
  const specClock = document.getElementById('spec-val-clock');
  const specPackage = document.getElementById('spec-val-package');
  const specBus = document.getElementById('spec-val-bus');

  const hardwareSpecs = {
    'mcu': { title: 'ARM Cortex-M7 Core', core: '32-bit RISC Dual-Issue', clock: '480 MHz Max Frequency', pkg: '208-pin BGA (15x15mm)', bus: '64-bit AXI / Quad-SPI' },
    'ram': { title: 'High-Speed SDRAM', core: '32-bit Synchronous DRAM', clock: '200 MHz Clock Rate', pkg: '54-pin TSOP II', bus: '32-bit External Memory Bus' },
    'pwr': { title: 'PMIC Power Subsystem', core: 'Multi-Channel Buck/Boost', clock: '2.2 MHz Switching Freq', pkg: '48-pin QFN (7x7mm)', bus: 'I2C Power Management Interface' }
  };

  if (pinoutChips.length > 0 && modalOverlay && modalClose) {
    pinoutChips.forEach(chip => {
      chip.addEventListener('click', () => {
        const specKey = chip.getAttribute('data-spec');
        const data = hardwareSpecs[specKey] || hardwareSpecs['mcu'];

        if (modalTitle) modalTitle.textContent = data.title;
        if (specCore) specCore.textContent = data.core;
        if (specClock) specClock.textContent = data.clock;
        if (specPackage) specPackage.textContent = data.pkg;
        if (specBus) specBus.textContent = data.bus;

        modalOverlay.classList.add('active');
      });
    });

    modalClose.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
      }
    });
  }
}
