<script setup>
import { ref, onMounted } from "vue"
import { useRouter } from "vue-router"
import banImg from "../assets/ban.jpg"
import { getStudents } from "../services/studentService"

const router = useRouter()
const students = ref([])

onMounted(async () => {
  try {
    students.value = await getStudents()
  } catch (error) {
    console.error(error)
  }
})

function openResume(student) {
  const id = student?.id || 1
  router.push(`/resume/${id}`)
}
</script>

<template>
  <main class="home">

    <!-- AMBIENT GLOW ORBS -->
    <div class="ambient-glow glow-1"></div>
    <div class="ambient-glow glow-2"></div>
    <div class="grid-overlay"></div>

    <section class="hero-container">

      <!-- SYSTEM BADGE -->
      <div class="system-pill">
        <span class="pulsing-core"></span>
        <span class="pill-text">RESUME</span>
        <span class="sparkle">✦</span>
      </div>

      <!-- MAIN HEADINGS -->
      <h1 class="main-title">
        Student Profile
        <span class="gradient-text">Performance</span>
      </h1>

      <!-- FEATURED STUDENT CARD -->
      <div class="showcase-card">

        <div class="card-glow"></div>

        <div class="card-content">

          <div class="avatar-container">
            <div class="avatar-halo"></div>
            <img :src="banImg" alt="Banthita" class="avatar-img" />
            <div class="status-indicator">
              <span class="dot"></span>
              ONLINE
            </div>
          </div>

          <div class="student-meta">
            <div class="student-tag">COMPUTER SCIENCE CANDIDATE</div>
            <h2 class="student-name">Banthita Chalerm</h2>
            <p class="student-univ">Kasetsart University • Faculty of Science</p>
          </div>

          <div class="action-wrap">
            <button
              class="launch-btn"
              @click="openResume(students[0] || { id: 1 })"
            >
              <span>EXPLORE RESUME</span>
              <span class="arrow-icon">➔</span>
            </button>
          </div>

        </div>

      </div>

      <!-- HIGHLIGHT METRICS -->
      <div class="highlights-grid">
        <div class="highlight-item">
          <div class="highlight-icon"><i class="bi bi-briefcase-fill"></i></div>
          <div class="highlight-title">Persistent CRUD</div>
          <div class="highlight-desc">อัปเดตและบันทึกข้อมูลแบบเรียลไทม์</div>
        </div>

        <div class="highlight-item">
          <div class="highlight-icon"><i class="bi bi-backpack4-fill"></i></div>
          <div class="highlight-title">grade Analytics</div>
          <div class="highlight-desc">เกรดเฉลี่ย GPA & หน่วยกิต</div>
        </div>

        <div class="highlight-item">
          <div class="highlight-icon"><i class="bi bi-browser-chrome"></i></div>
          <div class="highlight-title">Modern Architecture</div>
          <div class="highlight-desc">Vue 3 Composition API</div>
        </div>
      </div>

    </section>

  </main>
</template>

<style scoped>
.home {
  position: relative;
  min-height: calc(100vh - 70px);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 60px 20px 80px;
  overflow: hidden;
  background: #0d0d14;
}

/* ── AMBIENT BACKGROUND GLOW ── */

.ambient-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  pointer-events: none;
  z-index: 0;
  opacity: 0.35;
}

.glow-1 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, #c9a84c 0%, rgba(201, 168, 76, 0) 70%);
  top: -100px;
  left: 15%;
  animation: floatOrb 10s ease-in-out infinite alternate;
}

.glow-2 {
  width: 450px;
  height: 450px;
  background: radial-gradient(circle, #4c68c9 0%, rgba(76, 104, 201, 0) 70%);
  bottom: -50px;
  right: 15%;
  animation: floatOrb 12s ease-in-out infinite alternate-reverse;
}

@keyframes floatOrb {
  0% { transform: translate(0, 0) scale(1); }
  100% { transform: translate(40px, 30px) scale(1.1); }
}

.grid-overlay {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
  background-size: 50px 50px;
  pointer-events: none;
  z-index: 1;
}

/* ── HERO CONTAINER ── */

.hero-container {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 860px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

/* ── SYSTEM PILL BADGE ── */

.system-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 20px;
  border-radius: 999px;
  background: rgba(201, 168, 76, 0.08);
  border: 1px solid rgba(201, 168, 76, 0.3);
  backdrop-filter: blur(10px);
  margin-bottom: 24px;
  box-shadow: 0 0 20px rgba(201, 168, 76, 0.15);
}

.pulsing-core {
  width: 8px;
  height: 8px;
  background: #c9a84c;
  border-radius: 50%;
  box-shadow: 0 0 10px #c9a84c;
  animation: pulseCore 1.5s infinite;
}

@keyframes pulseCore {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.6); opacity: 0.5; }
}

.pill-text {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 2px;
  color: #e8e2d0;
  font-weight: 600;
}

.sparkle {
  color: var(--gold);
  font-size: 13px;
}

/* ── TYPOGRAPHY ── */

.main-title {
  margin: 0;
  font-family: var(--serif);
  font-size: clamp(2.8rem, 6.5vw, 4.8rem);
  font-weight: 800;
  line-height: 1.1;
  color: #ffffff;
}

.gradient-text {
  display: block;
  background: linear-gradient(135deg, #ffffff 20%, #c9a84c 60%, #ffd978 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 0 30px rgba(201, 168, 76, 0.25));
}

.hero-subtitle {
  margin-top: 16px;
  color: var(--text-dim);
  font-family: var(--mono);
  font-size: 14px;
  letter-spacing: 0.5px;
  max-width: 580px;
}

/* ── SHOWCASE CARD ── */

.showcase-card {
  position: relative;
  width: 100%;
  max-width: 760px;
  margin-top: 40px;
  border-radius: 20px;
  padding: 2px;
  background: linear-gradient(135deg, rgba(201, 168, 76, 0.45), rgba(255, 255, 255, 0.05), rgba(76, 104, 201, 0.3));
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
  transition: transform 0.4s ease, box-shadow 0.4s ease;
}

.showcase-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 25px 70px rgba(201, 168, 76, 0.25);
}

.card-content {
  background: rgba(18, 18, 26, 0.92);
  backdrop-filter: blur(25px);
  border-radius: 18px;
  padding: 32px 36px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  text-align: left;
}

/* ── AVATAR ── */

.avatar-container {
  position: relative;
  flex-shrink: 0;
}

.avatar-halo {
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  background: conic-gradient(from 0deg, #c9a84c, #4c68c9, #c9a84c);
  animation: rotateHalo 6s linear infinite;
  opacity: 0.8;
  filter: blur(3px);
}

@keyframes rotateHalo {
  to { transform: rotate(360deg); }
}

.avatar-img {
  position: relative;
  width: 110px;
  height: 110px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #181820;
  display: block;
}

.status-indicator {
  position: absolute;
  bottom: 0px;
  left: 50%;
  transform: translateX(-50%);
  background: #111118;
  border: 1px solid rgba(76, 201, 120, 0.4);
  color: #4cc978;
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: 1px;
  font-weight: bold;
  padding: 3px 9px;
  border-radius: 999px;
  display: flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
}

.status-indicator .dot {
  width: 5px;
  height: 5px;
  background: #4cc978;
  border-radius: 50%;
  box-shadow: 0 0 6px #4cc978;
}

/* ── STUDENT META ── */

.student-meta {
  flex: 1;
}

.student-tag {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 2.5px;
  color: var(--gold);
  font-weight: 600;
  margin-bottom: 6px;
}

.student-name {
  margin: 0;
  font-family: var(--serif);
  font-size: 26px;
  color: #ffffff;
  font-weight: 700;
}

.student-univ {
  margin: 4px 0 14px;
  color: var(--text-dim);
  font-size: 13px;
  font-family: var(--mono);
}

.tech-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tech-tag {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #e8e2d0;
  font-family: var(--mono);
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 6px;
}

/* ── ACTION BUTTON ── */

.action-wrap {
  flex-shrink: 0;
}

.launch-btn {
  background: linear-gradient(135deg, #c9a84c 0%, #e0be5f 100%);
  border: none;
  color: #0d0d14;
  font-family: var(--mono);
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 1px;
  padding: 16px 28px;
  border-radius: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 8px 24px rgba(201, 168, 76, 0.35);
  transition: all 0.3s ease;
}

.launch-btn:hover {
  transform: translateY(-2px) scale(1.03);
  box-shadow: 0 12px 32px rgba(201, 168, 76, 0.55);
  background: linear-gradient(135deg, #ffd978 0%, #c9a84c 100%);
}

.launch-btn:hover .arrow-icon {
  transform: translateX(4px);
}

.arrow-icon {
  transition: transform 0.2s ease;
  font-size: 16px;
}

/* ── HIGHLIGHTS GRID ── */

.highlights-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  width: 100%;
  max-width: 760px;
  margin-top: 28px;
}

.highlight-item {
  background: rgba(18, 18, 26, 0.6);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 14px;
  padding: 18px 16px;
  text-align: left;
  transition: border-color 0.3s ease;
}

.highlight-item:hover {
  border-color: rgba(201, 168, 76, 0.4);
}

.highlight-icon {
  font-size: 32px;       
  color: #c9a84c; 
  margin-bottom: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.highlight-title {
  color: #ffffff;
  font-family: var(--mono);
  font-size: 13px;
  font-weight: bold;
  margin-bottom: 4px;
}

.highlight-desc {
  color: var(--text-dim);
  font-size: 12px;
  line-height: 1.4;
}

/* ── RESPONSIVE ── */

@media (max-width: 768px) {
  .card-content {
    flex-direction: column;
    text-align: center;
    padding: 28px 20px;
  }

  .tech-pills {
    justify-content: center;
  }

  .action-wrap {
    width: 100%;
  }

  .launch-btn {
    width: 100%;
    justify-content: center;
  }

  .highlights-grid {
    grid-template-columns: 1fr;
  }
}
</style>