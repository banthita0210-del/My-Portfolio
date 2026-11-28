<script setup>
import { ref, computed, onMounted } from "vue"
import { useRoute } from "vue-router"

import banImg from "../assets/ban.jpg"

import {
  getStudentById,
  updateStudent,
  getSubjectsByStudentId,
  addSubject,
  updateSubject,
  deleteSubject,
} from "../services/studentService"

const route = useRoute()

// ── STATE ─────────────────────────────

const student = ref(null)
const subjects = ref([])

// Student edit
const isEditingStudent = ref(false)
const editForm = ref({})

// Subject add
const showAddForm = ref(false)
const addForm = ref({ code: "", name: "", credit: "", grade: "" })

// Subject edit
const editSubjectId = ref(null)
const editSubForm = ref({})

// Toast notification
const toastMsg = ref("")
const toastError = ref(false)
let toastTimer = null

function showToast(msg, isErr = false) {
  toastMsg.value = msg
  toastError.value = isErr
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMsg.value = ""
  }, 3000)
}

// ── GPA CALCULATION ───────────────────

const gradePoints = {
  A: 4.0,
  "B+": 3.5,
  B: 3.0,
  "C+": 2.5,
  C: 2.0,
  "D+": 1.5,
  D: 1.0,
  F: 0.0,
}

const totalCredits = computed(() => {
  return subjects.value.reduce((sum, s) => sum + (Number(s.credit) || 0), 0)
})

const gpa = computed(() => {
  let totalPoints = 0
  let credits = 0
  for (const s of subjects.value) {
    const cred = Number(s.credit) || 0
    const point = gradePoints[s.grade]
    if (point !== undefined && cred > 0) {
      totalPoints += point * cred
      credits += cred
    }
  }
  return credits > 0 ? (totalPoints / credits).toFixed(2) : "0.00"
})

const gpaRingOffset = computed(() => {
  const circumference = 326.73 // 2 * PI * 52
  const val = Math.min(Math.max(Number(gpa.value) || 0, 0), 4.0)
  const ratio = val / 4.0
  return circumference * (1 - ratio)
})

// ── LOAD DATA ─────────────────────────

onMounted(async () => {
  await loadData()
})

async function loadData() {
  try {
    student.value = await getStudentById(route.params.id)
    subjects.value = await getSubjectsByStudentId(route.params.id)
  } catch (error) {
    console.error(error)
  }
}

// ── STUDENT EDIT ──────────────────────

function startEditStudent() {
  editForm.value = {
    studentId: student.value.studentId,
    name: student.value.name,
    lastname: student.value.lastname,
    major: student.value.major,
    school: student.value.school,
  }
  isEditingStudent.value = true
}

function cancelEditStudent() {
  isEditingStudent.value = false
}

async function saveStudent() {
  try {
    await updateStudent(student.value.id, editForm.value)
    student.value = { ...student.value, ...editForm.value }
    isEditingStudent.value = false
    showToast("✓ บันทึกข้อมูลนิสิตลงฐานข้อมูลสำเร็จ")
  } catch (error) {
    console.error(error)
    showToast("⚠ เกิดข้อผิดพลาดในการบันทึก", true)
  }
}

// ── SUBJECT ADD ───────────────────────

function toggleAddSubject() {
  showAddForm.value = !showAddForm.value
  addForm.value = { code: "", name: "", credit: "", grade: "" }
}

async function saveNewSubject() {
  if (!addForm.value.code || !addForm.value.name || !addForm.value.credit || !addForm.value.grade) {
    showToast("⚠ กรุณากรอกข้อมูลรายวิชาให้ครบทุกช่อง", true)
    return
  }
  try {
    await addSubject({
      ...addForm.value,
      credit: Number(addForm.value.credit),
      studentId: String(route.params.id),
    })
    showAddForm.value = false
    addForm.value = { code: "", name: "", credit: "", grade: "" }
    subjects.value = await getSubjectsByStudentId(route.params.id)
    showToast("✓ เพิ่มรายวิชาและบันทึกลงฐานข้อมูลสำเร็จ")
  } catch (error) {
    console.error(error)
    showToast("⚠ เกิดข้อผิดพลาดในการเพิ่มวิชา", true)
  }
}

// ── SUBJECT EDIT ──────────────────────

function startEditSubject(sub) {
  editSubjectId.value = sub.id
  editSubForm.value = {
    code: sub.code,
    name: sub.name,
    credit: sub.credit,
    grade: sub.grade,
  }
}

function cancelEditSubject() {
  editSubjectId.value = null
}

async function saveEditSubject() {
  try {
    await updateSubject(editSubjectId.value, {
      ...editSubForm.value,
      credit: Number(editSubForm.value.credit),
    })
    editSubjectId.value = null
    subjects.value = await getSubjectsByStudentId(route.params.id)
    showToast("✓ แก้ไขรายวิชาและบันทึกลงฐานข้อมูลสำเร็จ")
  } catch (error) {
    console.error(error)
    showToast("⚠ เกิดข้อผิดพลาดในการแก้ไขวิชา", true)
  }
}

// ── SUBJECT DELETE ────────────────────

async function confirmDeleteSubject(id) {
  if (!confirm("ยืนยันลบวิชานี้?")) return
  try {
    await deleteSubject(id)
    subjects.value = await getSubjectsByStudentId(route.params.id)
    showToast("✓ ลบรายวิชาออกจากฐานข้อมูลสำเร็จ")
  } catch (error) {
    console.error(error)
  }
}

// ── GRADE OPTIONS ─────────────────────

const gradeOptions = ["A", "B+", "B", "C+", "C", "D+", "D", "F"]
</script>

<template>

  <main
    v-if="student"
    class="resume"
  >

    <!-- ═══ HEADER ═══ -->

    <section class="resume-header">

      <div class="profile">

        <div class="profile-img">
          <img
            :src="banImg"
            alt="Student Photo"
          />
        </div>

        <div>

          <h1>
            {{ student.name }}
            {{ student.lastname }}
          </h1>

          <p class="major-text">
            {{ student.major }}
          </p>

        </div>

      </div>

    </section>


    <!-- ═══ SPLIT SECTION: PERSONAL INFO (LEFT) & GPA CIRCLE GRAPH (RIGHT) ═══ -->

    <section class="resume-section split-section-wrap">

      <div class="split-grid">

        <!-- LEFT COLUMN: PERSONAL INFORMATION -->
        <div class="split-col info-card">

          <div class="section-header">
            <h2>PERSONAL INFORMATION</h2>

            <button
              class="btn-edit"
              @click="isEditingStudent ? cancelEditStudent() : startEditStudent()"
            >
              {{ isEditingStudent ? '✕ ยกเลิก' : '✎ แก้ไข' }}
            </button>
          </div>

          <!-- VIEW MODE -->
          <div
            v-if="!isEditingStudent"
            class="info-grid"
          >
            <span>Student ID</span>
            <strong>{{ student.studentId }}</strong>

            <span>Name</span>
            <strong>{{ student.name }} {{ student.lastname }}</strong>

            <span>Major</span>
            <strong>{{ student.major }}</strong>

            <span>School</span>
            <strong>{{ student.school }}</strong>
          </div>

          <!-- EDIT MODE -->
          <div
            v-else
            class="edit-form"
          >
            <div class="form-group">
              <label>รหัสนิสิต</label>
              <input v-model="editForm.studentId" class="field-input" />
            </div>

            <div class="form-group">
              <label>ชื่อ</label>
              <input v-model="editForm.name" class="field-input" />
            </div>

            <div class="form-group">
              <label>นามสกุล</label>
              <input v-model="editForm.lastname" class="field-input" />
            </div>

            <div class="form-group">
              <label>สาขา</label>
              <input v-model="editForm.major" class="field-input" />
            </div>

            <div class="form-group">
              <label>โรงเรียนเดิม</label>
              <input v-model="editForm.school" class="field-input" />
            </div>

            <button
              class="btn-save"
              @click="saveStudent"
            >
              💾 บันทึก
            </button>
          </div>

        </div>

        <!-- RIGHT COLUMN: CIRCLE GRAPH & CREDITS BREAKDOWN -->
        <div class="split-col gpa-card">

          <div class="section-header">
            <h2>ACADEMIC PERFORMANCE</h2>
          </div>

          <div class="gpa-chart-container">

            <!-- CIRCULAR GAUGE -->
            <div class="ring-wrap">
              <svg class="gpa-svg" viewBox="0 0 128 128">
                <!-- Track -->
                <circle
                  cx="64"
                  cy="64"
                  r="52"
                  class="ring-track"
                />
                <!-- Progress -->
                <circle
                  cx="64"
                  cy="64"
                  r="52"
                  class="ring-progress"
                  :style="{ strokeDashoffset: gpaRingOffset }"
                />
              </svg>

              <!-- Center Text -->
              <div class="ring-center">
                <span class="ring-gpa">{{ gpa }}</span>
                <span class="ring-lbl">GPA</span>
              </div>
            </div>

            <!-- CREDITS CAPTION UNDER CIRCLE -->
            <div class="credits-caption">
              <div class="total-cred-pill">
                หน่วยกิตสะสมรวม <strong>{{ totalCredits }}</strong> หน่วยกิต
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>


    <!-- ═══ SUBJECTS ═══ -->

    <section class="resume-section">

      <div class="section-header">
        <h2>SUBJECTS</h2>

        <button
          class="btn-edit"
          @click="toggleAddSubject"
        >
          {{ showAddForm ? '✕ ปิด' : '＋ เพิ่มวิชา' }}
        </button>
      </div>

      <!-- ADD SUBJECT FORM -->
      <div
        v-if="showAddForm"
        class="add-form-card"
      >
        <h3>เพิ่มวิชาใหม่</h3>

        <div class="form-grid">
          <div class="form-group">
            <label>รหัสวิชา</label>
            <input
              v-model="addForm.code"
              class="field-input"
              placeholder="เช่น 01418111"
            />
          </div>

          <div class="form-group">
            <label>ชื่อวิชา</label>
            <input
              v-model="addForm.name"
              class="field-input"
              placeholder="เช่น Intro to CS"
            />
          </div>

          <div class="form-group">
            <label>หน่วยกิต</label>
            <input
              v-model="addForm.credit"
              class="field-input"
              type="number"
              min="1"
              max="6"
              placeholder="3"
            />
          </div>

          <div class="form-group">
            <label>เกรด</label>
            <select v-model="addForm.grade" class="field-input">
              <option value="">-- เลือก --</option>
              <option
                v-for="g in gradeOptions"
                :key="g"
                :value="g"
              >
                {{ g }}
              </option>
            </select>
          </div>
        </div>

        <button
          class="btn-save"
          @click="saveNewSubject"
        >
          ➕ เพิ่มวิชา
        </button>
      </div>

      <!-- SUBJECT LIST -->
      <div class="subject-list">

        <div
          v-if="subjects.length === 0"
          class="empty-state"
        >
          — ยังไม่มีรายวิชา —
        </div>

        <div
          v-for="sub in subjects"
          :key="sub.id"
          class="subject-row"
        >

          <!-- VIEW MODE -->
          <template v-if="editSubjectId !== sub.id">

            <span class="sub-code">{{ sub.code }}</span>
            <span class="sub-name">{{ sub.name }}</span>
            <span class="sub-credit">{{ sub.credit }} หน่วยกิต</span>
            <span class="sub-grade">{{ sub.grade }}</span>

            <div class="row-actions">
              <button
                class="btn-icon"
                @click="startEditSubject(sub)"
              >
                ✎
              </button>

              <button
                class="btn-icon danger"
                @click="confirmDeleteSubject(sub.id)"
              >
                🗑
              </button>
            </div>

          </template>

          <!-- EDIT MODE -->
          <template v-else>

            <input
              v-model="editSubForm.code"
              class="field-input-sm"
            />

            <input
              v-model="editSubForm.name"
              class="field-input-sm"
            />

            <input
              v-model="editSubForm.credit"
              class="field-input-sm"
              type="number"
            />

            <select
              v-model="editSubForm.grade"
              class="field-input-sm"
            >
              <option
                v-for="g in gradeOptions"
                :key="g"
                :value="g"
              >
                {{ g }}
              </option>
            </select>

            <div class="row-actions">
              <button
                class="btn-icon save"
                @click="saveEditSubject"
              >
                💾
              </button>

              <button
                class="btn-icon"
                @click="cancelEditSubject"
              >
                ✕
              </button>
            </div>

          </template>

        </div>

      </div>

    </section>

    <!-- TOAST NOTIFICATION -->
    <transition name="toast">
      <div v-if="toastMsg" :class="['toast-box', { error: toastError }]">
        {{ toastMsg }}
      </div>
    </transition>

  </main>

</template>

<style scoped>
.resume {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 50px 25px 80px;
}


/* ── HEADER ─────────────────────── */

.resume-header {
  padding-bottom: 40px;
  border-bottom: 1px solid rgba(201, 168, 76, 0.3);
}

.profile {
  display: flex;
  align-items: center;
  gap: 25px;
}

.profile-img {
  width: 130px;
  height: 130px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid var(--gold);
  flex-shrink: 0;
}

.profile-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.profile h1 {
  margin: 0;
  color: white;
  font-family: var(--serif);
  font-size: clamp(2rem, 5vw, 3.5rem);
}

.major-text {
  color: var(--gold);
  font-family: var(--mono);
  margin-top: 5px;
}


/* ── SECTION ────────────────────── */

.resume-section {
  padding: 35px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-header h2 {
  margin: 0;
  color: var(--gold);
  font-family: var(--mono);
  font-size: 14px;
  letter-spacing: 3px;
}


/* ── INFO GRID ──────────────────── */

.info-grid {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 12px;
  color: var(--text-dim);
  font-size: 14px;
}

.info-grid strong {
  color: var(--text);
  word-break: break-word;
}

/* ── SPLIT SECTION (LEFT: INFO, RIGHT: GPA GRAPH) ── */

.split-section-wrap {
  padding: 30px 0;
}

.split-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 24px;
  align-items: stretch;
}

.split-col {
  background: var(--bg-light);
  border: 1px solid rgba(201, 168, 76, 0.25);
  border-radius: 14px;
  padding: 24px;
  display: flex;
  flex-direction: column;
}

.split-col h2 {
  margin: 0;
  color: var(--gold);
  font-family: var(--mono);
  font-size: 14px;
  letter-spacing: 2px;
}

.gpa-chart-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  gap: 18px;
  margin-top: 8px;
}

/* CIRCULAR RING */
.ring-wrap {
  position: relative;
  width: 136px;
  height: 136px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.gpa-svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.ring-track {
  fill: none;
  stroke: rgba(255, 255, 255, 0.08);
  stroke-width: 9;
}

.ring-progress {
  fill: none;
  stroke: var(--gold);
  stroke-width: 9;
  stroke-linecap: round;
  stroke-dasharray: 326.73;
  transition: stroke-dashoffset 0.8s ease;
  filter: drop-shadow(0 0 8px rgba(201, 168, 76, 0.45));
}

.ring-center {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.ring-gpa {
  font-family: var(--serif);
  font-size: 30px;
  font-weight: bold;
  color: #ffffff;
  line-height: 1;
}

.ring-lbl {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 2px;
  color: var(--gold);
  margin-top: 4px;
}

/* CREDITS CAPTION */
.credits-caption {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.total-cred-pill {
  background: rgba(201, 168, 76, 0.12);
  border: 1px solid rgba(201, 168, 76, 0.35);
  color: var(--text);
  padding: 6px 18px;
  border-radius: 999px;
  font-family: var(--mono);
  font-size: 13px;
  text-align: center;
}

.total-cred-pill strong {
  color: var(--gold);
  font-size: 15px;
}

.breakdown-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
  width: 100%;
}

.grade-chip {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 6px 12px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--mono);
  font-size: 12px;
  transition: var(--transition);
}

.grade-chip:hover {
  border-color: var(--gold);
  background: rgba(201, 168, 76, 0.08);
}

.chip-grade {
  font-weight: bold;
  color: var(--gold);
  background: rgba(201, 168, 76, 0.15);
  padding: 2px 7px;
  border-radius: 4px;
  font-size: 11px;
}

.chip-detail {
  color: var(--text-dim);
}


/* ── BUTTONS ────────────────────── */

.btn-edit {
  border: 1px solid var(--gold);
  background: transparent;
  color: var(--gold);
  padding: 6px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-family: var(--mono);
  font-size: 12px;
  transition: var(--transition);
}

.btn-edit:hover {
  background: var(--gold);
  color: #111118;
}

.btn-save {
  margin-top: 15px;
  border: none;
  background: var(--gold);
  color: #111118;
  padding: 10px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-family: var(--mono);
  font-size: 13px;
  font-weight: bold;
  transition: var(--transition);
}

.btn-save:hover {
  background: #d4b85c;
  transform: translateY(-1px);
}

.btn-icon {
  border: none;
  background: transparent;
  color: var(--text-dim);
  cursor: pointer;
  font-size: 16px;
  padding: 4px 8px;
  border-radius: 6px;
  transition: var(--transition);
}

.btn-icon:hover {
  background: rgba(255, 255, 255, 0.08);
  color: var(--gold);
}

.btn-icon.danger:hover {
  color: #e05252;
  background: rgba(224, 82, 82, 0.1);
}

.btn-icon.save:hover {
  color: var(--gold);
}


/* ── EDIT FORM ──────────────────── */

.edit-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.form-group label {
  font-family: var(--mono);
  font-size: 11px;
  color: var(--text-dim);
  letter-spacing: 1px;
}

.field-input {
  background: var(--bg-light);
  border: 1px solid rgba(201, 168, 76, 0.3);
  color: var(--text);
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: var(--transition);
}

.field-input:focus {
  border-color: var(--gold);
  box-shadow: 0 0 0 2px rgba(201, 168, 76, 0.15);
}

.field-input-sm {
  background: var(--bg-light);
  border: 1px solid rgba(201, 168, 76, 0.3);
  color: var(--text);
  padding: 6px 10px;
  border-radius: 6px;
  font-size: 13px;
  outline: none;
  min-width: 0;
  transition: var(--transition);
}

.field-input-sm:focus {
  border-color: var(--gold);
}


/* ── ADD FORM ───────────────────── */

.add-form-card {
  background: var(--bg-light);
  border: 1px solid rgba(201, 168, 76, 0.2);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
}

.add-form-card h3 {
  margin-top: 0;
  color: var(--gold);
  font-family: var(--mono);
  font-size: 13px;
  letter-spacing: 1px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}


/* ── SUBJECT LIST ───────────────── */

.subject-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.subject-row {
  display: grid;
  grid-template-columns: 100px 1fr 100px 60px auto;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: var(--bg-light);
  border-radius: 10px;
  transition: var(--transition);
}

.subject-row:hover {
  background: rgba(201, 168, 76, 0.06);
}

.sub-code {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--gold);
}

.sub-name {
  color: var(--text);
  font-size: 14px;
}

.sub-credit {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--text-dim);
  text-align: center;
}

.sub-grade {
  font-family: var(--mono);
  font-weight: bold;
  color: var(--gold);
  text-align: center;
  font-size: 14px;
}

.row-actions {
  display: flex;
  gap: 4px;
  justify-content: flex-end;
}

.empty-state {
  text-align: center;
  padding: 30px;
  color: var(--text-dim);
  font-family: var(--mono);
  font-size: 13px;
}


@media (max-width: 800px) {
  .split-grid {
    grid-template-columns: 1fr;
  }
}

/* ── MOBILE ─────────────────────── */

@media (max-width: 600px) {

  .profile {
    flex-direction: column;
    align-items: flex-start;
  }

  .profile-img {
    width: 100px;
    height: 100px;
  }

  .info-grid {
    grid-template-columns: 1fr;
    gap: 5px;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .subject-row {
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  .sub-name {
    grid-column: 1 / -1;
  }

  .row-actions {
    grid-column: 1 / -1;
  }

}

/* ── GPA SUMMARY BADGES ─────────── */

.header-with-badge {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.gpa-summary {
  display: flex;
  gap: 10px;
  align-items: center;
}

.badge-gpa {
  background: rgba(201, 168, 76, 0.15);
  border: 1px solid var(--gold);
  color: var(--gold);
  padding: 4px 12px;
  border-radius: 999px;
  font-family: var(--mono);
  font-size: 12px;
}

.badge-gpa strong {
  font-size: 14px;
  color: #fff;
  margin-left: 2px;
}

.badge-credits {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: var(--text-dim);
  padding: 4px 12px;
  border-radius: 999px;
  font-family: var(--mono);
  font-size: 12px;
}

.badge-credits strong {
  color: #fff;
  margin-left: 2px;
}

/* ── TOAST NOTIFICATION ─────────── */

.toast-box {
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: #181820;
  border: 1px solid var(--gold);
  color: var(--gold);
  padding: 12px 22px;
  border-radius: 10px;
  font-family: var(--mono);
  font-size: 13px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.6);
  z-index: 99999;
}

.toast-box.error {
  border-color: #e05252;
  color: #e05252;
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>
