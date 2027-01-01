const DEFAULT_MANUALS = [
  {
    id: 1,
    code: "SAFETY-LOTO",
    file: "",
    title_vi: "Quy trình khóa an toàn LOTO (Lockout / Tagout)",
    title_ko: "LOTO 안전 잠금 절차 (Lockout / Tagout)",
    content_vi: "1. Tuân thủ nguyên tắc 1.1.1 (1 người - 1 ổ khóa - 1 chìa khóa).\n2. Nhà thầu sử dụng ổ khóa màu đỏ.\n3. Kiểm tra thử nút khởi động để xác nhận đã ngắt hoàn toàn năng lượng trước khi thao tác.",
    content_ko: "1. 1인 1자물쇠 1열쇠(1.1.1) 철칙을 준수합니다.\n2. 협력사 작업자는 빨간색 자물쇠를 사용합니다.\n3. 작업 전 기동 버튼을 테스트하여 에너지 차단을 확인합니다."
  }
];

let lang = 'vi';
let isAdmin = sessionStorage.getItem('fat_admin') === 'true';
let manuals = JSON.parse(localStorage.getItem('fat_manuals_v4')) || (typeof MANUAL_DATA !== 'undefined' ? MANUAL_DATA : DEFAULT_MANUALS);
let currentQuizId = (typeof QUIZ_DATA !== 'undefined' && QUIZ_DATA.length > 0) ? QUIZ_DATA[0].id : '';

const I18N = {
  vi: {
    subtitle: "Hệ thống Tài liệu & Kiểm tra",
    tabManuals: "Tài liệu (Manual)",
    tabTests: "Kiểm tra (LOTO / 1번~)",
    loginBtn: "Đăng nhập Admin",
    loggedInBtn: "Admin: Khang",
    searchPlaceholder: "Tìm kiếm tiêu đề, mã tài liệu, nội dung...",
    readMore: "Xem chi tiết & Hình ảnh",
    openFull: "Mở toàn màn hình",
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
    readMore: "상세 및 이미지 보기",
    openFull: "전체 화면으로 열기",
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
    footer.style.flexWrap = 'wrap';

    const btnRead = el('button', 'btn-primary', t.readMore);
    btnRead.addEventListener('click', function() { viewManual(m.id); });
    footer.appendChild(btnRead);

    if (isAdmin) {
      const btnEdit = el('button', 'btn-outline', t.edit);
      btnEdit.addEventListener('click', function() { openEditorModal(m.id); });
      const btnDel = el('button', 'btn-danger', t.del);
      btnDel.addEventListener('click', function() { deleteManual(m.id); });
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

  const isVisionPro = m.code && m.code.toUpperCase().startsWith('VISIONPRO');
  const isUnlocked = isAdmin || sessionStorage.getItem('vp_unlocked') === 'true';

  if (isVisionPro && !isUnlocked) {
    const msg = lang === 'vi'
      ? 'Tài liệu lập trình VisionPro yêu cầu mật khẩu. Vui lòng nhập mật khẩu:'
      : 'VisionPro 프로그래밍 매뉴얼은 비밀번호가 필요합니다. 비밀번호를 입력하세요:';
    const inputPass = prompt(msg);
    if (inputPass !== '1511') {
      if (inputPass !== null) {
        alert(lang === 'vi' ? 'Sai mật khẩu!' : '비밀번호가 일치하지 않습니다!');
      }
      return;
    }
    sessionStorage.setItem('vp_unlocked', 'true');
  }
  const t = I18N[lang];
  const modalBox = document.querySelector('#view-modal .modal');
  modalBox.style.maxWidth = '950px';

  document.getElementById('view-code').textContent = m.code;
  document.getElementById('view-title').textContent = lang === 'vi' ? m.title_vi : (m.title_ko || m.title_vi);

  const container = document.getElementById('view-content');
  container.innerHTML = '';

  const textDiv = el('div', '', lang === 'vi' ? m.content_vi : (m.content_ko || m.content_vi));
  textDiv.style.marginBottom = '16px';
  textDiv.style.lineHeight = '1.7';
  container.appendChild(textDiv);

  const fileUrl = lang === 'vi' ? (m.file || m.pdf || '') : (m.file_ko || '');
  const fallbackViPdf = m.file || m.pdf || '';

  if (fileUrl) {
    const bar = el('div');
    bar.style.marginBottom = '10px';
    const openBtn = el('button', 'btn-success', t.openFull);
    openBtn.addEventListener('click', function() { window.open(encodeURI(fileUrl), '_blank'); });
    bar.appendChild(openBtn);
    container.appendChild(bar);

    const frame = document.createElement('iframe');
    frame.src = encodeURI(fileUrl);
    frame.style.width = '100%';
    frame.style.height = '65vh';
    frame.style.border = '1px solid #cbd5e1';
    frame.style.borderRadius = '8px';
    container.appendChild(frame);
  } else if (lang === 'ko' && fallbackViPdf) {
    const noteBox = el('div');
    noteBox.style.padding = '12px';
    noteBox.style.background = '#f8fafc';
    noteBox.style.border = '1px solid #e2e8f0';
    noteBox.style.borderRadius = '8px';
    noteBox.style.display = 'flex';
    noteBox.style.justifyContent = 'space-between';
    noteBox.style.alignItems = 'center';
    noteBox.style.flexWrap = 'wrap';
    noteBox.style.gap = '8px';

    noteBox.appendChild(el('span', '', '※ 원본 도면 및 화면 캡처 이미지는 베트남어 PDF에서 확인할 수 있습니다:'));
    const refBtn = el('button', 'btn-outline', '원본 PDF 도면 보기 (베트남어)');
    refBtn.addEventListener('click', function() { window.open(encodeURI(fallbackViPdf), '_blank'); });
    noteBox.appendChild(refBtn);
    container.appendChild(noteBox);
  }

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
  const oldItem = idVal ? manuals.find(x => x.id === Number(idVal)) : null;
  const item = {
    id: idVal ? Number(idVal) : Date.now(),
    code: document.getElementById('edit-code').value.trim() || 'MANUAL',
    file: oldItem ? (oldItem.file || oldItem.pdf || '') : '',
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
  localStorage.setItem('fat_manuals_v4', JSON.stringify(manuals));
  closeModal('editor-modal');
  renderManuals();
}

function deleteManual(id) {
  if (!confirm(I18N[lang].confirmDel)) return;
  manuals = manuals.filter(x => x.id !== id);
  localStorage.setItem('fat_manuals_v4', JSON.stringify(manuals));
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
    const label = lang === 'vi' ? q.name_vi : q.name_ko;
    const cls = q.id === currentQuizId ? 'btn-primary' : 'btn-outline';
    const btn = el('button', cls, label);
    btn.addEventListener('click', function() { selectQuiz(q.id); });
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
btnSub.addEventListener('click', gradeQuiz);
const btnRes = el('button', 'btn-outline', t.resetQuiz);
btnRes.addEventListener('click', renderQuiz);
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
