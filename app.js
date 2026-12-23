
const DEFAULT_MANUALS = [
  {
    id: 1,
    code: "SAFETY-LOTO",
    title_vi: "Quy trình khóa an toàn LOTO (Lockout / Tagout)",
    title_ko: "LOTO 안전 잠금 절차 (Lockout / Tagout)",
    content_vi: "1. Tuân thủ nguyên tắc 1.1.1 (1 người - 1 ổ khóa - 1 chìa khóa).\n2. Nhà thầu sử dụng ổ khóa màu đỏ.\n3. Kiểm tra thử nút khởi động để xác nhận đã ngắt hoàn toàn năng lượng trước khi thao tác.",
    content_ko: "1. 1인 1자물쇠 1열쇠(1.1.1) 철칙을 준수합니다.\n2. 협력사 작업자는 빨간색 자물쇠를 사용합니다.\n3. 작업 전 기동 버튼을 테스트하여 에너지 차단을 확인합니다."
  }
];

let lang = 'vi';
let isAdmin = sessionStorage.getItem('fat_admin') === 'true';
let manuals = JSON.parse(localStorage.getItem('fat_manuals')) || DEFAULT_MANUALS;
let currentQuizId = (typeof QUIZ_DATA !== 'undefined' && QUIZ_DATA.length > 0) ? QUIZ_DATA[0].id : '';

const I18N = {
  vi: {
    subtitle: "Hệ thống Tài liệu & Kiểm tra",
    tabManuals: "Tài liệu (Manual)",
    tabTests: "Kiểm tra (LOTO / 1번~)",
    loginBtn: "Đăng nhập Admin",
    loggedInBtn: "Admin: Khang",
    searchPlaceholder: "Tìm kiếm tiêu đề, mã tài liệu, nội dung...",
    readMore: "Xem chi tiết",
    edit: "Sửa",
    del: "Xóa",
    close: "Đóng",
    submitQuiz: "Nộp bài & Chấm điểm",
    resetQuiz: "Làm lại",
    scoreText: "Kết quả của bạn:",
    confirmDel: "Bạn có chắc muốn xóa tài liệu này?",
    loginErr: "Sai tài khoản hoặc mật khẩu!"
  },
  ko: {
    subtitle: "매뉴얼 및 평가 시스템",
    tabManuals: "매뉴얼 (Manual)",
    tabTests: "시험 평가 (LOTO / 1번~)",
    loginBtn: "관리자 로그인",
    loggedInBtn: "관리자: Khang",
    searchPlaceholder: "제목, 문서 코드, 내용 검색...",
    readMore: "상세 보기",
    edit: "수정",
    del: "삭제",
    close: "닫기",
    submitQuiz: "제출 및 채점",
    resetQuiz: "다시 풀기",
    scoreText: "평가 결과:",
    confirmDel: "이 매뉴얼을 삭제하시겠습니까?",
    loginErr: "아이디 또는 비밀번호가 일치하지 않습니다!"
  }
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function toggleLang() {
  lang = lang === 'vi' ? 'ko' : 'vi';
  applyLanguage();
}

function applyLanguage() {
  const t = I18N[lang];
  document.getElementById('ui-subtitle').textContent = t.subtitle;
  document.getElementById('tab-manuals').textContent = t.tabManuals;
  document.getElementById('tab-tests').textContent = t.tabTests;
  document.getElementById('btn-login-status').textContent = isAdmin ? t.loggedInBtn : t.loginBtn;
  document.getElementById('search-input').placeholder = t.searchPlaceholder;
  document.getElementById('ui-btn-close').textContent = t.close;
  document.getElementById('admin-bar').style.display = isAdmin ? 'flex' : 'none';
  renderManuals();
  renderQuizTabs();
  renderQuiz();
}

function switchTab(tab) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.btn-nav').forEach(b => b.classList.remove('active'));
  document.getElementById('sec-' + tab).classList.add('active');
  document.getElementById('tab-' + tab).classList.add('active');
}

function renderManuals() {
  const keyword = document.getElementById('search-input').value.toLowerCase().trim();
  const list = document.getElementById('manual-list');
  const t = I18N[lang];
  list.innerHTML = '';

  const filtered = manuals.filter(m =>
    m.code.toLowerCase().includes(keyword) ||
    m.title_vi.toLowerCase().includes(keyword) ||
    m.title_ko.toLowerCase().includes(keyword) ||
    m.content_vi.toLowerCase().includes(keyword) ||
    m.content_ko.toLowerCase().includes(keyword)
  );

  filtered.forEach(m => {
    const title = lang === 'vi' ? m.title_vi : (m.title_ko || m.title_vi);
    const content = lang === 'vi' ? m.content_vi : (m.content_ko || m.content_vi);

    const card = el('div', 'card');
    const top = el('div');
    top.appendChild(el('span', 'tag', m.code));
    top.appendChild(el('h3', '', title));
    top.appendChild(el('p', '', content.length > 130 ? content.substring(0, 130) + '...' : content));

    const footer = el('div', 'card-footer');
    const btnRead = el('button', 'btn-primary', t.readMore);
    btnRead.onclick = () => viewManual(m.id);
    footer.appendChild(btnRead);

    if (isAdmin) {
      const btnEdit = el('button', 'btn-outline', t.edit);
      btnEdit.onclick = () => openEditorModal(m.id);
      const btnDel = el('button', 'btn-danger', t.del);
      btnDel.onclick = () => deleteManual(m.id);
      footer.appendChild(btnEdit);
      footer.appendChild(btnDel);
    }

    card.appendChild(top);
    card.appendChild(footer);
    list.appendChild(card);
  });
}

function viewManual(id) {
  const m = manuals.find(item => item.id === id);
  if (!m) return;
  document.getElementById('view-code').textContent = m.code;
  document.getElementById('view-title').textContent = lang === 'vi' ? m.title_vi : (m.title_ko || m.title_vi);
  document.getElementById('view-content').textContent = lang === 'vi' ? m.content_vi : (m.content_ko || m.content_vi);
  document.getElementById('view-modal').classList.add('open');
}

function openLoginModal() {
  if (isAdmin) return;
  document.getElementById('login-error').style.display = 'none';
  document.getElementById('login-modal').classList.add('open');
}

function handleLogin() {
  const u = document.getElementById('login-user').value.trim();
  const p = document.getElementById('login-pass').value.trim();
  if (u === 'Khang' && p === '1234') {
    isAdmin = true;
    sessionStorage.setItem('fat_admin', 'true');
    closeModal('login-modal');
    applyLanguage();
  } else {
    const err = document.getElementById('login-error');
    err.textContent = I18N[lang].loginErr;
    err.style.display = 'block';
  }
}

function logoutAdmin() {
  isAdmin = false;
  sessionStorage.removeItem('fat_admin');
  applyLanguage();
}

function openEditorModal(id) {
  document.getElementById('edit-id').value = id || '';
  if (id) {
    const m = manuals.find(x => x.id === id);
    document.getElementById('edit-code').value = m.code;
    document.getElementById('edit-title-vi').value = m.title_vi;
    document.getElementById('edit-title-ko').value = m.title_ko;
    document.getElementById('edit-content-vi').value = m.content_vi;
    document.getElementById('edit-content-ko').value = m.content_ko;
  } else {
    document.getElementById('edit-code').value = '';
    document.getElementById('edit-title-vi').value = '';
    document.getElementById('edit-title-ko').value = '';
    document.getElementById('edit-content-vi').value = '';
    document.getElementById('edit-content-ko').value = '';
  }
  document.getElementById('editor-modal').classList.add('open');
}

function saveManual() {
  const idVal = document.getElementById('edit-id').value;
  const item = {
    id: idVal ? Number(idVal) : Date.now(),
    code: document.getElementById('edit-code').value.trim() || 'MANUAL',
    title_vi: document.getElementById('edit-title-vi').value.trim(),
    title_ko: document.getElementById('edit-title-ko').value.trim(),
    content_vi: document.getElementById('edit-content-vi').value.trim(),
    content_ko: document.getElementById('edit-content-ko').value.trim()
  };
  if (idVal) {
    const idx = manuals.findIndex(x => x.id === Number(idVal));
    manuals[idx] = item;
  } else {
    manuals.unshift(item);
  }
  localStorage.setItem('fat_manuals', JSON.stringify(manuals));
  closeModal('editor-modal');
  renderManuals();
}

function deleteManual(id) {
  if (!confirm(I18N[lang].confirmDel)) return;
  manuals = manuals.filter(x => x.id !== id);
  localStorage.setItem('fat_manuals', JSON.stringify(manuals));
  renderManuals();
}

function exportData() {
  const blob = new Blob([JSON.stringify(manuals, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'fat_manuals_backup.json';
  a.click();
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function renderQuizTabs() {
  const container = document.getElementById('quiz-tabs');
  container.innerHTML = '';
  if (typeof QUIZ_DATA === 'undefined') return;

  QUIZ_DATA.forEach(q => {
    const btn = el('button', q.id === currentQuizId ? 'btn-primary' : 'btn-outline', lang === 'vi' ? q.name_vi : q.name_ko);
    btn.onclick = () => selectQuiz(q.id);
    container.appendChild(btn);
  });
}

function selectQuiz(id) {
  currentQuizId = id;
  renderQuizTabs();
  renderQuiz();
}

function renderQuiz() {
  const box = document.getElementById('quiz-container');
  box.innerHTML = '';
  if (typeof QUIZ_DATA === 'undefined') {
    box.textContent = 'Chưa tải được file quiz_data.js';
    return;
  }
  const quiz = QUIZ_DATA.find(q => q.id === currentQuizId);
  if (!quiz) return;
  const t = I18N[lang];

  const scoreDiv = el('div');
  scoreDiv.id = 'score-result';
  box.appendChild(scoreDiv);

  const heading = el('h2', '', lang === 'vi' ? quiz.name_vi : quiz.name_ko);
  heading.style.marginTop = '0';
  box.appendChild(heading);

  quiz.questions.forEach((item, qIdx) => {
    const qBlock = el('div', 'q-item');
    qBlock.appendChild(el('div', 'q-title', lang === 'vi' ? item.q_vi : item.q_ko));

    const opts = lang === 'vi' ? item.options_vi : item.options_ko;
    opts.forEach((opt, oIdx) => {
      const lbl = el('label', 'opt-label');
      lbl.id = 'opt-' + qIdx + '-' + oIdx;
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'q_' + qIdx;
      radio.value = oIdx;
      lbl.appendChild(radio);
      lbl.appendChild(document.createTextNode(' ' + opt));
      qBlock.appendChild(lbl);
    });
    box.appendChild(qBlock);
  });

  const btnRow = el('div');
  btnRow.style.marginTop = '20px';
  btnRow.style.display = 'flex';
  btnRow.style.gap = '10px';

  const btnSub = el('button', 'btn-success', t.submitQuiz);
  btnSub.onclick = gradeQuiz;
  const btnRes = el('button', 'btn-outline', t.resetQuiz);
  btnRes.onclick = renderQuiz;

  btnRow.appendChild(btnSub);
  btnRow.appendChild(btnRes);
box.appendChild(btnRow);
}
function gradeQuiz() {
const quiz = QUIZ_DATA.find(q => q.id === currentQuizId);
const t = I18N[lang];
let correctCount = 0;
quiz.questions.forEach((item, qIdx) => {
const selected = document.querySelector('input[name="q_' + qIdx + '"]:checked');
const chosen = selected ? Number(selected.value) : -1;
item.options_vi.forEach((_, oIdx) => {
const lbl = document.getElementById('opt-' + qIdx + '-' + oIdx);
lbl.classList.remove('opt-correct', 'opt-wrong');
if (oIdx === item.answer) lbl.classList.add('opt-correct');
else if (oIdx === chosen && chosen !== item.answer) lbl.classList.add('opt-wrong');
});
if (chosen === item.answer) correctCount++;
});
const total = quiz.questions.length;
const score = Math.round((correctCount / total) * 100);
const res = document.getElementById('score-result');
res.innerHTML = '';
res.appendChild(el('div', 'score-banner', t.scoreText + ' ' + correctCount + '/' + total + ' (' + score + '/100)'));
window.scrollTo({ top: 0, behavior: 'smooth' });
}
applyLanguage();

---

### 2. Sửa lại `index.html` cho thật ngắn gọn
Mở file **`index.html`** trên GitHub > bấm **cây bút ✏️** > xóa toàn bộ nội dung cũ, dán đoạn mã siêu gọn dưới đây vào rồi bấm **Commit changes**:

```html
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>FAT - Manual & Training Portal</title>
  <style>
    :root { --primary:#0f4c81; --primary-dark:#0a355c; --accent:#e67e22; --bg:#f4f6f9; --card:#fff; --text:#1e293b; --muted:#64748b; --border:#e2e8f0; --success:#16a34a; --danger:#dc2626; }
    * { box-sizing:border-box; font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif; }
    body { margin:0; background:var(--bg); color:var(--text); }
    header { background:var(--primary); color:#fff; padding:12px 24px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; }
    .logo-box { display:flex; align-items:center; gap:12px; }
    .logo-badge { background:#fff; color:var(--primary); font-weight:900; font-size:22px; letter-spacing:2px; padding:6px 14px; border-radius:6px; border-left:5px solid var(--accent); }
    .logo-sub { font-size:14px; opacity:0.9; }
    .nav-actions { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
    button { cursor:pointer; border:none; border-radius:6px; padding:8px 14px; font-size:14px; font-weight:600; }
    .btn-nav { background:rgba(255,255,255,0.15); color:#fff; }
    .btn-nav.active, .btn-nav:hover { background:#fff; color:var(--primary); }
    .btn-lang { background:var(--accent); color:#fff; }
    .btn-primary { background:var(--primary); color:#fff; }
    .btn-success { background:var(--success); color:#fff; }
    .btn-danger { background:var(--danger); color:#fff; }
    .btn-outline { background:#fff; border:1px solid var(--border); color:var(--text); }
    main { max-width:1100px; margin:24px auto; padding:0 16px; }
    .section { display:none; }
    .section.active { display:block; }
    .toolbar { display:flex; background:var(--card); padding:16px; border-radius:10px; border:1px solid var(--border); margin-bottom:20px; }
    .toolbar input { flex:1; padding:10px 14px; border:1px solid var(--border); border-radius:6px; font-size:15px; }
    .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(320px,1fr)); gap:16px; }
    .card { background:var(--card); border:1px solid var(--border); border-radius:10px; padding:18px; display:flex; flex-direction:column; justify-content:space-between; }
    .tag { display:inline-block; background:#e0f2fe; color:var(--primary); font-size:12px; font-weight:700; padding:3px 8px; border-radius:4px; margin-bottom:8px; }
    .card h3 { margin:4px 0 8px; font-size:17px; }
    .card p { color:var(--muted); font-size:14px; line-height:1.5; white-space:pre-line; }
    .card-footer { margin-top:14px; display:flex; gap:8px; justify-content:flex-end; }
    .modal-backdrop { display:none; position:fixed; inset:0; background:rgba(15,23,42,0.55); align-items:center; justify-content:center; padding:16px; z-index:100; }
    .modal-backdrop.open { display:flex; }
    .modal { background:#fff; width:100%; max-width:680px; max-height:88vh; overflow-y:auto; border-radius:12px; padding:24px; }
    .form-group { margin-bottom:14px; }
    .form-group label { display:block; font-weight:600; margin-bottom:6px; font-size:14px; }
    .form-group input, .form-group textarea { width:100%; padding:10px; border:1px solid var(--border); border-radius:6px; font-size:14px; }
    .quiz-tabs { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:18px; }
    .quiz-box { background:var(--card); border:1px solid var(--border); border-radius:10px; padding:20px; }
    .q-item { padding:16px 0; border-bottom:1px solid var(--border); }
    .q-title { font-weight:700; margin-bottom:10px; line-height:1.5; }
    .opt-label { display:block; padding:10px 12px; border:1px solid var(--border); border-radius:6px; margin-bottom:6px; cursor:pointer; }
    .opt-correct { background:#dcfce7 !important; border-color:var(--success) !important; font-weight:600; }
    .opt-wrong { background:#fee2e2 !important; border-color:var(--danger) !important; }
    .score-banner { padding:16px; border-radius:8px; background:#eff6ff; border:1px solid #bfdbfe; font-size:18px; font-weight:700; margin-bottom:16px; color:var(--primary); }
    .admin-bar { background:#fef3c7; border:1px solid #fde68a; padding:12px 16px; border-radius:8px; margin-bottom:16px; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; }
  </style>
</head>
<body>
<header>
  <div class="logo-box">
    <div class="logo-badge">FAT</div>
    <div class="logo-sub" id="ui-subtitle">Hệ thống Tài liệu & Kiểm tra</div>
  </div>
  <div class="nav-actions">
    <button class="btn-nav active" onclick="switchTab('manuals')" id="tab-manuals">Tài liệu (Manual)</button>
    <button class="btn-nav" onclick="switchTab('tests')" id="tab-tests">Kiểm tra (LOTO / 1번~)</button>
    <button class="btn-nav" onclick="openLoginModal()" id="btn-login-status">Đăng nhập Admin</button>
    <button class="btn-lang" onclick="toggleLang()" id="btn-lang">한국어 / VI</button>
  </div>
</header>
<main>
  <div class="admin-bar" id="admin-bar" style="display:none;">
    <span>Xin chào, <strong>Khang</strong> (Chế độ chỉnh sửa Manual)</span>
    <div style="display:flex; gap:8px; flex-wrap:wrap;">
      <button class="btn-success" onclick="openEditorModal()">+ Thêm Manual mới</button>
      <button class="btn-outline" onclick="exportData()">Xuất dữ liệu (JSON)</button>
      <button class="btn-danger" onclick="logoutAdmin()">Đăng xuất</button>
    </div>
  </div>
  <section id="sec-manuals" class="section active">
    <div class="toolbar"><input type="text" id="search-input" oninput="renderManuals()" placeholder="Tìm kiếm tiêu đề, mã tài liệu, nội dung..." /></div>
    <div class="grid" id="manual-list"></div>
  </section>
  <section id="sec-tests" class="section">
    <div class="quiz-tabs" id="quiz-tabs"></div>
    <div class="quiz-box" id="quiz-container"></div>
  </section>
</main>
<div class="modal-backdrop" id="view-modal">
  <div class="modal">
    <span class="tag" id="view-code"></span>
    <h2 id="view-title" style="margin-top:4px;"></h2>
    <div id="view-content" style="white-space:pre-line; line-height:1.6; margin:16px 0;"></div>
    <div style="text-align:right;"><button class="btn-primary" onclick="closeModal('view-modal')" id="ui-btn-close">Đóng</button></div>
  </div>
</div>
<div class="modal-backdrop" id="login-modal">
  <div class="modal" style="max-width:400px;">
    <h3>Đăng nhập Quản trị (Admin)</h3>
    <div class="form-group"><label>Tài khoản</label><input type="text" id="login-user" placeholder="Khang" /></div>
    <div class="form-group"><label>Mật khẩu</label><input type="password" id="login-pass" placeholder="••••" /></div>
    <p id="login-error" style="color:var(--danger); font-size:13px; display:none;"></p>
    <div style="display:flex; justify-content:flex-end; gap:8px;">
      <button class="btn-outline" onclick="closeModal('login-modal')">Hủy</button>
      <button class="btn-primary" onclick="handleLogin()">Đăng nhập</button>
    </div>
  </div>
</div>
<div class="modal-backdrop" id="editor-modal">
  <div class="modal">
    <h3>Thêm / Sửa Tài liệu</h3>
    <input type="hidden" id="edit-id" />
    <div class="form-group"><label>Mã tài liệu / Phân loại</label><input type="text" id="edit-code" placeholder="VD: SOP-01 / LOTO" /></div>
    <div class="form-group"><label>Tiêu đề (Tiếng Việt)</label><input type="text" id="edit-title-vi" /></div>
    <div class="form-group"><label>제목 (한국어)</label><input type="text" id="edit-title-ko" /></div>
    <div class="form-group"><label>Nội dung chi tiết (Tiếng Việt)</label><textarea id="edit-content-vi" rows="5"></textarea></div>
    <div class="form-group"><label>상세 내용 (한국어)</label><textarea id="edit-content-ko" rows="5"></textarea></div>
    <div style="display:flex; justify-content:flex-end; gap:8px;">
      <button class="btn-outline" onclick="closeModal('editor-modal')">Hủy</button>
      <button class="btn-success" onclick="saveManual()">Lưu tài liệu</button>
    </div>
  </div>
</div>
<script src="quiz_data.js"></script>
<script src="app.js"></script>
</body>
</html>
