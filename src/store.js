// =============================================================
// store.js — tempat menyimpan data aplikasi dan fungsi bantu tanggal
// Semua data disimpan di localStorage browser, jadi tidak hilang
// saat halaman di-refresh (tapi hanya ada di browser/HP itu saja).
// =============================================================
import { useEffect, useState } from 'react'

// ---------- Hook: state yang otomatis tersimpan ke localStorage ----------
export function useStoredState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      if (saved !== null) return JSON.parse(saved)
    } catch {
      /* data rusak: pakai nilai awal */
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}

// ---------- Fungsi bantu tanggal ----------
const pad = (n) => String(n).padStart(2, '0')

/** Date -> "2026-12-13" (pakai jam lokal, bukan UTC) */
export function toKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

/** "2026-12-13" -> Date */
export function fromKey(key) {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const todayKey = () => toKey(new Date())

export const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

/** "2026-10-06" -> "06/10/26" (format di tabel Home) */
export function formatDeadline(key) {
  const [y, m, d] = key.split('-')
  return `${d}/${m}/${y.slice(2)}`
}

/** "2026-12-13" -> "Sun, 13/12" (format judul di layar To-do) */
export function formatTodoHeader(key) {
  const date = fromKey(key)
  return `${DAY_SHORT[date.getDay()]}, ${pad(date.getDate())}/${pad(date.getMonth() + 1)}`
}

/** 7 hari (Minggu–Sabtu) di minggu yang memuat tanggal `key` */
export function weekOf(key) {
  const start = fromKey(key)
  start.setDate(start.getDate() - start.getDay()) // mundur ke hari Minggu
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    return toKey(d)
  })
}

/** Senin–Jumat minggu ini (untuk "Weekly Progress") */
export function schoolDaysThisWeek() {
  return weekOf(todayKey()).slice(1, 6)
}

export const uid = () => Math.random().toString(36).slice(2, 10)

// ---------- Warna & daftar pelajaran (diambil dari Figma) ----------
// Layar To-do memakai 3 pelajaran ini, persis seperti di desain
export const TODO_SUBJECTS = [
  { name: 'English', color: '#FFEE8B' },
  { name: 'Chemistry', color: '#8BFF8B' },
  { name: 'Biology', color: '#8BD2FF' },
]

// Layar Progress memakai 4 pelajaran ini, persis seperti di desain
export const PROGRESS_SUBJECTS = [
  { name: 'Math', dot: '#C4DCFF', bar: '#A9C5EA' },
  { name: 'English', dot: '#F8ED9D', bar: '#EFE198' },
  { name: 'Chemistry', dot: '#CFECB2', bar: '#C1E0A7' },
  { name: 'Biology', dot: '#F4C6C9', bar: '#E4ACAB' },
]

// Pilihan pelajaran saat menambah tugas di Home
export const ASSIGNMENT_SUBJECTS = ['Math', 'English', 'Chemistry', 'Biology', 'IT', 'Other']

// Status tugas di Home, urutan = urutan saat label diketuk
export const STATUSES = {
  notyet: { label: 'NOT YET', color: '#E61919' },
  progress: { label: 'ON PROGRESS', color: '#E6DF19' },
  done: { label: 'DONE', color: '#50E619' },
}
export const STATUS_ORDER = ['notyet', 'progress', 'done']

// ---------- Data awal (sama dengan isi desain) ----------
export function seedAssignments() {
  const today = todayKey()
  return [
    { id: uid(), name: 'Math Homework', subject: 'Math', deadline: '2026-10-06', status: 'done', completedAt: today },
    { id: uid(), name: 'Biology Homework', subject: 'Biology', deadline: '2026-10-10', status: 'notyet', completedAt: null },
    { id: uid(), name: 'Chems Homework', subject: 'Chemistry', deadline: '2026-10-15', status: 'done', completedAt: today },
    { id: uid(), name: 'IT Project', subject: 'IT', deadline: '2026-10-13', status: 'progress', completedAt: null },
  ]
}

export function seedTodos() {
  return [
    { id: uid(), subject: 'Biology', title: 'Biological Molecules', date: todayKey(), done: false, completedAt: null },
  ]
}

// Pilihan di menu "Preset timers"
export const PRESET_MINUTES = [25, 30, 45, 60]
