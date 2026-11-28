// ════════════════════════════════════════
//   APP LOGIC  —  app.js
// ════════════════════════════════════════

const API = 'http://localhost:3000'

let students  = []
let subjects  = []
let selected  = null
let editSubId = null
let showEditStd = false
let addSubjectOpen = false

// ── INIT ──────────────────────────────
async function init() {
  await loadStudents()
  await loadSubjects()
}

async function loadStudents() {
  const res = await fetch(`${API}/students`)
  students = await res.json()
  renderPills()
}

async function loadSubjects() {
  const res = await fetch(`${API}/subjects`)
  subjects = await res.json()
  if (selected) {
    renderSubjectList()
    const mySubjects = subjects.filter(x => x.studentId == selected.id)
    renderGPAPanel(mySubjects)
  }
}

// ── PILLS ─────────────────────────────
function renderPills() {
  const wrap = document.getElementById('studentPills')
  wrap.innerHTML = ''
  students.forEach(std => {
    const btn = document.createElement('button')
    btn.className = 'pill' + (selected?.id === std.id ? ' active' : '')
    btn.textContent = std.name
    btn.onclick = () => selectStudent(std)
    wrap.appendChild(btn)
  })
}

// ── SELECT STUDENT ────────────────────
function selectStudent(std) {
  if (selected?.id === std.id) {
    selected = null
    document.getElementById('contentWrap').style.display = 'none'
    document.getElementById('subjectsCard').style.display = 'none'
    renderPills()
    return
  }
  selected = std
  showEditStd = false
  editSubId = null
  addSubjectOpen = false

  document.getElementById('contentWrap').style.display = 'grid'
  document.getElementById('subjectsCard').style.display = 'block'

  renderPills()
  renderStudentCard()
  renderSubjectList()

  const mySubjects = subjects.filter(x => x.studentId == selected.id)
  renderGPAPanel(mySubjects)

  // Scroll into view
  document.getElementById('contentWrap').scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// ── STUDENT CARD ──────────────────────
function renderStudentCard() {
  const s = selected
  document.getElementById('stdInfo').innerHTML = `
    <div class="info-row"><span class="info-key">STUDENT ID</span><span class="info-val">${s.studentId}</span></div>
    <div class="info-row"><span class="info-key">NAME</span><span class="info-val">${s.name} ${s.lastname}</span></div>
    <div class="info-row"><span class="info-key">MAJOR</span><span class="info-val">${s.major}</span></div>
    <div class="info-row"><span class="info-key">UNIVERSITY</span><span class="info-val">${s.univer || '—'}</span></div>
    <div class="info-row"><span class="info-key">SCHOOL</span><span class="info-val">${s.school}</span></div>
  `

  document.getElementById('eStudentId').value = s.studentId
  document.getElementById('eName').value      = s.name
  document.getElementById('eLastname').value  = s.lastname
  document.getElementById('eMajor').value     = s.major
  document.getElementById('eSchool').value    = s.school

  setEditMode(showEditStd)
}

document.getElementById('btnEditStd').addEventListener('click', () => {
  showEditStd = !showEditStd
  setEditMode(showEditStd)
})

function setEditMode(on) {
  document.getElementById('stdView').style.display  = on ? 'none' : 'block'
  document.getElementById('stdEdit').style.display  = on ? 'block' : 'none'
  const btn = document.getElementById('btnEditStd')
  btn.classList.toggle('active', on)
  btn.textContent = on ? '✕ ยกเลิก' : '✎ แก้ไข'
}

async function saveStudent() {
  selected.studentId = document.getElementById('eStudentId').value
  selected.name      = document.getElementById('eName').value
  selected.lastname  = document.getElementById('eLastname').value
  selected.major     = document.getElementById('eMajor').value
  selected.school    = document.getElementById('eSchool').value

  await fetch(`${API}/students/${selected.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(selected)
  })

  showEditStd = false
  renderStudentCard()
  renderPills()
  toast('✓ แก้ไขนิสิตสำเร็จ')
  await loadStudents()
}

// ── SUBJECT LIST ──────────────────────
function renderSubjectList() {
  const wrap = document.getElementById('subjectList')
  wrap.innerHTML = ''

  const mySubs = subjects.filter(x => x.studentId == selected.id)

  if (mySubs.length === 0) {
    wrap.innerHTML = '<div class="empty-state">— ยังไม่มีรายวิชา —</div>'
    return
  }

  mySubs.forEach((s, i) => {
    const el = document.createElement('div')

    if (editSubId === s.id) {
      el.className = 'subject-edit-row'
      el.innerHTML = `
        <div class="edit-inline-grid">
          <input class="field-input" id="es_code"   value="${s.code}">
          <input class="field-input" id="es_name"   value="${s.name}">
          <input class="field-input" id="es_credit" value="${s.credit}" type="number">
          <select class="field-input" id="es_grade">
            ${gradeOptions(s.grade)}
          </select>
        </div>
        <div class="edit-actions">
          <button class="btn-save" onclick="saveSubject('${s.id}')">💾 บันทึก</button>
          <button class="btn-icon" onclick="cancelEditSub()">✕</button>
        </div>
      `
    } else {
      el.className = 'subject-row'
      el.style.animationDelay = `${i * 40}ms`
      el.innerHTML = `
        <span class="sub-code">${s.code}</span>
        <span class="sub-name">${s.name}</span>
        <span class="sub-credit">${s.credit} น.</span>
        ${gradeBadge(s.grade)}
        <div class="row-actions">
          <button class="btn-icon" onclick="editSubject('${s.id}')">✎</button>
          <button class="btn-icon danger" onclick="deleteSubject('${s.id}')">🗑</button>
        </div>
      `
    }
    wrap.appendChild(el)
  })
}

function gradeOptions(selected) {
  return ['A','B+','B','C+','C','D+','D','F'].map(g =>
    `<option ${g === selected ? 'selected' : ''}>${g}</option>`
  ).join('')
}

function editSubject(id) {
  editSubId = id
  renderSubjectList()
}

function cancelEditSub() {
  editSubId = null
  renderSubjectList()
}

async function saveSubject(id) {
  const sub = subjects.find(x => x.id == id)
  sub.code   = document.getElementById('es_code').value
  sub.name   = document.getElementById('es_name').value
  sub.credit = document.getElementById('es_credit').value
  sub.grade  = document.getElementById('es_grade').value

  await fetch(`${API}/subjects/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(sub)
  })

  editSubId = null
  toast('✓ แก้ไขวิชาสำเร็จ')
  await loadSubjects()
}

async function deleteSubject(id) {
  if (!confirm('ยืนยันลบวิชานี้?')) return
  await fetch(`${API}/subjects/${id}`, { method: 'DELETE' })
  toast('🗑 ลบวิชาแล้ว')
  await loadSubjects()
}

// ── ADD SUBJECT ───────────────────────
function toggleAddForm() {
  addSubjectOpen = !addSubjectOpen
  document.getElementById('addSubjectForm').style.display = addSubjectOpen ? 'block' : 'none'
  document.getElementById('btnAddToggle').textContent = addSubjectOpen ? '✕ ปิด' : '＋ เพิ่มวิชา'
}

async function addSubject() {
  const code   = document.getElementById('sCode').value.trim()
  const name   = document.getElementById('sName').value.trim()
  const credit = document.getElementById('sCredit').value.trim()
  const grade  = document.getElementById('sGrade').value

  if (!code || !name || !credit || !grade) {
    toast('⚠ กรอกข้อมูลให้ครบ', true); return
  }

  await fetch(`${API}/subjects`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, name, credit, grade, studentId: selected.id })
  })

  document.getElementById('sCode').value   = ''
  document.getElementById('sName').value   = ''
  document.getElementById('sCredit').value = ''
  document.getElementById('sGrade').value  = ''
  toast('✓ เพิ่มวิชาสำเร็จ')
  await loadSubjects()
}

// ── ADD STUDENT ───────────────────────
function toggleAddStudent() {
  const form = document.getElementById('addStudentForm')
  const arrow = document.getElementById('addStudentArrow')
  const open = form.style.display === 'block'
  form.style.display  = open ? 'none' : 'block'
  arrow.textContent   = open ? '▾' : '▴'
}

async function addStudent() {
  const data = {
    studentId: document.getElementById('nsStudentId').value.trim(),
    name:      document.getElementById('nsName').value.trim(),
    lastname:  document.getElementById('nsLastname').value.trim(),
    major:     document.getElementById('nsMajor').value,
    univer:    document.getElementById('nsUniver').value.trim(),
    school:    document.getElementById('nsSchool').value.trim(),
    image:     ''
  }

  if (!data.studentId || !data.name) {
    toast('⚠ กรอก รหัส + ชื่อ ให้ครบ', true); return
  }

  await fetch(`${API}/students`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })

  ;['nsStudentId','nsName','nsLastname','nsUniver','nsSchool'].forEach(id => {
    document.getElementById(id).value = ''
  })
  document.getElementById('nsMajor').value = ''
  toast('✓ เพิ่มนิสิตสำเร็จ')
  await loadStudents()
}

// ── TOAST ─────────────────────────────
let toastTimer = null
function toast(msg, isWarn = false) {
  const el = document.createElement('div')
  el.className = 'toast'
  el.textContent = msg
  if (isWarn) el.style.borderColor = '#e05252'
  if (isWarn) el.style.color = '#e05252'
  document.body.appendChild(el)

  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => el.remove(), 2800)
}

// ── START ─────────────────────────────
init()