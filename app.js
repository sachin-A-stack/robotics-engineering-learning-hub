(() => {
  const STORAGE_KEY = 'robotics-learning-hub-v1';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const safeParse = (value, fallback) => { try { return value ? JSON.parse(value) : fallback; } catch { return fallback; } };
  const state = safeParse(localStorage.getItem(STORAGE_KEY), {completed: [], bookmarks: [], notes: {}, quizResults: {}, projectChecks: {}, theme: 'light'});
  const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  const modules = window.CURRICULUM;
  const lessons = window.LESSONS;
  let toastTimer;

  function toast(message) {
    const el = $('#toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }
  function esc(text = '') {
    return String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function statusLabel(status) {
    return status === 'full' ? 'Lessons ready' : status === 'intro' ? 'Introduction' : 'Planned';
  }
  function statusClass(status) { return status === 'full' ? 'status-full' : status === 'intro' ? 'status-intro' : 'status-planned'; }
  function completedCount() { return state.completed.length; }
  function availableLessonCount() { return Object.keys(lessons).length; }
  function progressPercent() { return availableLessonCount() ? Math.round(completedCount() / availableLessonCount() * 100) : 0; }
  function moduleLessons(module) { return (module.lessons || []).map(id => ({id, ...lessons[id]})).filter(x => x.title); }

  function renderSidebar() {
    const nav = $('#sidebar-nav');
    const current = location.hash || '#/';
    nav.innerHTML = `
      <a class="nav-link nav-primary ${current === '#/' ? 'active' : ''}" href="#/"><span class="nav-icon">⌂</span><span>Home</span></a>
      <a class="nav-link nav-primary ${current.startsWith('#/dashboard') ? 'active' : ''}" href="#/dashboard"><span class="nav-icon">▦</span><span>Learning dashboard</span></a>
      <div class="nav-section-title">CURRICULUM <span>${modules.length}</span></div>
      ${modules.map(m => `<a class="nav-link module-nav ${current.includes(`/module/${m.slug}`) ? 'active' : ''}" href="#/module/${m.slug}"><span class="module-number">${m.id}</span><span class="module-nav-title">${esc(m.title)}</span><span class="nav-status-dot ${m.status}"></span></a>`).join('')}
      <div class="nav-section-title">REFERENCE <span> </span></div>
      <a class="nav-link ${current.startsWith('#/projects') ? 'active' : ''}" href="#/projects"><span class="nav-icon">▤</span><span>Project library</span></a>
      <a class="nav-link ${current.startsWith('#/resources') ? 'active' : ''}" href="#/resources"><span class="nav-icon">↗</span><span>Official resources</span></a>
      <a class="nav-link ${current.startsWith('#/compatibility') ? 'active' : ''}" href="#/compatibility"><span class="nav-icon">⚙</span><span>Version compatibility</span></a>
    `;
    $('#sidebar-progress-text').textContent = `${progressPercent()}%`;
    $('#sidebar-progress-bar').style.width = `${progressPercent()}%`;
  }

  function statusBadge(status) { return `<span class="status-badge ${statusClass(status)}"><span class="status-dot"></span>${statusLabel(status)}</span>`; }
  function lessonLink(id, lesson) {
    const done = state.completed.includes(id);
    const bookmarked = state.bookmarks.includes(id);
    return `<a class="lesson-row" href="#/lesson/${id}"><span class="lesson-row-icon ${done ? 'done' : ''}">${done ? '✓' : '↗'}</span><span class="lesson-row-copy"><strong>${esc(lesson.title)}</strong><small>${esc(lesson.level)} · ${esc(lesson.time)}</small></span>${bookmarked ? '<span class="bookmark-indicator">★</span>' : ''}<span class="row-chevron">›</span></a>`;
  }

  function renderHome() {
    const lessonDone = completedCount();
    const readyModules = modules.filter(m => m.status === 'full').length;
    const learningModules = modules.filter(m => m.status === 'intro').length;
    return `
      <div class="page-header home-header">
        <div class="eyebrow">PERSONAL ENGINEERING CURRICULUM</div>
        <h1>Robotics Engineering<br/><span>Learning Hub</span></h1>
        <p class="page-lead">A structured path from programming and electronics to ROS 2, simulation, control and autonomous robots.</p>
        <div class="hero-actions"><a class="button button-primary" href="#/module/start-here">Start learning <span>→</span></a><a class="button button-secondary" href="#/dashboard">View my progress</a></div>
      </div>
      <div class="home-stat-grid">
        <div class="stat-card"><span class="stat-label">Curriculum modules</span><strong>${modules.length}</strong><small>Full robotics learning map</small></div>
        <div class="stat-card"><span class="stat-label">Lessons available now</span><strong>${availableLessonCount()}</strong><small>Practical starter lessons</small></div>
        <div class="stat-card"><span class="stat-label">Lessons completed</span><strong>${lessonDone}</strong><small>Saved in this browser</small></div>
        <div class="stat-card"><span class="stat-label">Modules with content</span><strong>${readyModules + learningModules}</strong><small>${readyModules} developed · ${learningModules} introductory</small></div>
      </div>
      <section class="content-section section-spaced">
        <div class="section-heading"><div><div class="eyebrow">LEARNING METHOD</div><h2>Understand it. Build it. Test it.</h2><p>Each practical lesson connects the concept to code, terminal output and an engineering task.</p></div></div>
        <div class="learning-flow"><div><span>01</span><strong>Concept</strong><small>Build a mental model</small></div><b>→</b><div><span>02</span><strong>Diagram</strong><small>See the system</small></div><b>→</b><div><span>03</span><strong>Code</strong><small>Implement it</small></div><b>→</b><div><span>04</span><strong>Verify</strong><small>Inspect the output</small></div><b>→</b><div><span>05</span><strong>Build</strong><small>Apply it in a task</small></div></div>
      </section>
      <section class="content-section section-spaced">
        <div class="section-heading"><div><div class="eyebrow">STARTING POINT</div><h2>Recommended first steps</h2><p>Follow the sequence, but revisit earlier material whenever a project requires it.</p></div><a class="text-link" href="#/dashboard">Open dashboard →</a></div>
        <div class="recommended-grid">
          ${[['00','Start Here','Understand the complete robot system lifecycle.','start-here'],['01','Prepare your environment','Check Ubuntu, ROS 2 and development tools safely.','development-setup'],['07','Learn ROS 2','Create nodes and exchange messages with Python and C++.','ros2']].map(([n,t,d,s]) => `<a class="recommend-card" href="#/module/${s}"><span class="card-index">MODULE ${n}</span><strong>${t}</strong><p>${d}</p><span class="card-link">Open module →</span></a>`).join('')}
        </div>
      </section>
      <section class="content-section section-spaced">
        <div class="section-heading"><div><div class="eyebrow">COMPLETE ROADMAP</div><h2>Explore the curriculum</h2><p>All 22 modules are mapped. Content labels show what is developed now and what is scheduled for expansion.</p></div><div class="legend"><span class="legend-item"><i class="legend-dot full"></i>Lessons ready</span><span class="legend-item"><i class="legend-dot intro"></i>Introduction</span><span class="legend-item"><i class="legend-dot planned"></i>Planned</span></div></div>
        <div class="module-grid">${modules.map(moduleCard).join('')}</div>
      </section>
      <section class="content-section section-spaced note-panel"><div><div class="eyebrow">ENGINEERING PRINCIPLE</div><h2>Learn the whole robot, not just one framework.</h2><p>ROS 2 connects software components, but real robotics also needs mathematics, mechanics, electronics, embedded systems, control theory and careful testing.</p></div><img src="assets/robot-loop.svg" alt="Robot system lifecycle illustration"/></section>
      <p class="small-muted">Course status: this is the first working release. Planned modules are visible as a roadmap and are not presented as completed courses.</p>
    `;
  }

  function moduleCard(m) {
    const nLessons = moduleLessons(m).length;
    return `<a class="module-card" href="#/module/${m.slug}"><div class="module-card-top"><span class="module-card-number">${m.id}</span>${statusBadge(m.status)}</div><h3>${esc(m.title)}</h3><p>${esc(m.description)}</p><div class="module-card-bottom"><span>${nLessons ? `${nLessons} lesson${nLessons > 1 ? 's' : ''} available` : `${m.topics.length} topic areas`}</span><span>→</span></div></a>`;
  }

  function renderModule(slug) {
    const m = modules.find(item => item.slug === slug);
    if (!m) return renderNotFound();
    const moduleLessonList = moduleLessons(m);
    const next = modules.find(item => Number(item.id) > Number(m.id));
    const previous = [...modules].reverse().find(item => Number(item.id) < Number(m.id));
    return `
      <div class="breadcrumbs"><a href="#/">Home</a><span>/</span><span>Module ${m.id}</span></div>
      <div class="module-page-heading"><div class="module-big-number">${m.id}</div><div><div class="eyebrow">MODULE ${m.id} · ${esc(m.level.toUpperCase())}</div><h1>${esc(m.title)}</h1><p class="page-lead">${esc(m.description)}</p><div class="heading-meta">${statusBadge(m.status)}<span>${m.topics.length} topic areas</span>${moduleLessonList.length ? `<span>${moduleLessonList.length} lessons available</span>` : ''}</div></div></div>
      <section class="content-section section-spaced"><div class="section-heading"><div><div class="eyebrow">WHAT YOU WILL LEARN</div><h2>Module topics</h2></div></div><div class="topic-grid">${m.topics.map((t,i) => `<div class="topic-item"><span>${String(i+1).padStart(2,'0')}</span><p>${esc(t)}</p></div>`).join('')}</div>${slug === 'tf2-rviz' ? '<img class="lesson-diagram module-diagram" src="assets/tf-tree.svg" alt="Example TF2 frame tree from map to odom, base_link, laser_frame and camera_frame."/><p class="caption">Example frame tree: each child frame is expressed relative to its parent frame.</p>' : ''}</section>
      <section class="content-section section-spaced"><div class="section-heading"><div><div class="eyebrow">LESSON CONTENT</div><h2>Lessons in this module</h2><p>${moduleLessonList.length ? 'Open a lesson to study the concept and complete the practical task.' : 'The topic map is included now. Detailed lessons for this module are part of the planned content expansion.'}</p></div></div>
      ${moduleLessonList.length ? `<div class="lesson-list">${moduleLessonList.map(l => lessonLink(l.id,l)).join('')}</div>` : `<div class="planned-panel"><div class="planned-icon">≡</div><div><strong>Lesson development planned</strong><p>This module is part of the complete curriculum. Its topic map is available, but detailed lessons have not been written yet. The content status is intentionally shown as planned.</p><a class="text-link" href="#/resources">Explore official learning resources →</a></div></div>`}</section>
      <section class="module-next-row"><div>${previous ? `<small>PREVIOUS MODULE</small><a href="#/module/${previous.slug}">← ${esc(previous.title)}</a>` : '<small>START OF CURRICULUM</small><span>Begin here</span>'}</div><div class="next-align">${next ? `<small>NEXT MODULE</small><a href="#/module/${next.slug}">${esc(next.title)} →</a>` : '<small>END OF CURRICULUM</small><span>Project practice</span>'}</div></section>
    `;
  }

  function renderLesson(id) {
    const lesson = lessons[id];
    if (!lesson) return renderNotFound();
    const m = modules.find(item => item.id === lesson.module);
    const done = state.completed.includes(id);
    const saved = state.bookmarks.includes(id);
    const quizResult = state.quizResults[id];
    return `
      <div class="breadcrumbs"><a href="#/">Home</a><span>/</span><a href="#/module/${m.slug}">Module ${m.id}: ${esc(m.title)}</a><span>/</span><span>Lesson</span></div>
      <article class="lesson-page">
        <div class="lesson-header"><div class="eyebrow">MODULE ${m.id} · ${esc(lesson.level.toUpperCase())}</div><h1>${esc(lesson.title)}</h1><p class="page-lead">${esc(lesson.summary)}</p><div class="heading-meta"><span>◷ ${esc(lesson.time)}</span><span>${done ? '<span class="completed-label">✓ Completed</span>' : 'Practical lesson'}</span></div></div>
        <div class="lesson-layout"><div class="lesson-body">${lesson.sections}</div><aside class="lesson-aside"><div class="aside-card"><strong>Lesson checklist</strong><p>Mark this lesson complete after attempting the practical task.</p><button class="button ${done ? 'button-complete' : 'button-primary'} full-width" id="complete-lesson">${done ? '✓ Completed' : 'Mark as complete'}</button><button class="button button-secondary full-width top-gap" id="bookmark-lesson">${saved ? '★ Bookmarked' : '☆ Add bookmark'}</button><div class="aside-divider"></div><label class="form-label" for="lesson-notes">My notes</label><textarea id="lesson-notes" class="notes-input" placeholder="Write your own notes here…">${esc(state.notes[id] || '')}</textarea><span class="autosave-label" id="notes-save-state">Saved in this browser</span></div><div class="aside-card"><strong>Learning tip</strong><p>Run the commands yourself. Compare your output with the example and note any differences caused by your installed version.</p></div></aside></div>
        <section class="quiz-panel"><div class="eyebrow">KNOWLEDGE CHECK</div><h2>Check your understanding</h2><p>${esc(lesson.quiz.question)}</p><div class="quiz-options">${lesson.quiz.options.map((option,i) => `<label class="quiz-option"><input type="radio" name="quiz-answer" value="${i}" ${quizResult && quizResult.selected === i ? 'checked' : ''}/><span>${esc(option)}</span></label>`).join('')}</div><button class="button button-primary" id="submit-quiz">Check answer</button><div id="quiz-feedback" class="quiz-feedback ${quizResult ? (quizResult.correct ? 'correct' : 'incorrect') : ''}">${quizResult ? `${quizResult.correct ? 'Correct.' : 'Not quite.'} ${esc(lesson.quiz.explanation)}` : ''}</div></section>
        <div class="lesson-bottom-nav"><a href="#/module/${m.slug}">← Back to ${esc(m.title)}</a><a href="#/dashboard">View learning dashboard →</a></div>
      </article>
    `;
  }

  function renderDashboard() {
    const completed = state.completed.map(id => ({id, ...lessons[id]})).filter(l => l.title);
    const bookmarks = state.bookmarks.map(id => ({id, ...lessons[id]})).filter(l => l.title);
    const notesCount = Object.values(state.notes).filter(n => n && n.trim()).length;
    const pct = progressPercent();
    return `
      <div class="breadcrumbs"><a href="#/">Home</a><span>/</span><span>My learning</span></div>
      <div class="page-header compact-header"><div class="eyebrow">YOUR WORKSPACE</div><h1>Learning dashboard</h1><p class="page-lead">Your progress, saved lessons and notes are stored locally in this browser.</p></div>
      <div class="dashboard-overview"><div class="dashboard-progress-card"><div><span class="stat-label">Available lesson progress</span><strong>${pct}%</strong><p>${completed.length} of ${availableLessonCount()} currently available lessons completed</p></div><div class="large-progress-track"><span style="width:${pct}%"></span></div></div><div class="dashboard-mini-stat"><span>Bookmarks</span><strong>${bookmarks.length}</strong></div><div class="dashboard-mini-stat"><span>Notes saved</span><strong>${notesCount}</strong></div><div class="dashboard-mini-stat"><span>Quiz attempts</span><strong>${Object.keys(state.quizResults).length}</strong></div></div>
      <div class="dashboard-columns"><section class="content-section"><div class="section-heading"><div><div class="eyebrow">CONTINUE LEARNING</div><h2>Available lessons</h2></div></div><div class="lesson-list">${Object.entries(lessons).map(([id,l]) => lessonLink(id,l)).join('')}</div></section><section class="content-section"><div class="section-heading"><div><div class="eyebrow">YOUR SAVED ITEMS</div><h2>Bookmarks</h2></div></div>${bookmarks.length ? `<div class="lesson-list">${bookmarks.map(l => lessonLink(l.id,l)).join('')}</div>` : '<div class="empty-state"><span>☆</span><strong>No bookmarks yet</strong><p>Save a lesson using the bookmark button while studying.</p></div>'}<div class="section-heading dashboard-notes-heading"><div><div class="eyebrow">YOUR NOTES</div><h2>Recent notes</h2></div></div>${notesCount ? Object.entries(state.notes).filter(([,n]) => n && n.trim()).map(([id,n]) => `<a class="note-preview" href="#/lesson/${id}"><strong>${esc(lessons[id]?.title || id)}</strong><p>${esc(n.slice(0,140))}${n.length > 140 ? '…' : ''}</p></a>`).join('') : '<p class="small-muted">Notes you add inside a lesson will appear here.</p>'}</section></div>
      <div class="callout"><strong>Progress note</strong><p>Progress currently counts the six practical lessons included in this first release. The 22-module curriculum map is broader than the lesson count; planned modules are not counted as completed course content.</p></div>
      <div class="dashboard-actions"><button class="button button-secondary" id="export-progress">Export my progress</button><button class="button button-danger" id="reset-progress">Reset local progress</button></div>
    `;
  }

  const PROJECTS = [
    {id:'p1',level:'Beginner',title:'ROS 2 topic monitor',desc:'Create a publisher and subscriber, inspect the graph and save a short terminal recording.',checks:['Create a package','Publish a typed message','Subscribe and print received data','Verify topic type and frequency']},
    {id:'p2',level:'Beginner',title:'URDF mobile robot model',desc:'Describe a simple differential-drive robot and visualize its links and joints.',checks:['Sketch the chassis and wheel layout','Create a URDF with links and joints','Add visual and collision geometry','View the model in RViz']},
    {id:'p3',level:'Intermediate',title:'Differential-drive simulation',desc:'Spawn a two-wheel robot, command velocity and inspect its movement in simulation.',checks:['Create a robot description','Prepare a simulation world','Connect the drive system','Test commands and odometry']},
    {id:'p4',level:'Intermediate',title:'ESP32 sensor bridge',desc:'Read a low-voltage sensor and pass its measurements into a ROS 2 application.',checks:['Read the sensor safely','Define a serial message format','Write a host-side ROS 2 node','Verify and log the measurements']},
    {id:'p5',level:'Advanced',title:'Autonomous mobile robot',desc:'Combine mapping, localization, planning and obstacle avoidance in a mobile robot simulation.',checks:['Create a robot model','Configure sensors and odometry','Build a map','Configure localization and navigation','Test recovery behaviours']},
    {id:'p6',level:'Advanced',title:'6-DOF robotic arm pick-and-place',desc:'Build a simulated manipulator workflow using robot description, MoveIt 2 and trajectory execution.',checks:['Model the kinematic chain','Create URDF and SRDF','Configure motion planning','Add a gripper','Test collision-aware pick-and-place']}
  ];
  function renderProjects() {
    return `<div class="breadcrumbs"><a href="#/">Home</a><span>/</span><span>Project library</span></div><div class="page-header compact-header"><div class="eyebrow">LEARN BY BUILDING</div><h1>Project library</h1><p class="page-lead">A practical ladder from small ROS 2 exercises to integrated autonomous systems.</p></div><div class="project-grid">${PROJECTS.map(p => {const checks = state.projectChecks[p.id] || []; const n = checks.length; return `<article class="project-card"><div class="project-card-top"><span class="level-tag">${p.level}</span><span class="project-progress-text">${n}/${p.checks.length} tasks</span></div><h2>${p.title}</h2><p>${p.desc}</p><div class="small-progress"><span style="width:${n/p.checks.length*100}%"></span></div><details><summary>Project checklist</summary><div class="project-checklist">${p.checks.map((c,i) => `<label><input type="checkbox" data-project="${p.id}" data-check="${i}" ${checks.includes(i) ? 'checked' : ''}/><span>${c}</span></label>`).join('')}</div></details></article>`;}).join('')}</div><div class="callout section-spaced"><strong>Project rule</strong><p>For each project, document the objective, system architecture, components, software dependencies, expected behaviour, tests and limitations. A working demo is stronger when you can explain why it works.</p></div>`;
  }

  function renderResources() {
    return `<div class="breadcrumbs"><a href="#/">Home</a><span>/</span><span>Official resources</span></div><div class="page-header compact-header"><div class="eyebrow">REFERENCE LIBRARY</div><h1>Official learning resources</h1><p class="page-lead">Use primary documentation for installation commands, APIs and version-specific behaviour. These links are starting points, not a replacement for the guided lessons.</p></div><div class="resource-list">${window.RESOURCE_LINKS.map(r => `<a class="resource-row" href="${r.url}" target="_blank" rel="noreferrer"><div><span class="resource-kind">${esc(r.kind)}</span><strong>${esc(r.name)}</strong><p>${esc(r.topic)}</p></div><span class="external-icon">↗</span></a>`).join('')}</div><p class="small-muted section-spaced">Resource links were reviewed for this starter release on 1 December 2026. External websites may change their content and support policies.</p>`;
  }

  function renderCompatibility() {
    return `<div class="breadcrumbs"><a href="#/">Home</a><span>/</span><span>Version compatibility</span></div><div class="page-header compact-header"><div class="eyebrow">SETUP REFERENCE</div><h1>ROS 2 and Gazebo compatibility</h1><p class="page-lead">Choose a supported software combination before installing simulation packages. Compatibility is tied to the operating system and release.</p></div><div class="callout warning"><strong>Important for your Ubuntu laptop</strong><p>Do not upgrade or replace your existing ROS installation just because a newer distribution exists. First record your Ubuntu release and current ROS distribution with the commands in <a href="#/lesson/ubuntu-setup">Check Your Ubuntu Robotics Environment</a>.</p></div><section class="content-section section-spaced"><h2>Common supported combinations</h2><div class="table-wrap"><table class="compat-table"><thead><tr><th>Ubuntu</th><th>ROS 2</th><th>Gazebo</th><th>Guidance</th></tr></thead><tbody><tr><td>26.04 Resolute</td><td>ROS 2 Lyrical Luth</td><td>Gazebo Jetty</td><td><span class="table-good">Recommended pairing</span></td></tr><tr><td>24.04 Noble</td><td>ROS 2 Jazzy Jalisco</td><td>Gazebo Harmonic</td><td><span class="table-good">Previous LTS pairing</span></td></tr><tr><td>22.04 Jammy</td><td>ROS 2 Humble Hawksbill</td><td>Gazebo Fortress</td><td><span class="table-note">Check current support status</span></td></tr></tbody></table></div><p class="caption">This is a high-level pairing summary, not a guarantee that every third-party package supports every combination. Consult the official compatibility page for the current matrix.</p></section><section class="content-section section-spaced"><h2>Before installing</h2><ol><li>Check Ubuntu release and CPU architecture.</li><li>Check the ROS 2 distribution and its supported platform page.</li><li>Check the Gazebo ↔ ROS integration matrix.</li><li>Check MoveIt 2, Nav2 and ros2_control support for that distribution.</li><li>Record package versions and keep the environment reproducible.</li></ol></section><div class="source-citation-list"><strong>Official sources</strong><a href="https://gazebosim.org/docs/latest/ros_installation/" target="_blank" rel="noreferrer">Gazebo: Installing Gazebo with ROS ↗</a><a href="https://docs.ros.org/en/rolling/Releases/Release-Lyrical-Luth.html" target="_blank" rel="noreferrer">ROS 2 Lyrical release information ↗</a><a href="https://moveit.ai/about/distribution/" target="_blank" rel="noreferrer">MoveIt distribution support ↗</a><a href="https://docs.nav2.org/" target="_blank" rel="noreferrer">Nav2 documentation ↗</a></div><p class="small-muted section-spaced">Reviewed 1 December 2026. Always re-check official documentation before following install commands.</p>`;
  }

  function renderNotFound() { return `<div class="empty-state not-found"><span>?</span><h1>Page not found</h1><p>The requested page does not exist in this learning hub.</p><a class="button button-primary" href="#/">Return home</a></div>`; }

  function renderRoute() {
    const hash = location.hash || '#/';
    const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    let html;
    if (parts.length === 0) html = renderHome();
    else if (parts[0] === 'module') html = renderModule(parts[1]);
    else if (parts[0] === 'lesson') html = renderLesson(parts[1]);
    else if (parts[0] === 'dashboard') html = renderDashboard();
    else if (parts[0] === 'projects') html = renderProjects();
    else if (parts[0] === 'resources') html = renderResources();
    else if (parts[0] === 'compatibility') html = renderCompatibility();
    else html = renderNotFound();
    $('#page-content').innerHTML = html;
    renderSidebar();
    bindPageEvents(parts);
    $('#main-content').focus({preventScroll:true});
    window.scrollTo({top:0,behavior:'instant'});
    closeMobileSidebar();
  }

  function bindPageEvents(parts) {
    if (parts[0] === 'lesson') bindLessonEvents(parts[1]);
    if (parts[0] === 'dashboard') bindDashboardEvents();
    if (parts[0] === 'projects') bindProjectEvents();
    bindCopyButtons();
  }

  function bindLessonEvents(id) {
    const completeButton = $('#complete-lesson');
    if (completeButton) completeButton.addEventListener('click', () => {
      if (state.completed.includes(id)) state.completed = state.completed.filter(x => x !== id);
      else state.completed.push(id);
      save(); toast(state.completed.includes(id) ? 'Lesson marked complete.' : 'Lesson completion removed.'); renderRoute();
    });
    const bookmarkButton = $('#bookmark-lesson');
    if (bookmarkButton) bookmarkButton.addEventListener('click', () => {
      if (state.bookmarks.includes(id)) state.bookmarks = state.bookmarks.filter(x => x !== id);
      else state.bookmarks.push(id);
      save(); toast(state.bookmarks.includes(id) ? 'Lesson bookmarked.' : 'Bookmark removed.'); renderRoute();
    });
    const notes = $('#lesson-notes');
    if (notes) notes.addEventListener('input', () => {
      state.notes[id] = notes.value; save();
      const label = $('#notes-save-state'); label.textContent = 'Saved';
      clearTimeout(notes._statusTimer); notes._statusTimer = setTimeout(() => { if ($('#notes-save-state')) $('#notes-save-state').textContent = 'Saved in this browser'; }, 1200);
    });
    const submit = $('#submit-quiz');
    if (submit) submit.addEventListener('click', () => {
      const picked = $('input[name="quiz-answer"]:checked');
      if (!picked) { toast('Choose an answer first.'); return; }
      const selected = Number(picked.value); const correct = selected === lessons[id].quiz.answer;
      state.quizResults[id] = {selected, correct, at: new Date().toISOString()}; save();
      const feedback = $('#quiz-feedback'); feedback.className = `quiz-feedback ${correct ? 'correct' : 'incorrect'}`;
      feedback.textContent = `${correct ? 'Correct.' : 'Not quite.'} ${lessons[id].quiz.explanation}`;
    });
  }

  function bindDashboardEvents() {
    const exportButton = $('#export-progress');
    if (exportButton) exportButton.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify({...state, exportedAt:new Date().toISOString()}, null, 2)], {type:'application/json'});
      const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'robotics-learning-progress.json'; a.click(); URL.revokeObjectURL(url); toast('Progress exported.');
    });
    const reset = $('#reset-progress');
    if (reset) reset.addEventListener('click', () => {
      if (!confirm('Reset all locally saved lesson progress, bookmarks, notes and quiz results?')) return;
      state.completed = []; state.bookmarks = []; state.notes = {}; state.quizResults = {}; state.projectChecks = {}; save(); toast('Local learning progress reset.'); renderRoute();
    });
  }

  function bindProjectEvents() {
    $$('input[data-project]').forEach(input => input.addEventListener('change', () => {
      const project = input.dataset.project; const index = Number(input.dataset.check);
      state.projectChecks[project] ||= [];
      if (input.checked && !state.projectChecks[project].includes(index)) state.projectChecks[project].push(index);
      if (!input.checked) state.projectChecks[project] = state.projectChecks[project].filter(i => i !== index);
      save();
      const card = input.closest('.project-card');
      const all = $$(`input[data-project="${project}"]`, card); const checked = all.filter(x => x.checked).length;
      $('.project-progress-text', card).textContent = `${checked}/${all.length} tasks`;
      $('.small-progress span', card).style.width = `${checked/all.length*100}%`;
    }));
  }

  function bindCopyButtons() {
    $$('.lesson-body pre').forEach(pre => {
      if (pre.querySelector('.copy-code')) return;
      const button = document.createElement('button'); button.className = 'copy-code'; button.type = 'button'; button.textContent = 'Copy';
      button.addEventListener('click', async () => {
        const code = $('code', pre)?.innerText || pre.innerText;
        try { await navigator.clipboard.writeText(code); button.textContent = 'Copied'; setTimeout(() => button.textContent = 'Copy', 1500); }
        catch { toast('Copy is unavailable in this browser context. Select the code manually.'); }
      });
      pre.appendChild(button);
    });
  }

  function setupSearch() {
    const input = $('#global-search'); const results = $('#search-results'); const searchWrap = $('.topbar-search-wrap'); const searchBox = $('.search-box');
    searchBox.addEventListener('click', () => { if (window.innerWidth <= 620) { searchWrap.classList.add('search-active'); input.focus(); } });
    function runSearch() {
      const query = input.value.trim().toLowerCase();
      if (!query) { results.classList.add('hidden'); results.innerHTML = ''; return; }
      const found = [];
      modules.forEach(m => { if (`${m.title} ${m.description} ${m.topics.join(' ')}`.toLowerCase().includes(query)) found.push({label:m.title,sub:`Module ${m.id} · ${statusLabel(m.status)}`,href:`#/module/${m.slug}`}); });
      Object.entries(lessons).forEach(([id,l]) => { if (`${l.title} ${l.summary} ${l.sections.replace(/<[^>]*>/g,' ')}`.toLowerCase().includes(query)) found.push({label:l.title,sub:`Lesson · ${l.level}`,href:`#/lesson/${id}`}); });
      results.innerHTML = found.length ? found.slice(0,9).map(r => `<a class="search-result" href="${r.href}"><strong>${esc(r.label)}</strong><small>${esc(r.sub)}</small></a>`).join('') : '<div class="search-no-results">No matching lessons or topics.</div>';
      results.classList.remove('hidden');
    }
    input.addEventListener('input', runSearch);
    input.addEventListener('focus', runSearch);
    document.addEventListener('click', e => { if (!e.target.closest('.topbar-search-wrap')) { results.classList.add('hidden'); searchWrap.classList.remove('search-active'); } });
    input.addEventListener('keydown', e => { if (e.key === 'Escape') { input.value = ''; results.classList.add('hidden'); searchWrap.classList.remove('search-active'); input.blur(); } if (e.key === 'Enter') { const first = $('.search-result', results); if (first) location.hash = first.getAttribute('href').slice(1); } });
    document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); input.focus(); input.select(); } });
    results.addEventListener('click', () => results.classList.add('hidden'));
  }

  function setupTheme() {
    const body = document.body;
    const apply = theme => { body.dataset.theme = theme; $('#theme-toggle').textContent = theme === 'dark' ? '☼' : '◐'; };
    apply(state.theme || 'light');
    $('#theme-toggle').addEventListener('click', () => { state.theme = body.dataset.theme === 'dark' ? 'light' : 'dark'; apply(state.theme); save(); });
  }

  function openMobileSidebar() { $('#sidebar').classList.add('open'); $('#sidebar-scrim').classList.add('visible'); $('#mobile-menu-button').setAttribute('aria-expanded','true'); }
  function closeMobileSidebar() { $('#sidebar').classList.remove('open'); $('#sidebar-scrim').classList.remove('visible'); $('#mobile-menu-button').setAttribute('aria-expanded','false'); }
  $('#mobile-menu-button').addEventListener('click', () => $('#sidebar').classList.contains('open') ? closeMobileSidebar() : openMobileSidebar());
  $('#sidebar-scrim').addEventListener('click', closeMobileSidebar);
  $('#sidebar-nav').addEventListener('click', e => { if (e.target.closest('a')) closeMobileSidebar(); });

  window.addEventListener('hashchange', renderRoute);
  setupTheme(); setupSearch(); renderRoute();
})();
