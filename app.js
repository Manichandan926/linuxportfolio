document.addEventListener('DOMContentLoaded', () => {
  renderPortfolioData();
  initNavigation();
  initMobileMenu();
  initRealEstateSimulator();
  initAICliSimulator();
  initDSAVisualizer();
});

/* ==========================================================================
   0. Dynamic Portfolio Data Renderer (from data.js)
   ========================================================================== */
function renderPortfolioData() {
  if (typeof PORTFOLIO_DATA === 'undefined') return;

  // 1. Profile Info
  const heroTitle = document.getElementById('hero-title');
  const heroSubtitle = document.getElementById('hero-subtitle');
  const heroSummary = document.getElementById('hero-summary');
  const brandName = document.getElementById('nav-brand-name');
  const heroTagline = document.getElementById('hero-tagline');
  
  if (heroTitle) heroTitle.textContent = PORTFOLIO_DATA.profile.name;
  if (heroSubtitle) heroSubtitle.textContent = PORTFOLIO_DATA.profile.title;
  if (heroSummary) heroSummary.textContent = PORTFOLIO_DATA.profile.summary;
  if (brandName) brandName.textContent = PORTFOLIO_DATA.profile.shortName;
  if (heroTagline) heroTagline.textContent = PORTFOLIO_DATA.profile.tagline;

  // 2. Render Skills
  const skillsGrid = document.getElementById('skills-grid');
  if (skillsGrid) {
    skillsGrid.innerHTML = PORTFOLIO_DATA.skills.map(skillGroup => `
      <div class="skill-category-card">
        <h3 class="skill-category-title">${skillGroup.category}</h3>
        <div class="skill-chip-container">
          ${skillGroup.items.map(item => `<span class="skill-chip">${item}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }

  // 3. Render Projects
  const projectsGrid = document.getElementById('projects-grid');
  if (projectsGrid) {
    projectsGrid.innerHTML = PORTFOLIO_DATA.projects.map(proj => `
      <div class="project-card">
        <div>
          <div class="project-tech-row">
            ${proj.techStack.map(tech => `<span class="tech-badge">${tech}</span>`).join('')}
          </div>
          <h3 class="project-title">${proj.title}</h3>
          <p class="project-desc">${proj.description}</p>
          <ul class="project-bullets">
            ${proj.bullets.map(b => `<li>${b}</li>`).join('')}
          </ul>
        </div>
        <div class="project-footer">
          <span style="font-size: 13px; color: var(--muted-on-light);">GitHub Repository</span>
          <a href="${proj.link}" target="_blank" rel="noopener noreferrer" class="link-text">VIEW SOURCE →</a>
        </div>
      </div>
    `).join('');
  }

  // 4. Render Education
  const educationGrid = document.getElementById('education-grid');
  if (educationGrid) {
    educationGrid.innerHTML = PORTFOLIO_DATA.education.map(edu => `
      <div class="education-card">
        <div class="edu-header">
          <h3 class="edu-institution">${edu.institution}</h3>
          <span class="edu-duration">${edu.duration}</span>
        </div>
        <div class="edu-degree">${edu.degree}</div>
        <span class="edu-gpa">GPA: ${edu.gpa}</span>
        <p class="edu-desc">${edu.description}</p>
        <div class="edu-coursework"><strong>Relevant Coursework:</strong> ${edu.coursework}</div>
      </div>
    `).join('');
  }

  // 5. Render Certifications
  const certsGrid = document.getElementById('certifications-grid');
  if (certsGrid) {
    certsGrid.innerHTML = PORTFOLIO_DATA.certifications.map(cert => `
      <div class="education-card" style="background: var(--surface-card-navy); color: var(--ink-light); border-color: var(--hairline-dark);">
        <div class="edu-header">
          <h3 class="edu-institution" style="color: var(--ink-light);">${cert.title}</h3>
          <span class="edu-duration" style="background: var(--canvas-void); color: var(--bugatti-ice-link); border-color: var(--hairline-dark);">${cert.date}</span>
        </div>
        <div class="edu-degree" style="color: var(--bugatti-ice-link);">${cert.issuer}</div>
        <p class="edu-desc" style="color: var(--body-on-dark);">${cert.description}</p>
      </div>
    `).join('');
  }

  // 6. Update Contact Links & Footer
  const contactEmailBtn = document.getElementById('contact-email-btn');
  const footerEmail = document.getElementById('footer-email');
  const footerGithub = document.getElementById('footer-github');
  const footerLinkedin = document.getElementById('footer-linkedin');
  const navResumeBtn = document.getElementById('nav-resume-btn');
  const heroResumeBtn = document.getElementById('hero-resume-btn');

  if (contactEmailBtn) contactEmailBtn.setAttribute('href', `mailto:${PORTFOLIO_DATA.profile.email}`);
  if (footerEmail) {
    footerEmail.setAttribute('href', `mailto:${PORTFOLIO_DATA.profile.email}`);
    footerEmail.textContent = PORTFOLIO_DATA.profile.email;
  }
  if (footerGithub) {
    footerGithub.setAttribute('href', PORTFOLIO_DATA.profile.links.github);
    footerGithub.textContent = `GitHub // ${PORTFOLIO_DATA.profile.links.github.split('/').pop()}`;
  }
  if (footerLinkedin) {
    footerLinkedin.setAttribute('href', PORTFOLIO_DATA.profile.links.linkedin);
    footerLinkedin.textContent = `LinkedIn // ${PORTFOLIO_DATA.profile.links.linkedin.split('/').pop()}`;
  }
  if (navResumeBtn) navResumeBtn.setAttribute('href', './cv.pdf');
  if (heroResumeBtn) heroResumeBtn.setAttribute('href', './cv.pdf');
}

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
   3. Real Estate REST API Simulator (Spring Boot Showcase)
   ========================================================================== */
function initRealEstateSimulator() {
  const sendBtn = document.getElementById('send-curl-btn');
  const logsContainer = document.getElementById('terminal-logs-container');

  const simulatedResponses = [
    { method: 'GET', endpoint: '/api/v1/properties?city=Visakhapatnam', status: '200 OK', time: '12.4ms', log: 'Fetched 24 active real estate listings from MySQL database.' },
    { method: 'POST', endpoint: '/api/v1/auth/login', status: '200 OK', time: '18.2ms', log: 'User authenticated successfully. JWT Bearer token issued.' },
    { method: 'GET', endpoint: '/api/v1/properties/featured', status: '200 OK', time: '4.8ms', log: 'Redis cache hit. Returned 5 premium listings instantly.' },
    { method: 'POST', endpoint: '/api/v1/transactions/escrow', status: '201 CREATED', time: '24.5ms', log: 'Escrow transaction initialized. RBAC verified for role: BUYER.' }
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
   4. AI Productivity CLI Tool Simulator (Python + Groq LLM Showcase)
   ========================================================================== */
function initAICliSimulator() {
  const promptBtns = document.querySelectorAll('.ai-prompt-btn');
  const cliOutput = document.getElementById('ai-cli-output');

  const aiResponses = {
    'explain': { prompt: 'ai-cli --explain "NullPointerException in AuthController.java"', output: 'Analyzing AST... Root cause identified on line 42: "jwtService.extractUsername(token)" received a null token. RECOMMENDATION: Wrap token validation in an Optional block or add a @NonNull annotation to the DTO.' },
    'boilerplate': { prompt: 'ai-cli --generate "Spring Boot JPA Repository for PropertyEntity"', output: 'Generating boilerplate... \n\n@Repository\npublic interface PropertyRepository extends JpaRepository<PropertyEntity, Long> {\n    List<PropertyEntity> findByCityAndPriceLessThan(String city, Double maxPrice);\n}\n\n// Code successfully generated and formatted.' },
    'review': { prompt: 'ai-cli --review "commit 8f92a1 - Add Redis caching layer"', output: 'Performing automated code review... \n- Security check: PASSED (No hardcoded credentials found)\n- Performance check: PASSED (TTL configured correctly at 3600s)\n- Style check: 1 warning (Variable "c" should be renamed to "cacheManager").' }
  };

  if (promptBtns.length > 0 && cliOutput) {
    promptBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-prompt');
        const data = aiResponses[key] || aiResponses['explain'];

        promptBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        cliOutput.innerHTML = `<div style="color: var(--bugatti-ice-link); margin-bottom: 8px;">>_ ${data.prompt}</div><div style="color: #e6e6e6; white-space: pre-wrap; font-family: var(--font-mono-code); font-size: 13px; line-height: 1.6;">${data.output}</div>`;
      });
    });
  }
}

/* ==========================================================================
   5. Elite DSA Category Visualizer Tab Manager
   ========================================================================== */
function initDSAVisualizer() {
  const tabBtns = document.querySelectorAll('.dsa-tab-btn');
  const dsaGridContainer = document.getElementById('dsa-grid-container');

  const dsaCategoryData = {
    'trees': {
      infoHtml: `
        <div class="dsa-info">
          <div class="badge-row">
            <span class="badge-pill">TREE TRAVERSALS</span>
            <span class="badge-pill" style="background: var(--primary-coral); color: white; border: none;">O(log n) SEARCH OPTIMIZATION</span>
            <span class="badge-pill">GRAPH BFS / DFS</span>
          </div>
          <h3 class="serif-display" style="font-size: 36px;">Trees & Graphs Traversal</h3>
          <p class="sans-prose dsa-prose">
            Mastery of non-linear data structures. Skilled in implementing Breadth-First Search (BFS), Depth-First Search (DFS), cycle detection, shortest path algorithms (Dijkstra's), and binary search tree balancing for optimal O(log n) lookups.
          </p>
          <div class="visualizer-controls">
            <button id="step-dsa-btn" class="button-coral-pill">STEP ALGORITHM</button>
            <button id="reset-dsa-btn" class="button-transparent-pill">RESET GRAPH</button>
          </div>
        </div>
      `,
      visualHtml: `
        <div class="dsa-visualizer-card" id="dsa-visualizer-content">
          <div class="canvas-container" id="dsa-canvas">
            <div class="tree-node" style="top: 20px; left: 50%; transform: translateX(-50%);">Root</div>
            <div class="tree-node" style="top: 120px; left: 25%;">L-1</div>
            <div class="tree-node" style="top: 120px; left: 75%;">R-1</div>
            <div class="tree-node" style="top: 220px; left: 12%;">L-2A</div>
            <div class="tree-node" style="top: 220px; left: 38%;">L-2B</div>
            <div class="tree-node" style="top: 220px; left: 62%;">R-2A</div>
            <div class="tree-node" style="top: 220px; left: 88%;">R-2B</div>
          </div>
          <div style="margin-top: 24px; font-family: var(--font-mono-code); font-size: 12px; color: var(--muted-on-dark);">
            STATUS: READY // CLICK "STEP ALGORITHM" TO EXECUTE LEVEL-ORDER TRAVERSAL
          </div>
        </div>
      `,
      initFn: () => {
        const stepBtn = document.getElementById('step-dsa-btn');
        const resetBtn = document.getElementById('reset-dsa-btn');
        const nodes = document.querySelectorAll('.tree-node');
        let currentIndex = 0;
        const traversalOrder = [0, 1, 3, 4, 2, 5, 6];

        if (stepBtn && resetBtn && nodes.length > 0) {
          stepBtn.addEventListener('click', () => {
            if (currentIndex < traversalOrder.length) {
              const nodeIndex = traversalOrder[currentIndex];
              nodes.forEach(n => n.classList.remove('active'));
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
    },
    'linkedlist': {
      infoHtml: `
        <div class="dsa-info">
          <div class="badge-row">
            <span class="badge-pill">POINTER REVERSAL</span>
            <span class="badge-pill" style="background: var(--primary-coral); color: white; border: none;">O(1) SPACE COMPLEXITY</span>
            <span class="badge-pill">DOUBLY LINKED LISTS</span>
          </div>
          <h3 class="serif-display" style="font-size: 36px;">Linked Lists & Pointer Manipulation</h3>
          <p class="sans-prose dsa-prose">
            Deep expertise in linear dynamic data structures. Proficient in singly and doubly linked list pointer reversals, Floyd's cycle detection (tortoise and hare), merging K-sorted lists, and LRU cache doubly-linked node eviction mechanics.
          </p>
          <div class="visualizer-controls">
            <button id="reverse-ll-btn" class="button-coral-pill">REVERSE LIST (O(n))</button>
            <button id="reset-ll-btn" class="button-transparent-pill">RESET POINTERS</button>
          </div>
        </div>
      `,
      visualHtml: `
        <div class="dsa-visualizer-card" id="dsa-visualizer-content" style="justify-content: center;">
          <div style="display: flex; align-items: center; justify-content: center; gap: 16px; width: 100%; overflow-x: auto; padding: 32px 0;" id="ll-container">
            <div class="ll-node" style="background: var(--surface-card-navy); border: 2px solid var(--bugatti-ice-link); padding: 16px 24px; border-radius: 12px; font-family: var(--font-mono-code); text-align: center; color: var(--ink-light);">[Head: 12]</div>
            <div class="ll-ptr" style="color: var(--primary-coral); font-family: var(--font-mono-code); font-weight: 700;">&lt;-&gt;</div>
            <div class="ll-node" style="background: var(--surface-card-navy); border: 2px solid var(--bugatti-ice-link); padding: 16px 24px; border-radius: 12px; font-family: var(--font-mono-code); text-align: center; color: var(--ink-light);">[Node: 45]</div>
            <div class="ll-ptr" style="color: var(--primary-coral); font-family: var(--font-mono-code); font-weight: 700;">&lt;-&gt;</div>
            <div class="ll-node" style="background: var(--surface-card-navy); border: 2px solid var(--bugatti-ice-link); padding: 16px 24px; border-radius: 12px; font-family: var(--font-mono-code); text-align: center; color: var(--ink-light);">[Node: 88]</div>
            <div class="ll-ptr" style="color: var(--primary-coral); font-family: var(--font-mono-code); font-weight: 700;">&lt;-&gt;</div>
            <div class="ll-node" style="background: var(--surface-card-navy); border: 2px solid var(--bugatti-ice-link); padding: 16px 24px; border-radius: 12px; font-family: var(--font-mono-code); text-align: center; color: var(--ink-light);">[Tail: 91]</div>
            <div class="ll-ptr" style="color: var(--muted-on-dark); font-family: var(--font-mono-code);">-> null</div>
          </div>
          <div style="margin-top: 24px; font-family: var(--font-mono-code); font-size: 12px; color: var(--muted-on-dark);" id="ll-status">
            STATUS: READY // CLICK "REVERSE LIST" TO INVERT NEXT/PREV POINTERS
          </div>
        </div>
      `,
      initFn: () => {
        const revBtn = document.getElementById('reverse-ll-btn');
        const resetBtn = document.getElementById('reset-ll-btn');
        const container = document.getElementById('ll-container');
        const status = document.getElementById('ll-status');
        let isReversed = false;

        if (revBtn && resetBtn && container) {
          revBtn.addEventListener('click', () => {
            if (!isReversed) { container.style.flexDirection = 'row-reverse'; status.textContent = 'STATUS: REVERSED // POINTERS INVERTED IN O(n) TIME, O(1) SPACE'; isReversed = true; }
          });
          resetBtn.addEventListener('click', () => { container.style.flexDirection = 'row'; status.textContent = 'STATUS: READY // CLICK "REVERSE LIST" TO INVERT NEXT/PREV POINTERS'; isReversed = false; });
        }
      }
    },
    'twopointers': {
      infoHtml: `
        <div class="dsa-info">
          <div class="badge-row">
            <span class="badge-pill">TWO POINTERS</span>
            <span class="badge-pill" style="background: var(--primary-coral); color: white; border: none;">O(n) LINEAR SCAN</span>
            <span class="badge-pill">SLIDING WINDOW</span>
          </div>
          <h3 class="serif-display" style="font-size: 36px;">Two Pointers & Sliding Window</h3>
          <p class="sans-prose dsa-prose">
            Highly optimized linear scanning paradigms. Implementing two-pointer convergence for Two-Sum sorted arrays, trapping rain water, container with most water, and sliding window techniques for longest substring without repeating characters.
          </p>
          <div class="visualizer-controls">
            <button id="step-tp-btn" class="button-coral-pill">STEP POINTERS</button>
            <button id="reset-tp-btn" class="button-transparent-pill">RESET POINTERS</button>
          </div>
        </div>
      `,
      visualHtml: `
        <div class="dsa-visualizer-card" id="dsa-visualizer-content" style="justify-content: center;">
          <div style="display: flex; gap: 16px; margin-bottom: 32px; flex-wrap: wrap; justify-content: center;" id="tp-array">
            <div class="tp-cell" style="background: #1e1e1e; border: 2px solid var(--hairline-strong); padding: 20px 24px; border-radius: 12px; font-family: var(--font-mono-code); font-size: 18px; position: relative; color: white;">2<div class="ptr-tag" id="ptr-left" style="position: absolute; bottom: -30px; left: 50%; transform: translateX(-50%); font-size: 12px; color: var(--primary-coral); font-weight: 700;">[L]</div></div>
            <div class="tp-cell" style="background: #1e1e1e; border: 2px solid var(--hairline-strong); padding: 20px 24px; border-radius: 12px; font-family: var(--font-mono-code); font-size: 18px; color: white;">7</div>
            <div class="tp-cell" style="background: #1e1e1e; border: 2px solid var(--hairline-strong); padding: 20px 24px; border-radius: 12px; font-family: var(--font-mono-code); font-size: 18px; color: white;">11</div>
            <div class="tp-cell" style="background: #1e1e1e; border: 2px solid var(--hairline-strong); padding: 20px 24px; border-radius: 12px; font-family: var(--font-mono-code); font-size: 18px; color: white;">15</div>
            <div class="tp-cell" style="background: #1e1e1e; border: 2px solid var(--hairline-strong); padding: 20px 24px; border-radius: 12px; font-family: var(--font-mono-code); font-size: 18px; color: white;">28</div>
            <div class="tp-cell" style="background: #1e1e1e; border: 2px solid var(--hairline-strong); padding: 20px 24px; border-radius: 12px; font-family: var(--font-mono-code); font-size: 18px; position: relative; color: white;">43<div class="ptr-tag" id="ptr-right" style="position: absolute; bottom: -30px; left: 50%; transform: translateX(-50%); font-size: 12px; color: var(--bugatti-ice-link); font-weight: 700;">[R]</div></div>
          </div>
          <div style="margin-top: 24px; font-family: var(--font-mono-code); font-size: 12px; color: var(--muted-on-dark);" id="tp-status">
            TARGET SUM: 26 // STATUS: READY // CLICK "STEP POINTERS" TO CONVERGE L AND R
          </div>
        </div>
      `,
      initFn: () => {
        const stepBtn = document.getElementById('step-tp-btn');
        const resetBtn = document.getElementById('reset-tp-btn');
        const cells = document.querySelectorAll('.tp-cell');
        const status = document.getElementById('tp-status');
        let l = 0; let r = 5;

        if (stepBtn && resetBtn && cells.length > 0) {
          stepBtn.addEventListener('click', () => {
            document.querySelectorAll('.ptr-tag').forEach(t => t.remove());
            if (l === 0 && r === 5) { r = 4; cells[l].innerHTML += '<div class="ptr-tag" style="position: absolute; bottom: -30px; left: 50%; transform: translateX(-50%); font-size: 12px; color: var(--primary-coral); font-weight: 700;">[L]</div>'; cells[r].innerHTML += '<div class="ptr-tag" style="position: absolute; bottom: -30px; left: 50%; transform: translateX(-50%); font-size: 12px; color: var(--bugatti-ice-link); font-weight: 700;">[R]</div>'; status.textContent = 'SUM: 2 + 28 = 30 > 26 // DECREMENTING R'; }
            else if (l === 0 && r === 4) { r = 3; cells[l].innerHTML += '<div class="ptr-tag" style="position: absolute; bottom: -30px; left: 50%; transform: translateX(-50%); font-size: 12px; color: var(--primary-coral); font-weight: 700;">[L]</div>'; cells[r].innerHTML += '<div class="ptr-tag" style="position: absolute; bottom: -30px; left: 50%; transform: translateX(-50%); font-size: 12px; color: var(--bugatti-ice-link); font-weight: 700;">[R]</div>'; status.textContent = 'SUM: 2 + 15 = 17 < 26 // INCREMENTING L'; }
            else if (l === 0 && r === 3) { l = 2; cells[l].innerHTML += '<div class="ptr-tag" style="position: absolute; bottom: -30px; left: 50%; transform: translateX(-50%); font-size: 12px; color: var(--primary-coral); font-weight: 700;">[L]</div>'; cells[r].innerHTML += '<div class="ptr-tag" style="position: absolute; bottom: -30px; left: 50%; transform: translateX(-50%); font-size: 12px; color: var(--bugatti-ice-link); font-weight: 700;">[R]</div>'; cells[l].style.borderColor = 'var(--primary-coral)'; cells[r].style.borderColor = 'var(--primary-coral)'; status.textContent = 'MATCH FOUND: 11 + 15 = 26 // O(n) TIME COMPLEXITY ACHIEVED'; }
          });
          resetBtn.addEventListener('click', () => { l = 0; r = 5; document.querySelectorAll('.ptr-tag').forEach(t => t.remove()); cells.forEach(c => c.style.borderColor = 'var(--hairline-strong)'); cells[0].innerHTML += '<div class="ptr-tag" style="position: absolute; bottom: -30px; left: 50%; transform: translateX(-50%); font-size: 12px; color: var(--primary-coral); font-weight: 700;">[L]</div>'; cells[5].innerHTML += '<div class="ptr-tag" style="position: absolute; bottom: -30px; left: 50%; transform: translateX(-50%); font-size: 12px; color: var(--bugatti-ice-link); font-weight: 700;">[R]</div>'; status.textContent = 'TARGET SUM: 26 // STATUS: READY // CLICK "STEP POINTERS" TO CONVERGE L AND R'; });
        }
      }
    },
    'bitmanipulation': {
      infoHtml: `
        <div class="dsa-info">
          <div class="badge-row">
            <span class="badge-pill">BITWISE OPERATIONS</span>
            <span class="badge-pill" style="background: var(--primary-coral); color: white; border: none;">O(1) CONSTANT TIME</span>
            <span class="badge-pill">LOW-LEVEL OPTIMIZATION</span>
          </div>
          <h3 class="serif-display" style="font-size: 36px;">Bit Manipulation & Bitwise Math</h3>
          <p class="sans-prose dsa-prose">
            Ultra-fast low-level bitwise operations. Proficient in XOR swap algorithms, finding single numbers in linear time without extra space, Kernighan's algorithm for counting set bits (Hamming Weight), and masking techniques for subset generation.
          </p>
          <div class="visualizer-controls">
            <button id="toggle-bit-btn" class="button-coral-pill">EXECUTE XOR SWAP</button>
            <button id="reset-bit-btn" class="button-transparent-pill">RESET BITS</button>
          </div>
        </div>
      `,
      visualHtml: `
        <div class="dsa-visualizer-card" id="dsa-visualizer-content" style="justify-content: center;">
          <div style="background: var(--surface-card-navy); border: 1px solid var(--hairline-dark); padding: 32px; border-radius: 12px; font-family: var(--font-mono-code); font-size: 20px; line-height: 2; width: 100%; max-width: 400px; text-align: center; color: white;" id="bit-display">
            <div>A = <span style="color: var(--primary-coral);">0101</span> (5)</div>
            <div>B = <span style="color: var(--bugatti-ice-link);">0011</span> (3)</div>
            <div style="border-top: 1px dashed var(--hairline-strong); margin: 16px 0; padding-top: 16px; color: var(--muted-on-dark);">A ^ B (XOR Operation)</div>
            <div id="bit-result" style="color: #5db872; font-size: 28px; font-weight: 700;">0110 (6)</div>
          </div>
          <div style="margin-top: 24px; font-family: var(--font-mono-code); font-size: 12px; color: var(--muted-on-dark);" id="bit-status">
            STATUS: READY // CLICK "EXECUTE XOR SWAP" TO INTERCHANGE A AND B IN O(1) SPACE
          </div>
        </div>
      `,
      initFn: () => {
        const toggleBtn = document.getElementById('toggle-bit-btn');
        const resetBtn = document.getElementById('reset-bit-btn');
        const display = document.getElementById('bit-display');
        const status = document.getElementById('bit-status');
        let step = 0;

        if (toggleBtn && resetBtn && display) {
          toggleBtn.addEventListener('click', () => {
            if (step === 0) { display.innerHTML = `<div>A = <span style="color: var(--primary-coral);">0110</span> (A ^ B)</div><div>B = <span style="color: var(--bugatti-ice-link);">0011</span> (3)</div><div style="border-top: 1px dashed var(--hairline-strong); margin: 16px 0; padding-top: 16px; color: var(--muted-on-dark);">B = A ^ B</div><div style="color: var(--bugatti-ice-link); font-size: 28px; font-weight: 700;">0101 (5)</div>`; status.textContent = 'STEP 1: B becomes 5 // CLICK AGAIN FOR FINAL SWAP'; step++; }
            else if (step === 1) { display.innerHTML = `<div>A = <span style="color: var(--bugatti-ice-link);">0011</span> (3)</div><div>B = <span style="color: var(--primary-coral);">0101</span> (5)</div><div style="border-top: 1px dashed var(--hairline-strong); margin: 16px 0; padding-top: 16px; color: #5db872;">SWAP COMPLETE</div><div style="color: #5db872; font-size: 24px; font-weight: 700;">A=3, B=5 (0 EXTRA SPACE)</div>`; status.textContent = 'STATUS: XOR SWAP SUCCESSFUL IN O(1) CONSTANT TIME'; step++; }
          });
          resetBtn.addEventListener('click', () => { step = 0; display.innerHTML = `<div>A = <span style="color: var(--primary-coral);">0101</span> (5)</div><div>B = <span style="color: var(--bugatti-ice-link);">0011</span> (3)</div><div style="border-top: 1px dashed var(--hairline-strong); margin: 16px 0; padding-top: 16px; color: var(--muted-on-dark);">A ^ B (XOR Operation)</div><div id="bit-result" style="color: #5db872; font-size: 28px; font-weight: 700;">0110 (6)</div>`; status.textContent = 'STATUS: READY // CLICK "EXECUTE XOR SWAP" TO INTERCHANGE A AND B IN O(1) SPACE'; });
        }
      }
    },
    'recursion': {
      infoHtml: `
        <div class="dsa-info">
          <div class="badge-row">
            <span class="badge-pill">RECURSION & BACKTRACKING</span>
            <span class="badge-pill" style="background: var(--primary-coral); color: white; border: none;">STATE SPACE TREE</span>
            <span class="badge-pill">PRUNING OPTIMIZATION</span>
          </div>
          <h3 class="serif-display" style="font-size: 36px;">Recursion & Backtracking</h3>
          <p class="sans-prose dsa-prose">
            Exhaustive state space exploration with intelligent pruning. Skilled in solving complex combinatorial challenges including N-Queens, Sudoku Solver, Word Search, Subset/Permutation generation, and Graph Coloring algorithms.
          </p>
          <div class="visualizer-controls">
            <button id="step-rec-btn" class="button-coral-pill">STEP N-QUEENS</button>
            <button id="reset-rec-btn" class="button-transparent-pill">RESET BOARD</button>
          </div>
        </div>
      `,
      visualHtml: `
        <div class="dsa-visualizer-card" id="dsa-visualizer-content" style="justify-content: center;">
          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; background: var(--hairline-strong); padding: 8px; border-radius: 12px; width: 220px; height: 220px;" id="queens-board">
            <div class="q-cell" style="background: #181715; display: flex; align-items: center; justify-content: center; font-size: 24px;"></div><div class="q-cell" style="background: #262522; display: flex; align-items: center; justify-content: center; font-size: 24px;"></div><div class="q-cell" style="background: #181715; display: flex; align-items: center; justify-content: center; font-size: 24px;"></div><div class="q-cell" style="background: #262522; display: flex; align-items: center; justify-content: center; font-size: 24px;"></div>
            <div class="q-cell" style="background: #262522; display: flex; align-items: center; justify-content: center; font-size: 24px;"></div><div class="q-cell" style="background: #181715; display: flex; align-items: center; justify-content: center; font-size: 24px;"></div><div class="q-cell" style="background: #262522; display: flex; align-items: center; justify-content: center; font-size: 24px;"></div><div class="q-cell" style="background: #181715; display: flex; align-items: center; justify-content: center; font-size: 24px;"></div>
            <div class="q-cell" style="background: #181715; display: flex; align-items: center; justify-content: center; font-size: 24px;"></div><div class="q-cell" style="background: #262522; display: flex; align-items: center; justify-content: center; font-size: 24px;"></div><div class="q-cell" style="background: #181715; display: flex; align-items: center; justify-content: center; font-size: 24px;"></div><div class="q-cell" style="background: #262522; display: flex; align-items: center; justify-content: center; font-size: 24px;"></div>
            <div class="q-cell" style="background: #262522; display: flex; align-items: center; justify-content: center; font-size: 24px;"></div><div class="q-cell" style="background: #181715; display: flex; align-items: center; justify-content: center; font-size: 24px;"></div><div class="q-cell" style="background: #262522; display: flex; align-items: center; justify-content: center; font-size: 24px;"></div><div class="q-cell" style="background: #181715; display: flex; align-items: center; justify-content: center; font-size: 24px;"></div>
          </div>
          <div style="margin-top: 24px; font-family: var(--font-mono-code); font-size: 12px; color: var(--muted-on-dark);" id="rec-status">
            STATUS: READY // CLICK "STEP N-QUEENS" TO EXPLORE BACKTRACKING STATE TREE
          </div>
        </div>
      `,
      initFn: () => {
        const stepBtn = document.getElementById('step-rec-btn');
        const resetBtn = document.getElementById('reset-rec-btn');
        const cells = document.querySelectorAll('.q-cell');
        const status = document.getElementById('rec-status');
        let qStep = 0;

        if (stepBtn && resetBtn && cells.length > 0) {
          stepBtn.addEventListener('click', () => {
            if (qStep === 0) { cells[1].innerHTML = '♕'; cells[1].style.color = 'var(--primary-coral)'; status.textContent = 'PLACED Q1 AT (0,1) // EXPLORING ROW 1'; qStep++; }
            else if (qStep === 1) { cells[7].innerHTML = '♕'; cells[7].style.color = 'var(--bugatti-ice-link)'; status.textContent = 'PLACED Q2 AT (1,3) // EXPLORING ROW 2'; qStep++; }
            else if (qStep === 2) { cells[8].innerHTML = '♕'; cells[8].style.color = '#5db872'; status.textContent = 'PLACED Q3 AT (2,0) // EXPLORING ROW 3'; qStep++; }
            else if (qStep === 3) { cells[14].innerHTML = '♕'; cells[14].style.color = '#ffbd2e'; status.textContent = 'PLACED Q4 AT (3,2) // 4-QUEENS SOLUTION FOUND!'; qStep++; }
          });
          resetBtn.addEventListener('click', () => { qStep = 0; cells.forEach(c => c.innerHTML = ''); status.textContent = 'STATUS: READY // CLICK "STEP N-QUEENS" TO EXPLORE BACKTRACKING STATE TREE'; });
        }
      }
    },
    'heaps': {
      infoHtml: `
        <div class="dsa-info">
          <div class="badge-row">
            <span class="badge-pill">PRIORITY QUEUES</span>
            <span class="badge-pill" style="background: var(--primary-coral); color: white; border: none;">O(log n) INSERT / EXTRACT</span>
            <span class="badge-pill">BINARY HEAPS</span>
          </div>
          <h3 class="serif-display" style="font-size: 36px;">Heaps & Priority Queues</h3>
          <p class="sans-prose dsa-prose">
            Efficient priority-based scheduling and streaming metrics. Implementing Min-Heaps and Max-Heaps for Kth Largest Element, Merge K Sorted Lists, Median of Data Stream, and Dijkstra's shortest path priority queue relaxation.
          </p>
          <div class="visualizer-controls">
            <button id="extract-heap-btn" class="button-coral-pill">EXTRACT MAX (O(log n))</button>
            <button id="reset-heap-btn" class="button-transparent-pill">RESET HEAP</button>
          </div>
        </div>
      `,
      visualHtml: `
        <div class="dsa-visualizer-card" id="dsa-visualizer-content" style="justify-content: center;">
          <div class="canvas-container" style="height: 240px; width: 100%; position: relative;" id="heap-canvas">
            <div class="tree-node heap-node" id="h-root" style="top: 20px; left: 50%; transform: translateX(-50%); background: var(--primary-coral); border-color: var(--primary-coral); color: white;">99</div>
            <div class="tree-node heap-node" id="h-l" style="top: 120px; left: 30%; color: white;">72</div>
            <div class="tree-node heap-node" id="h-r" style="top: 120px; left: 70%; color: white;">65</div>
            <div class="tree-node heap-node" id="h-ll" style="top: 200px; left: 15%; color: white;">45</div>
            <div class="tree-node heap-node" id="h-lr" style="top: 200px; left: 45%; color: white;">30</div>
          </div>
          <div style="margin-top: 24px; font-family: var(--font-mono-code); font-size: 12px; color: var(--muted-on-dark);" id="heap-status">
            STATUS: MAX-HEAP READY // CLICK "EXTRACT MAX" TO POP ROOT AND HEAPIFY DOWN
          </div>
        </div>
      `,
      initFn: () => {
        const extBtn = document.getElementById('extract-heap-btn');
        const resetBtn = document.getElementById('reset-heap-btn');
        const root = document.getElementById('h-root');
        const l = document.getElementById('h-l');
        const last = document.getElementById('h-lr');
        const status = document.getElementById('heap-status');
        let hStep = 0;

        if (extBtn && resetBtn && root) {
          extBtn.addEventListener('click', () => {
            if (hStep === 0) { root.textContent = '30'; last.style.display = 'none'; root.style.background = 'var(--canvas-void)'; status.textContent = 'EXTRACTED 99 // MOVED LAST NODE (30) TO ROOT // HEAPIFYING DOWN...'; hStep++; }
            else if (hStep === 1) { root.textContent = '72'; l.textContent = '30'; root.style.background = 'var(--primary-coral)'; status.textContent = 'HEAPIFY DOWN COMPLETE // SWAPPED 30 AND 72 // O(log n) ACHIEVED'; hStep++; }
          });
          resetBtn.addEventListener('click', () => { hStep = 0; root.textContent = '99'; l.textContent = '72'; last.style.display = 'flex'; root.style.background = 'var(--primary-coral)'; status.textContent = 'STATUS: MAX-HEAP READY // CLICK "EXTRACT MAX" TO POP ROOT AND HEAPIFY DOWN'; });
        }
      }
    },
    'stacksqueues': {
      infoHtml: `
        <div class="dsa-info">
          <div class="badge-row">
            <span class="badge-pill">LIFO / FIFO BUFFERS</span>
            <span class="badge-pill" style="background: var(--primary-coral); color: white; border: none;">O(1) PUSH / POP</span>
            <span class="badge-pill">MONOTONIC STACKS & DEQUE</span>
          </div>
          <h3 class="serif-display" style="font-size: 36px;">Stacks, Queues & Deque</h3>
          <p class="sans-prose dsa-prose">
            Advanced linear buffers and monotonic parsing structures. Proficient in Monotonic Stacks (Next Greater Element, Largest Rectangle in Histogram), Sliding Window Maximum using Deque, Circular Queues, and LRU/LFU cache implementations.
          </p>
          <div class="visualizer-controls">
            <button id="push-sq-btn" class="button-coral-pill">PUSH ELEMENT</button>
            <button id="pop-sq-btn" class="button-transparent-pill">POP ELEMENT</button>
          </div>
        </div>
      `,
      visualHtml: `
        <div class="dsa-visualizer-card" id="dsa-visualizer-content" style="justify-content: center;">
          <div style="display: flex; gap: 32px; width: 100%; max-width: 500px; justify-content: space-around; flex-wrap: wrap;">
            <div style="display: flex; flex-direction: column; align-items: center;">
              <div style="font-family: var(--font-mono-code); font-size: 14px; color: var(--primary-coral); margin-bottom: 12px;">STACK (LIFO)</div>
              <div style="border: 3px solid var(--hairline-strong); border-top: none; width: 120px; min-height: 180px; display: flex; flex-direction: column-reverse; align-items: center; padding: 8px; gap: 8px; background: #141414; border-radius: 0 0 12px 12px;" id="stack-buf">
                <div class="sq-item" style="width: 100%; background: var(--surface-card-navy); border: 1px solid var(--bugatti-ice-link); padding: 8px; text-align: center; font-family: var(--font-mono-code); border-radius: 6px; color: white;">[10]</div>
                <div class="sq-item" style="width: 100%; background: var(--surface-card-navy); border: 1px solid var(--bugatti-ice-link); padding: 8px; text-align: center; font-family: var(--font-mono-code); border-radius: 6px; color: white;">[20]</div>
              </div>
            </div>

            <div style="display: flex; flex-direction: column; align-items: center;">
              <div style="font-family: var(--font-mono-code); font-size: 14px; color: var(--bugatti-ice-link); margin-bottom: 12px;">DEQUE (FIFO / LIFO)</div>
              <div style="border: 3px solid var(--hairline-strong); border-left: none; border-right: none; height: 80px; width: 220px; display: flex; align-items: center; padding: 8px; gap: 8px; background: #141414; margin-top: 50px;" id="deque-buf">
                <div class="sq-item" style="background: var(--surface-card-navy); border: 1px solid var(--primary-coral); padding: 12px 16px; text-align: center; font-family: var(--font-mono-code); border-radius: 6px; color: white;">[A]</div>
                <div class="sq-item" style="background: var(--surface-card-navy); border: 1px solid var(--primary-coral); padding: 12px 16px; text-align: center; font-family: var(--font-mono-code); border-radius: 6px; color: white;">[B]</div>
              </div>
            </div>
          </div>
          <div style="margin-top: 32px; font-family: var(--font-mono-code); font-size: 12px; color: var(--muted-on-dark);" id="sq-status">
            STATUS: READY // CLICK "PUSH" OR "POP" TO MUTATE STACK AND DEQUE BUFFERS
          </div>
        </div>
      `,
      initFn: () => {
        const pushBtn = document.getElementById('push-sq-btn');
        const popBtn = document.getElementById('pop-sq-btn');
        const stackBuf = document.getElementById('stack-buf');
        const dequeBuf = document.getElementById('deque-buf');
        const status = document.getElementById('sq-status');
        let count = 30; let dCount = 67;

        if (pushBtn && popBtn && stackBuf) {
          pushBtn.addEventListener('click', () => {
            const sItem = document.createElement('div'); sItem.className = 'sq-item'; sItem.style = 'width: 100%; background: var(--surface-card-navy); border: 1px solid var(--bugatti-ice-link); padding: 8px; text-align: center; font-family: var(--font-mono-code); border-radius: 6px; color: white;'; sItem.textContent = `[${count}]`; stackBuf.appendChild(sItem);
            const dItem = document.createElement('div'); dItem.className = 'sq-item'; dItem.style = 'background: var(--surface-card-navy); border: 1px solid var(--primary-coral); padding: 12px 16px; text-align: center; font-family: var(--font-mono-code); border-radius: 6px; color: white;'; dItem.textContent = `[${String.fromCharCode(dCount)}]`; dequeBuf.appendChild(dItem);
            status.textContent = `PUSHED [${count}] TO STACK TOP // PUSHED [${String.fromCharCode(dCount)}] TO DEQUE TAIL`; count += 10; dCount++;
          });
          popBtn.addEventListener('click', () => {
            if (stackBuf.children.length > 0) stackBuf.removeChild(stackBuf.lastChild);
            if (dequeBuf.children.length > 0) dequeBuf.removeChild(dequeBuf.firstChild);
            status.textContent = 'POPPED FROM STACK TOP (LIFO) // POPPED FROM DEQUE HEAD (FIFO)';
          });
        }
      }
    }
  };

  if (tabBtns.length > 0 && dsaGridContainer) {
    // Initialize default tab
    if (dsaCategoryData['trees'] && dsaCategoryData['trees'].initFn) {
      dsaCategoryData['trees'].initFn();
    }

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => {
          b.classList.remove('active');
          b.style.color = 'var(--muted-on-dark)';
          b.style.borderColor = 'var(--hairline-dark)';
        });

        btn.classList.add('active');
        btn.style.color = 'var(--bugatti-ice-link)';
        btn.style.borderColor = 'var(--bugatti-ice-link)';

        const key = btn.getAttribute('data-dsa');
        const data = dsaCategoryData[key] || dsaCategoryData['trees'];

        dsaGridContainer.innerHTML = data.infoHtml + data.visualHtml;
        if (data.initFn) data.initFn();
      });
    });
  }
}
