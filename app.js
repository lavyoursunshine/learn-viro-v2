(function () {
  const STORAGE_KEY = 'detektif_veteriner_progress_v2';

  const DEFAULT_STATE = {
    score: 0,
    streak: 0,
    maxStreak: 0,
    unlockAll: false,
    stageResults: {}
  };

  let state = loadState();
  let activeStageId = 1;
  let activeStepIndex = 0;
  let currentStageAnswers = [null, null, null, null];
  let currentStagePoints = 0;
  let activePocketTab = 'overview';
  let stepChecked = false;

  // Per-mechanic transient interaction state
  let evidenceSelectedIds = new Set();
  let shuffledEvidenceCards = [];

  let labSlotsShuffled = []; // [{ title, options: [{text, isCorrect}], chosenIdx }]
  let matchRightShuffled = []; // [{ pairId, text }]
  let matchSelectedLeftId = null;
  let matchAssignments = {}; // leftPairId -> rightPairId

  let crisisShuffledActions = []; // [{ id, text, valid, picked: null | true | false }]

  const $ = (id) => document.getElementById(id);

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        stageResults: parsed.stageResults || {}
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Cute Chibi Pink Veterinary Detective SVG
  function renderDetectiveSVG(mood = 'neutral') {
    const isHappy = mood === 'happy' || mood === 'proud';
    const isOops = mood === 'oops';

    const eyesMarkup = isHappy
      ? `
        <path d="M77 95 Q84 87 91 95" fill="none" stroke="#2d1f35" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M109 95 Q116 87 123 95" fill="none" stroke="#2d1f35" stroke-width="3.6" stroke-linecap="round"/>
      `
      : isOops
      ? `
        <path d="M78 90 L89 97 M89 90 L78 97" stroke="#2d1f35" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M111 90 L122 97 M122 90 L111 97" stroke="#2d1f35" stroke-width="3.2" stroke-linecap="round"/>
      `
      : `
        <ellipse cx="84" cy="94" rx="6.2" ry="7.4" fill="#2d1f35"/>
        <ellipse cx="116" cy="94" rx="6.2" ry="7.4" fill="#2d1f35"/>
        <circle cx="86.2" cy="91.4" r="2.2" fill="#ffffff"/>
        <circle cx="118.2" cy="91.4" r="2.2" fill="#ffffff"/>
        <circle cx="82.5" cy="96.5" r="1.1" fill="#ffffff"/>
        <circle cx="114.5" cy="96.5" r="1.1" fill="#ffffff"/>
      `;

    const mouthMarkup = isHappy
      ? `<path d="M92 106 Q100 115 108 106" fill="#f0719b" stroke="#2d1f35" stroke-width="2.4" stroke-linecap="round"/>`
      : isOops
      ? `<ellipse cx="100" cy="109" rx="4.2" ry="4.8" fill="#f0719b" stroke="#2d1f35" stroke-width="2.3"/>`
      : `<path d="M94 107 Q100 112 106 107" fill="none" stroke="#2d1f35" stroke-width="2.5" stroke-linecap="round"/>`;

    const badgeStar = mood === 'proud'
      ? `<g transform="translate(148,30)">
           <circle cx="0" cy="0" r="14" fill="#fff3b0" stroke="#e2b43b" stroke-width="2"/>
           <text x="0" y="5" text-anchor="middle" font-size="15">⭐</text>
         </g>`
      : '';

    return `
      <svg viewBox="0 0 200 200" width="100%" height="100%" role="img" aria-label="Dr. Pipi Detektif Veteriner Chibi">
        <path d="M52 84 C46 116, 56 138, 72 140 L128 140 C144 138, 154 116, 148 84 Z" fill="#5b3b52"/>
        <path d="M62 135 C62 124, 138 124, 138 135 L148 188 L52 188 Z" fill="#f59ab9" stroke="#ae3261" stroke-width="2.5"/>
        <path d="M84 128 L100 162 L116 128 Z" fill="#fffdf7" stroke="#ae3261" stroke-width="2"/>
        <path d="M74 129 L88 148 L96 131 Z" fill="#fde4ee" stroke="#ae3261" stroke-width="2"/>
        <path d="M126 129 L112 148 L104 131 Z" fill="#fde4ee" stroke="#ae3261" stroke-width="2"/>
        <circle cx="91" cy="164" r="3" fill="#fff7d6" stroke="#ae3261" stroke-width="1.5"/>
        <circle cx="109" cy="164" r="3" fill="#fff7d6" stroke="#ae3261" stroke-width="1.5"/>
        <circle cx="91" cy="177" r="3" fill="#fff7d6" stroke="#ae3261" stroke-width="1.5"/>
        <circle cx="109" cy="177" r="3" fill="#fff7d6" stroke="#ae3261" stroke-width="1.5"/>

        <path d="M78 129 C74 156, 86 168, 100 168 C114 168, 126 156, 122 129" fill="none" stroke="#4f6d8a" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M100 168 L100 177" fill="none" stroke="#4f6d8a" stroke-width="4" stroke-linecap="round"/>
        <circle cx="100" cy="179" r="7.5" fill="#d9ecfb" stroke="#4f6d8a" stroke-width="2.5"/>
        <circle cx="100" cy="179" r="3.2" fill="#8fbfe8"/>

        <ellipse cx="100" cy="92" rx="40" ry="36" fill="#ffe7da" stroke="#5b3b52" stroke-width="2.5"/>
        <path d="M60 85 C62 58, 138 58, 140 85 C132 72, 118 68, 108 77 C102 68, 92 68, 84 77 C74 69, 66 74, 60 85 Z" fill="#5b3b52"/>
        <ellipse cx="73" cy="102" rx="7" ry="4" fill="#f79dbb" opacity="0.72"/>
        <ellipse cx="127" cy="102" rx="7" ry="4" fill="#f79dbb" opacity="0.72"/>
        ${eyesMarkup}
        ${mouthMarkup}

        <ellipse cx="100" cy="61" rx="46" ry="11" fill="#d84b80" stroke="#9e2f5b" stroke-width="2.4"/>
        <path d="M64 60 C66 30, 134 30, 136 60 Z" fill="#f8a7c4" stroke="#9e2f5b" stroke-width="2.4"/>
        <path d="M66 56 Q100 62 134 56" fill="none" stroke="#fff7d6" stroke-width="5"/>
        <circle cx="100" cy="43" r="9.5" fill="#fffdf7" stroke="#9e2f5b" stroke-width="1.8"/>
        <circle cx="100" cy="45" r="3.2" fill="#d84b80"/>
        <circle cx="95.5" cy="40.5" r="1.5" fill="#d84b80"/>
        <circle cx="100" cy="39" r="1.5" fill="#d84b80"/>
        <circle cx="104.5" cy="40.5" r="1.5" fill="#d84b80"/>

        <circle cx="144" cy="152" r="9" fill="#ffe7da" stroke="#5b3b52" stroke-width="2.2"/>
        <line x1="145" y1="145" x2="156" y2="128" stroke="#9e2f5b" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="163" cy="116" r="17" fill="#e5f2fe" fill-opacity="0.82" stroke="#d84b80" stroke-width="4.2"/>
        <path d="M155 110 Q161 104 169 108" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>

        <circle cx="56" cy="152" r="9" fill="#ffe7da" stroke="#5b3b52" stroke-width="2.2"/>
        ${badgeStar}
      </svg>
    `;
  }

  function countCompletedStages() {
    return window.STAGES.filter((st) => {
      const res = state.stageResults[st.id];
      return res && Array.isArray(res.answers) && res.answers.every((x) => x !== null);
    }).length;
  }

  function isStageUnlocked(stageId) {
    if (state.unlockAll || stageId === 1) return true;
    const prev = state.stageResults[stageId - 1];
    return Boolean(prev && Array.isArray(prev.answers) && prev.answers.every((x) => x !== null));
  }

  function getNextPlayableStageId() {
    for (const st of window.STAGES) {
      const res = state.stageResults[st.id];
      if (!res || !res.answers || res.answers.some((x) => x === null)) {
        return st.id;
      }
    }
    return 1;
  }

  function updateHUD() {
    $('hud-score').textContent = state.score.toLocaleString('id-ID');
    $('hud-stages').textContent = `${countCompletedStages()}/8`;
    $('hud-streak').textContent = state.streak;
    $('toggle-unlock-all').checked = Boolean(state.unlockAll);
  }

  function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach((el) => el.classList.remove('active'));
    $(screenId).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // HOME SCREEN
  function renderHome() {
    updateHUD();
    $('hero-svg-slot').innerHTML = renderDetectiveSVG('happy');

    const grid = $('stage-grid');
    grid.innerHTML = '';

    window.STAGES.forEach((stage) => {
      const unlocked = isStageUnlocked(stage.id);
      const saved = state.stageResults[stage.id];
      const isDone = Boolean(saved && saved.answers && saved.answers.every((x) => x !== null));

      const card = document.createElement('article');
      card.className = `stage-card ${!unlocked ? 'locked' : ''} ${isDone ? 'completed' : ''}`;

      const statusBadge = isDone
        ? `<span class="stage-status-pill status-done">✓ Selesai</span>`
        : unlocked
        ? `<span class="stage-status-pill status-open">Siap Diselidiki</span>`
        : `<span class="stage-status-pill status-lock">🔒 Terkunci</span>`;

      const dotsHtml = window.TIERS.map((t, i) => {
        const val = saved && saved.answers ? saved.answers[i] : null;
        const cls = val === true ? 'ok' : val === false ? 'miss' : '';
        const icon = val === true ? '✓' : val === false ? '✕' : '•';
        return `<div class="mini-tier-dot ${cls}" title="${t.label}">${t.label.slice(0, 3)} ${icon}</div>`;
      }).join('');

      card.innerHTML = `
        <div>
          <div class="stage-card-top">
            <span class="stage-chip">Stage ${stage.id}</span>
            ${statusBadge}
          </div>
          <h3>${stage.shortTitle}</h3>
          <p class="stage-card-desc">${stage.summaryDesc}</p>
        </div>
        <div>
          <div class="stage-tier-dots">${dotsHtml}</div>
          <button class="stage-card-btn" type="button" ${!unlocked ? 'disabled' : ''}>
            ${!unlocked ? 'Selesaikan Stage Sebelumnya' : isDone ? 'Investigasi Ulang' : 'Buka Berkas Kasus →'}
          </button>
        </div>
      `;

      const btn = card.querySelector('.stage-card-btn');
      if (unlocked) {
        btn.addEventListener('click', () => startStage(stage.id));
      }
      grid.appendChild(card);
    });
  }

  // PLAY SCREEN
  function startStage(stageId) {
    activeStageId = stageId;
    activeStepIndex = 0;
    currentStageAnswers = [null, null, null, null];
    currentStagePoints = 0;

    const stage = window.STAGES.find((s) => s.id === stageId);
    if (!stage) return;

    $('play-stage-num').textContent = `Stage ${stage.id}`;
    $('play-stage-title').textContent = stage.shortTitle;
    $('dossier-species').textContent = stage.species;
    $('dossier-case-name').textContent = stage.dossier.caseName;

    $('clue-field').innerHTML = stage.dossier.field.map((x) => `<li>${x}</li>`).join('');
    $('clue-clinical').innerHTML = stage.dossier.clinical.map((x) => `<li>${x}</li>`).join('');
    $('clue-lab').innerHTML = stage.dossier.lab.map((x) => `<li>${x}</li>`).join('');

    showScreen('screen-play');
    renderStep();
  }

  function renderStepper() {
    const stepper = $('tier-stepper');
    stepper.innerHTML = '';
    window.TIERS.forEach((tier, idx) => {
      const span = document.createElement('span');
      const ans = currentStageAnswers[idx];
      let cls = 'step-pill';
      if (idx === activeStepIndex) cls += ' active';
      if (ans === true) cls += ' done-ok';
      if (ans === false) cls += ' done-miss';
      span.className = cls;
      span.textContent = `${idx + 1}. ${tier.label}`;
      stepper.appendChild(span);
    });
  }

  function setCompanion(mood, moodLabel, text) {
    $('play-svg-slot').innerHTML = renderDetectiveSVG(mood);
    $('companion-mood-tag').textContent = moodLabel;
    $('companion-text').textContent = text;
  }

  function renderStep() {
    stepChecked = false;
    const stage = window.STAGES.find((s) => s.id === activeStageId);
    const step = stage.steps[activeStepIndex];
    const tierInfo = window.TIERS[activeStepIndex];

    renderStepper();

    const badge = $('q-tier-badge');
    badge.className = `tier-badge ${tierInfo.badgeClass}`;
    badge.textContent = `Tingkat ${tierInfo.label}`;

    $('q-step-focus').textContent = step.stepFocus;
    $('q-points-tag').textContent = `+${tierInfo.points} pts`;
    $('q-prompt').textContent = step.instruction;

    $('feedback-panel').classList.add('hidden');
    $('lab-readout-box').classList.add('hidden');
    $('submit-row').style.display = 'flex';

    const btnSubmit = $('btn-submit-step');
    btnSubmit.disabled = true;

    if (step.type === 'evidence') {
      initEvidenceMechanic(step);
      btnSubmit.textContent = 'Verifikasi 3 Bukti 🔍';
      setCompanion('neutral', 'Pemula • Scan Bukti', 'Klik 3 kartu bukti yang cocok dengan agen kasus di berkas kiri!');
    } else if (step.type === 'lab') {
      initLabMechanic(step);
      btnSubmit.textContent = 'Jalankan Uji Mini-Lab 🧪';
      setCompanion('neutral', 'Menengah • Mini-Lab', 'Pilih 1 opsi di tiap kolom (Sampel → Transport → Uji) untuk menjalankan simulasi lab!');
    } else if (step.type === 'match') {
      initMatchMechanic(step);
      btnSubmit.textContent = 'Cek Pasangan DDx 🧬';
      setCompanion('neutral', 'Mahir • Matriks DDx', 'Klik item kiri lalu klik pasangannya di kanan hingga semua berpasangan!');
    } else if (step.type === 'crisis') {
      initCrisisMechanic(step);
      btnSubmit.textContent = 'Sahkan Protokol Krisis 🛡️';
      setCompanion('neutral', 'Master • Audit Biosafety', 'Tandai TERAPKAN untuk langkah benar dan TOLAK untuk jebakan berbahaya!');
    }
  }

  // --- MECHANIC 1: EVIDENCE SCANNER ---
  function initEvidenceMechanic(step) {
    evidenceSelectedIds = new Set();
    shuffledEvidenceCards = shuffleArray(step.cards);
    renderEvidenceUI(step);
  }

  function renderEvidenceUI(step) {
    const container = $('mechanic-stage');
    const count = evidenceSelectedIds.size;
    $('submit-hint').textContent = `Terpilih ${count} dari ${step.neededCount} kartu bukti.`;
    $('btn-submit-step').disabled = stepChecked || count !== step.neededCount;

    container.innerHTML = `
      <div class="evidence-counter">📌 Kartu Bukti Terpilih: <strong>${count} / ${step.neededCount}</strong></div>
      <div class="evidence-grid">
        ${shuffledEvidenceCards
          .map((c) => {
            const sel = evidenceSelectedIds.has(c.id);
            let cls = 'evidence-card';
            let statusIcon = sel ? '📌' : '⬜';
            if (!stepChecked && sel) cls += ' selected';
            if (stepChecked) {
              if (sel && c.isCorrect) {
                cls += ' is-correct';
                statusIcon = '✓';
              } else if (sel && !c.isCorrect) {
                cls += ' is-wrong';
                statusIcon = '✕';
              } else if (!sel && c.isCorrect) {
                cls += ' is-missed';
                statusIcon = '✓ (Terlewat)';
              } else {
                statusIcon = '—';
              }
            }
            return `
              <button type="button" class="${cls}" data-eid="${c.id}" ${stepChecked ? 'disabled' : ''}>
                <div class="evidence-card-title">
                  <span>${c.label}</span>
                  <span>${statusIcon}</span>
                </div>
                <div class="evidence-card-detail">${c.detail}</div>
              </button>
            `;
          })
          .join('')}
      </div>
    `;

    if (!stepChecked) {
      container.querySelectorAll('.evidence-card').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.eid;
          if (evidenceSelectedIds.has(id)) {
            evidenceSelectedIds.delete(id);
          } else if (evidenceSelectedIds.size < step.neededCount) {
            evidenceSelectedIds.add(id);
          }
          renderEvidenceUI(step);
        });
      });
    }
  }

  // --- MECHANIC 2: MINI-LAB PIPELINE ---
  function initLabMechanic(step) {
    labSlotsShuffled = step.slots.map((slot) => ({
      title: slot.title,
      options: shuffleArray(
        slot.options.map((text, idx) => ({ text, isCorrect: idx === slot.correctIndex }))
      ),
      chosenIdx: null
    }));
    renderLabUI();
  }

  function renderLabUI() {
    const filled = labSlotsShuffled.filter((s) => s.chosenIdx !== null).length;
    $('submit-hint').textContent = `Tahap Mini-Lab terisi: ${filled} / ${labSlotsShuffled.length}`;
    $('btn-submit-step').disabled = stepChecked || filled !== labSlotsShuffled.length;

    const container = $('mechanic-stage');
    container.innerHTML = `
      <div class="lab-pipeline">
        ${labSlotsShuffled
          .map(
            (slot, sIdx) => `
          <div class="lab-slot-col">
            <div class="lab-slot-header">${slot.title}</div>
            <div class="lab-choice-list">
              ${slot.options
                .map((opt, oIdx) => {
                  let cls = 'lab-choice-btn';
                  const picked = slot.chosenIdx === oIdx;
                  if (!stepChecked && picked) cls += ' selected';
                  if (stepChecked) {
                    if (opt.isCorrect) cls += ' is-correct';
                    else if (picked && !opt.isCorrect) cls += ' is-wrong';
                  }
                  return `
                    <button type="button" class="${cls}" data-slot="${sIdx}" data-opt="${oIdx}" ${stepChecked ? 'disabled' : ''}>
                      ${picked ? '▶ ' : ''}${opt.text}
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;

    if (!stepChecked) {
      container.querySelectorAll('.lab-choice-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const sIdx = Number(btn.dataset.slot);
          const oIdx = Number(btn.dataset.opt);
          labSlotsShuffled[sIdx].chosenIdx = oIdx;
          renderLabUI();
        });
      });
    }
  }

  // --- MECHANIC 3: MATCHING MATRIX ---
  function initMatchMechanic(step) {
    matchSelectedLeftId = null;
    matchAssignments = {};
    matchRightShuffled = shuffleArray(step.pairs.map((p) => ({ pairId: p.id, text: p.right })));
    renderMatchUI(step);
  }

  function renderMatchUI(step) {
    const linkedCount = Object.keys(matchAssignments).length;
    $('submit-hint').textContent = `Terpasang ${linkedCount} / ${step.pairs.length} pasangan.`;
    $('btn-submit-step').disabled = stepChecked || linkedCount !== step.pairs.length;

    const container = $('mechanic-stage');
    const leftHtml = step.pairs
      .map((p, idx) => {
        const assignedRightId = matchAssignments[p.id];
        let cls = 'match-item';
        if (!stepChecked && matchSelectedLeftId === p.id) cls += ' active-left';
        if (!stepChecked && assignedRightId) cls += ` pair-${idx % 4}`;
        if (stepChecked) {
          cls += assignedRightId === p.id ? ' is-correct' : ' is-wrong';
        }
        const badge = assignedRightId
          ? `<span class="pair-tag pair-${idx % 4}">#${idx + 1}</span>`
          : `<span class="pair-tag">${idx + 1}</span>`;
        return `
          <button type="button" class="${cls}" data-left="${p.id}" ${stepChecked ? 'disabled' : ''}>
            <span>${p.left}</span>
            ${badge}
          </button>
        `;
      })
      .join('');

    const rightHtml = matchRightShuffled
      .map((r) => {
        const ownerIdx = step.pairs.findIndex((p) => matchAssignments[p.id] === r.pairId);
        let cls = 'match-item';
        if (!stepChecked && ownerIdx !== -1) cls += ` pair-${ownerIdx % 4}`;
        if (stepChecked) {
          const ownerPair = step.pairs[ownerIdx];
          cls += ownerPair && ownerPair.id === r.pairId ? ' is-correct' : ' is-wrong';
        }
        const badge = ownerIdx !== -1 ? `<span class="pair-tag pair-${ownerIdx % 4}">#${ownerIdx + 1}</span>` : '';
        return `
          <button type="button" class="${cls}" data-right="${r.pairId}" ${stepChecked ? 'disabled' : ''}>
            <span>${r.text}</span>
            ${badge}
          </button>
        `;
      })
      .join('');

    container.innerHTML = `
      <div class="match-helper">
        💡 Klik 1 kartu di <strong>kolom kiri</strong>, lalu klik pasangannya di <strong>kolom kanan</strong> (klik ulang kartu yang sama untuk mengganti pasangan).
      </div>
      <div class="match-board">
        <div class="match-col">${leftHtml}</div>
        <div class="match-col">${rightHtml}</div>
      </div>
    `;

    if (!stepChecked) {
      container.querySelectorAll('[data-left]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.left;
          matchSelectedLeftId = matchSelectedLeftId === id ? null : id;
          renderMatchUI(step);
        });
      });

      container.querySelectorAll('[data-right]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const rightId = btn.dataset.right;
          if (!matchSelectedLeftId) {
            // If user clicks an already-assigned right item without selecting left, unassign it
            const prevOwner = Object.keys(matchAssignments).find((k) => matchAssignments[k] === rightId);
            if (prevOwner) {
              delete matchAssignments[prevOwner];
              renderMatchUI(step);
            }
            return;
          }
          // Remove rightId from any previous owner
          Object.keys(matchAssignments).forEach((k) => {
            if (matchAssignments[k] === rightId) delete matchAssignments[k];
          });
          matchAssignments[matchSelectedLeftId] = rightId;
          matchSelectedLeftId = null;
          renderMatchUI(step);
        });
      });
    }
  }

  // --- MECHANIC 4: CRISIS PROTOCOL AUDITOR ---
  function initCrisisMechanic(step) {
    crisisShuffledActions = shuffleArray(step.actions).map((a) => ({
      ...a,
      picked: null
    }));
    renderCrisisUI();
  }

  function renderCrisisUI() {
    const decided = crisisShuffledActions.filter((a) => a.picked !== null).length;
    $('submit-hint').textContent = `Protokol diaudit: ${decided} / ${crisisShuffledActions.length}`;
    $('btn-submit-step').disabled = stepChecked || decided !== crisisShuffledActions.length;

    const container = $('mechanic-stage');
    container.innerHTML = `
      <div class="crisis-list">
        ${crisisShuffledActions
          .map((a, idx) => {
            let rowCls = 'crisis-row';
            if (stepChecked) {
              rowCls += a.picked === a.valid ? ' is-correct' : ' is-wrong';
            }
            return `
              <div class="${rowCls}">
                <div class="crisis-text">${idx + 1}. ${a.text}</div>
                <div class="crisis-toggles">
                  <button type="button"
                    class="toggle-decision ${a.picked === true ? 'pick-apply' : ''}"
                    data-cid="${a.id}" data-val="true" ${stepChecked ? 'disabled' : ''}>
                    ✓ TERAPKAN
                  </button>
                  <button type="button"
                    class="toggle-decision ${a.picked === false ? 'pick-reject' : ''}"
                    data-cid="${a.id}" data-val="false" ${stepChecked ? 'disabled' : ''}>
                    ✕ TOLAK
                  </button>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;

    if (!stepChecked) {
      container.querySelectorAll('.toggle-decision').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.cid;
          const val = btn.dataset.val === 'true';
          const target = crisisShuffledActions.find((x) => x.id === id);
          if (target) {
            target.picked = val;
            renderCrisisUI();
          }
        });
      });
    }
  }

  // --- CHECK / SUBMIT CURRENT STEP ---
  function handleCheckStep() {
    if (stepChecked) return;
    stepChecked = true;

    const stage = window.STAGES.find((s) => s.id === activeStageId);
    const step = stage.steps[activeStepIndex];
    const tierInfo = window.TIERS[activeStepIndex];

    let isCorrect = false;
    if (step.type === 'evidence') {
      const trueIds = new Set(step.cards.filter((c) => c.isCorrect).map((c) => c.id));
      isCorrect =
        evidenceSelectedIds.size === trueIds.size &&
        [...evidenceSelectedIds].every((id) => trueIds.has(id));
      renderEvidenceUI(step);
    } else if (step.type === 'lab') {
      isCorrect = labSlotsShuffled.every(
        (slot) => slot.chosenIdx !== null && slot.options[slot.chosenIdx].isCorrect
      );
      renderLabUI();
      if (step.labReadout) {
        $('lab-readout-box').textContent = step.labReadout;
        $('lab-readout-box').classList.remove('hidden');
      }
    } else if (step.type === 'match') {
      isCorrect = step.pairs.every((p) => matchAssignments[p.id] === p.id);
      renderMatchUI(step);
    } else if (step.type === 'crisis') {
      isCorrect = crisisShuffledActions.every((a) => a.picked === a.valid);
      renderCrisisUI();
    }

    currentStageAnswers[activeStepIndex] = isCorrect;
    $('submit-row').style.display = 'none';

    if (isCorrect) {
      state.streak += 1;
      if (state.streak > state.maxStreak) state.maxStreak = state.streak;
      const bonus = state.streak > 1 ? Math.min((state.streak - 1) * 15, 60) : 0;
      const earned = tierInfo.points + bonus;
      currentStagePoints += earned;
      state.score += earned;
      setCompanion(
        'happy',
        'Brilian! ✓',
        bonus > 0
          ? `Sempurna! +${tierInfo.points} poin (+${bonus} bonus streak)! Cek ringkasan poin kuncinya di bawah.`
          : `Tepat sekali! Kamu mendapat +${tierInfo.points} poin. Mari simpan temuan lab ini.`
      );
    } else {
      state.streak = 0;
      setCompanion(
        'oops',
        'Perlu Koreksi',
        'Belum 100% tepat, tapi tidak masalah! Lihat kartu yang ditandai hijau & poin koreksi di bawah.'
      );
    }

    updateHUD();
    renderStepper();

    const fbBadge = $('feedback-badge');
    fbBadge.className = `feedback-badge ${isCorrect ? 'ok' : 'err'}`;
    fbBadge.textContent = isCorrect ? '✓ Misi Berhasil!' : '✕ Perlu Koreksi';
    $('feedback-title').textContent = isCorrect ? 'Bukti Terkonfirmasi Lab' : 'Pembahasan Poin Kunci';
    $('feedback-bullets').innerHTML = step.bullets.map((b) => `<li>${b}</li>`).join('');

    const nextBtn = $('btn-next-step');
    nextBtn.textContent = activeStepIndex < 3 ? 'Lanjut ke Misi Berikutnya →' : 'Selesaikan Stage Ini ✓';
    $('feedback-panel').classList.remove('hidden');
  }

  function advanceStep() {
    if (activeStepIndex < 3) {
      activeStepIndex += 1;
      renderStep();
      return;
    }

    const prev = state.stageResults[activeStageId];
    if (!prev) {
      state.stageResults[activeStageId] = {
        answers: [...currentStageAnswers],
        bestScore: currentStagePoints
      };
    } else {
      state.stageResults[activeStageId] = {
        answers: currentStageAnswers.map((ans, i) => Boolean(ans || (prev.answers && prev.answers[i]))),
        bestScore: Math.max(prev.bestScore || 0, currentStagePoints)
      };
    }
    saveState();
    renderStageSummary();
  }

  // STAGE SUMMARY SCREEN
  function renderStageSummary() {
    updateHUD();
    const stage = window.STAGES.find((s) => s.id === activeStageId);
    const correctCount = currentStageAnswers.filter(Boolean).length;

    $('summary-svg-slot').innerHTML = renderDetectiveSVG(correctCount >= 3 ? 'proud' : 'happy');
    $('summary-stage-pill').textContent = `Stage ${stage.id} • ${stage.shortTitle}`;
    $('summary-title').textContent = stage.title;
    $('summary-subtitle').textContent = `Skor sesi: +${currentStagePoints} poin • ${correctCount} dari 4 misi berhasil sempurna.`;
    $('summary-stamp').textContent = correctCount === 4 ? 'SEMPURNA 4/4!' : correctCount >= 2 ? 'KASUS TERPECAHKAN' : 'PERLU REVIEW LAB';

    const grid = $('summary-tier-grid');
    grid.innerHTML = '';
    window.TIERS.forEach((t, idx) => {
      const ok = currentStageAnswers[idx];
      const box = document.createElement('div');
      box.className = `summary-tier-box ${ok ? 'ok' : 'miss'}`;
      box.innerHTML = `
        <span class="tier-badge ${t.badgeClass}">${t.label}</span>
        <strong>${ok ? '✓ Berhasil' : '✕ Koreksi'}</strong>
      `;
      grid.appendChild(box);
    });

    $('summary-takeaways').innerHTML = stage.takeaways.map((item) => `<li>${item}</li>`).join('');

    const nextBtn = $('btn-summary-next');
    nextBtn.textContent =
      activeStageId < window.STAGES.length
        ? `Lanjut ke Stage ${activeStageId + 1} →`
        : 'Lihat Rapor & Gelar Kelulusan 🎓';

    showScreen('screen-stage-summary');
  }

  // GRADUATION SCREEN
  function renderGraduation() {
    updateHUD();
    const completed = countCompletedStages();
    let totalCorrect = 0;
    const tierCorrect = [0, 0, 0, 0];

    window.STAGES.forEach((st) => {
      const res = state.stageResults[st.id];
      if (res && Array.isArray(res.answers)) {
        res.answers.forEach((ans, idx) => {
          if (ans === true) {
            totalCorrect += 1;
            tierCorrect[idx] += 1;
          }
        });
      }
    });

    const totalMissions = window.STAGES.length * 4;
    const accuracy = Math.round((totalCorrect / totalMissions) * 100);

    let rankTitle = 'Asisten Peneliti Mini-Lab';
    let rankDesc = 'Terus kumpulkan bukti kasus! Buka Buku Saku Detektif untuk meninjau tabel pembanding.';

    if (completed === 8 && accuracy >= 90) {
      rankTitle = 'Grand Master Detektif Veteriner (Profesor One Health)';
      rankDesc = 'Luar biasa! Kamu menguasai seluruh 8 penyakit dari tingkat Pemula hingga Master dengan presisi tinggi.';
    } else if (accuracy >= 75) {
      rankTitle = 'Inspektur Kepala Virologi & Prion';
      rankDesc = 'Hebat! Analisis bukti, simulasi mini-lab, DDx, dan protokol biosafety-mu sudah sangat matang.';
    } else if (accuracy >= 50) {
      rankTitle = 'Detektif Madya Lapangan Veteriner';
      rankDesc = 'Bagus! Tingkatkan akurasi di misi Mahir (Matriks DDx) dan Master (Audit Krisis).';
    }

    $('cert-svg-slot').innerHTML = renderDetectiveSVG(accuracy >= 75 ? 'proud' : 'happy');
    $('cert-rank-title').textContent = rankTitle;
    $('cert-rank-desc').textContent = rankDesc;
    $('cert-score').textContent = state.score.toLocaleString('id-ID');
    $('cert-accuracy').textContent = `${accuracy}% (${totalCorrect}/32)`;
    $('cert-stages-done').textContent = `${completed} / 8`;

    const tierBars = $('cert-tier-bars');
    tierBars.innerHTML = '';
    window.TIERS.forEach((t, idx) => {
      const pct = Math.round((tierCorrect[idx] / 8) * 100);
      const card = document.createElement('div');
      card.className = 'tier-bar-card';
      card.innerHTML = `
        <span class="tier-badge ${t.badgeClass}">${t.label}</span>
        <div class="tier-bar-track"><div class="tier-bar-fill" style="width:${pct}%"></div></div>
        <small><strong>${tierCorrect[idx]}/8</strong> materi dikuasai (${pct}%)</small>
      `;
      tierBars.appendChild(card);
    });

    const stageList = $('cert-stage-list');
    stageList.innerHTML = '';
    window.STAGES.forEach((st) => {
      const res = state.stageResults[st.id];
      const ok = res && res.answers ? res.answers.filter(Boolean).length : 0;
      const row = document.createElement('div');
      row.className = 'cert-stage-row';
      row.innerHTML = `<span>${st.id}. ${st.shortTitle}</span><span>${ok}/4 ✓</span>`;
      stageList.appendChild(row);
    });

    showScreen('screen-graduation');
  }

  // BUKU SAKU DETEKTIF MODAL
  function openPocketbook(tabName = activePocketTab) {
    activePocketTab = tabName;
    document.querySelectorAll('.pocket-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === activePocketTab);
    });
    renderPocketbookContent();
    $('pocketbook-modal').classList.remove('hidden');
  }

  function closePocketbook() {
    $('pocketbook-modal').classList.add('hidden');
  }

  function renderPocketbookContent() {
    const query = ($('pocket-search').value || '').trim().toLowerCase();
    const container = $('pocketbook-content');
    const data = window.POCKETBOOK_DATA;

    if (activePocketTab === 'overview') {
      const rows = data.overview.filter((r) =>
        Object.values(r).some((v) => v.toLowerCase().includes(query))
      );
      container.innerHTML = `
        <div class="pocket-note">
          <strong>Tabel Induk 8 Materi:</strong> Bandingkan famili, genom/replikasi, status zoonosis, rute/vektor, gejala khas, hingga uji konfirmasi lab.
        </div>
        <div class="table-scroll">
          <table class="pocket-table">
            <thead>
              <tr>
                <th>Penyakit</th>
                <th>Famili / Genus</th>
                <th>Genom &amp; Replikasi</th>
                <th>Inang &amp; Zoonosis</th>
                <th>Rute / Vektor</th>
                <th>Gejala / Lesi Khas</th>
                <th>Uji Konfirmasi Utama</th>
              </tr>
            </thead>
            <tbody>
              ${rows.length
                ? rows
                    .map(
                      (r) => `
                <tr>
                  <td><strong>${r.penyakit}</strong></td>
                  <td>${r.famili}</td>
                  <td>${r.genom}</td>
                  <td>${r.inang}</td>
                  <td>${r.ruteVektor}</td>
                  <td>${r.gejalaKhas}</td>
                  <td>${r.ujiUtama}</td>
                </tr>`
                    )
                    .join('')
                : `<tr><td colspan="7">Tidak ada data yang cocok dengan pencarian "${query}".</td></tr>`}
            </tbody>
          </table>
        </div>
      `;
    } else if (activePocketTab === 'diagnostics') {
      const cards = data.diagnostics.filter(
        (c) =>
          c.title.toLowerCase().includes(query) ||
          c.items.some((it) => it.toLowerCase().includes(query))
      );
      container.innerHTML = `
        <div class="pocket-note">
          <strong>Panduan Mini-Lab:</strong> Aturan preparasi sampel (4°C vs formalin terpisah, semen 10x FBS, ice pack ≤48 jam vs dry ice) &amp; 4 kuadran ELISA BVDV.
        </div>
        <div class="pocket-grid-cards">
          ${cards
            .map(
              (c) => `
            <div class="pocket-mini-card">
              <h4>${c.title}</h4>
              <ul>${c.items.map((it) => `<li>${it}</li>`).join('')}</ul>
            </div>`
            )
            .join('')}
        </div>
      `;
    } else if (activePocketTab === 'ddx') {
      const sections = data.ddx.filter(
        (sec) =>
          sec.title.toLowerCase().includes(query) ||
          sec.rows.some((row) => row.some((cell) => cell.toLowerCase().includes(query)))
      );
      container.innerHTML = sections
        .map(
          (sec) => `
        <h4 style="margin: 0.5rem 0;">${sec.title}</h4>
        <div class="table-scroll">
          <table class="pocket-table">
            <thead>
              <tr>
                <th>Penyakit</th>
                <th>Inang / Agen / Usia</th>
                <th>Ciri Kultur / Klinis</th>
                <th>Pembeda Kunci (DDx)</th>
              </tr>
            </thead>
            <tbody>
              ${sec.rows
                .map(
                  (row) => `
                <tr>
                  <td><strong>${row[0]}</strong></td>
                  <td>${row[1]}</td>
                  <td>${row[2]}</td>
                  <td>${row[3]}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>`
        )
        .join('');
    } else if (activePocketTab === 'situasi') {
      const outbreaks = data.situasi.outbreaks.filter((o) =>
        Object.values(o).some((v) => v.toLowerCase().includes(query))
      );
      const prions = data.situasi.prionInactivation.filter((p) =>
        Object.values(p).some((v) => v.toLowerCase().includes(query))
      );
      container.innerHTML = `
        <h4 style="margin-bottom:0.5rem;">🌏 Kejadian Emerging &amp; Re-Emerging (2025–2026)</h4>
        <div class="table-scroll">
          <table class="pocket-table">
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Wilayah</th>
                <th>Penyakit</th>
                <th>Keterangan Epidemiologis</th>
              </tr>
            </thead>
            <tbody>
              ${outbreaks
                .map(
                  (o) => `
                <tr>
                  <td><strong>${o.tanggal}</strong></td>
                  <td>${o.wilayah}</td>
                  <td><span class="stage-chip">${o.penyakit}</span></td>
                  <td>${o.info}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
        <h4 style="margin: 0.75rem 0 0.5rem;">☣️ Tabel 32.2: Efek Perlakuan Fisik &amp; Kimia terhadap Infektivitas Prion</h4>
        <div class="table-scroll">
          <table class="pocket-table">
            <thead>
              <tr>
                <th>Perlakuan</th>
                <th>Pengurangan Infektivitas</th>
              </tr>
            </thead>
            <tbody>
              ${prions
                .map(
                  (p) => `
                <tr>
                  <td><strong>${p.perlakuan}</strong></td>
                  <td>${p.reduksi}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  // EVENT BINDINGS
  function bindEvents() {
    $('btn-home').addEventListener('click', () => {
      renderHome();
      showScreen('screen-home');
    });

    $('btn-back-map').addEventListener('click', () => {
      renderHome();
      showScreen('screen-home');
    });

    $('btn-start-next').addEventListener('click', () => {
      startStage(getNextPlayableStageId());
    });

    $('btn-submit-step').addEventListener('click', handleCheckStep);
    $('btn-next-step').addEventListener('click', advanceStep);

    $('btn-summary-home').addEventListener('click', () => {
      renderHome();
      showScreen('screen-home');
    });

    $('btn-summary-retry').addEventListener('click', () => startStage(activeStageId));

    $('btn-summary-next').addEventListener('click', () => {
      if (activeStageId < window.STAGES.length) {
        startStage(activeStageId + 1);
      } else {
        renderGraduation();
      }
    });

    $('btn-view-cert').addEventListener('click', renderGraduation);
    $('btn-cert-home').addEventListener('click', () => {
      renderHome();
      showScreen('screen-home');
    });
    $('btn-cert-book').addEventListener('click', () => openPocketbook('overview'));

    $('toggle-unlock-all').addEventListener('change', (e) => {
      state.unlockAll = e.target.checked;
      saveState();
      renderHome();
    });

    $('btn-reset-progress').addEventListener('click', () => {
      if (confirm('Reset seluruh skor, streak, dan progres 8 stage?')) {
        state = structuredClone(DEFAULT_STATE);
        saveState();
        renderHome();
      }
    });

    $('btn-pocketbook').addEventListener('click', () => openPocketbook(activePocketTab));
    $('btn-open-book-hero').addEventListener('click', () => openPocketbook('overview'));
    $('btn-close-pocketbook').addEventListener('click', closePocketbook);
    $('pocketbook-modal').addEventListener('click', (e) => {
      if (e.target === $('pocketbook-modal')) closePocketbook();
    });

    document.querySelectorAll('.pocket-tab').forEach((tab) => {
      tab.addEventListener('click', () => openPocketbook(tab.dataset.tab));
    });
    $('pocket-search').addEventListener('input', renderPocketbookContent);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !$('pocketbook-modal').classList.contains('hidden')) {
        closePocketbook();
      }
    });
  }

  bindEvents();
  renderHome();
})();
