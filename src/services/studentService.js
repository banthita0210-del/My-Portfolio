const API = "http://localhost:3000"

// ── STUDENTS ──────────────────────────

export async function getStudents() {
  const res = await fetch(`${API}/students`)
  return await res.json()
}

export async function getStudentById(id) {
  const res = await fetch(`${API}/students/${id}`)
  return await res.json()
}

export async function updateStudent(id, data) {
  const res = await fetch(`${API}/students/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  return await res.json()
}

// ── SUBJECTS ──────────────────────────

export async function getSubjectsByStudentId(studentId) {
  const res = await fetch(`${API}/subjects`)
  const subjects = await res.json()
  if (!studentId) return subjects
  return subjects.filter((s) => String(s.studentId) === String(studentId))
}

export async function addSubject(data) {
  const res = await fetch(`${API}/subjects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  return await res.json()
}

export async function updateSubject(id, data) {
  const res = await fetch(`${API}/subjects/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  return await res.json()
}

export async function deleteSubject(id) {
  await fetch(`${API}/subjects/${id}`, {
    method: "DELETE",
  })
}
