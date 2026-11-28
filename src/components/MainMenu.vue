<script setup>
import { useRouter } from "vue-router"

const router = useRouter()

function goHome() {
  router.push("/")
}
</script>

<template>
  <nav class="navbar">

    <div
      class="nav-logo"
      @click="goHome"
    >
      <span>SP</span>

      <div>
        <strong>Student</strong>
        <small>Portfolio</small>
      </div>
    </div>

    <div class="nav-menu">

      <button @click="goHome">
        HOME
      </button>

    </div>

  </nav>
</template>

<style scoped>
.navbar {
  position: fixed;

  top: 0;
  left: 0;
  right: 0;

  height: 70px;

  z-index: 9999;

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 0 2rem;

  background: rgba(17, 17, 24, 0.95);

  backdrop-filter: blur(10px);

  border-bottom: 1px solid rgba(201, 168, 76, 0.35);
}

.nav-logo {
  display: flex;
  align-items: center;

  gap: 10px;

  cursor: pointer;

  color: white;
}

.nav-logo > span {
  width: 38px;
  height: 38px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;

  background: #c9a84c;

  color: #111118;

  font-family: var(--mono);

  font-size: 12px;

  font-weight: bold;
}

.nav-logo div {
  display: flex;
  flex-direction: column;
}

.nav-logo strong {
  font-size: 14px;
}

.nav-logo small {
  font-size: 10px;

  color: #c9a84c;

  letter-spacing: 1px;
}

.nav-menu {
  display: flex;

  gap: 8px;
}

.nav-menu button {
  border: none;

  background: transparent;

  color: #e8e2d0;

  padding: 9px 16px;

  border-radius: 8px;

  cursor: pointer;

  font-family: var(--mono);

  font-size: 12px;

  letter-spacing: 1px;

  transition: all 0.2s;
}

.nav-menu button:hover {
  color: #c9a84c;

  background: rgba(201, 168, 76, 0.1);
}

@media (max-width: 600px) {

  .navbar {
    padding: 0 1rem;
  }

  .nav-menu button {
    padding: 8px 10px;
  }

  .nav-logo small {
    display: none;
  }

}
</style>