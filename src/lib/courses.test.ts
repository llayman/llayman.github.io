// Run with: node --test --experimental-strip-types src/lib/courses.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { courseAnchor, groupCourses } from './courses.ts';

const course = (code: string) => ({ code, file: courseAnchor(code), canvas: 'https://uncw.instructure.com/courses/1' });
const all = ['CSC 550', 'SENG 459', 'CSC 231', 'SENG 201', 'SENG 495', 'CSC 450', 'SENG 401', 'SENG 315', 'CSC 242', 'SENG 458', 'SENG 351'].map(course);
const codes = (list: { code: string }[]) => list.map((c) => c.code);

test('current term first, then previous, SENG before CSC in numeric order', () => {
  const { current, previous } = groupCourses(all, ['SENG 459', 'SENG 401', 'SENG 458']);
  assert.deepEqual(codes(current), ['SENG 401', 'SENG 458', 'SENG 459']);
  assert.deepEqual(codes(previous), ['SENG 201', 'SENG 315', 'SENG 351', 'SENG 495', 'CSC 231', 'CSC 242', 'CSC 450', 'CSC 550']);
});

test('no current courses puts every course under previous', () => {
  const { current, previous } = groupCourses(all, []);
  assert.equal(current.length, 0);
  assert.equal(previous.length, 11);
});

test('a term code with no course file fails, naming the file and field', () => {
  assert.throws(() => groupCourses(all, ['SENG 410']), /src\/data\/term\.yaml: courses: "SENG 410"/);
});

test('a code used by two course files fails, naming both files', () => {
  assert.throws(
    () => groupCourses([...all, { code: 'CSC 450', file: 'csc-450-copy' }], []),
    /src\/content\/courses\/csc-450\.yaml and src\/content\/courses\/csc-450-copy\.yaml: code: both use "CSC 450"/,
  );
});

test('a current-term course with no Canvas address fails, naming its file', () => {
  const noCanvas = all.map((c) => (c.code === 'SENG 401' ? { code: c.code, file: c.file } : c));
  assert.throws(() => groupCourses(noCanvas, ['SENG 401']), /src\/content\/courses\/seng-401\.yaml: canvas: SENG 401/);
});

test('anchor is the lower-case code', () => {
  assert.equal(courseAnchor('CSC 450'), 'csc-450');
});
