/**
 * api.js — Local student data access.
 * Used by Home and StudentProfile pages.
 */

import { students as localStudents } from '../data/students';

export function getLocalStudents() {
  return Promise.resolve(localStudents);
}

export function getLocalStudent(id) {
  const student = localStudents.find(s => s.id === parseInt(id, 10));
  return Promise.resolve(student || null);
}