// Test trường hợp biên viết tay từ spec docs/specs/search-and-filter.md (tiêu chí 1 đến 19 và mục "Cách tìm và lọc đã chốt").
const test = require('node:test');
const assert = require('node:assert/strict');
const tasks = require('../data/tasks.json');
const { foldText } = require('../src/utils/text');
const { parseTaskFilter, filterTasks } = require('../src/utils/task-filter');

const parse = query => parseTaskFilter(new URLSearchParams(query));
const idsFor = query => filterTasks(tasks, parse(query).filter).map(t => t.id);

test('edge parseTaskFilter: due_to là ngày không có thật hoặc sai định dạng trả lỗi (tiêu chí 15)', () => {
  assert.equal(typeof parse('due_to=2026-02-30').error, 'string');
  assert.equal(typeof parse('due_to=2026-13-01').error, 'string');
  assert.equal(typeof parse('due_from=2026-2-5').error, 'string');
});

test('edge parseTaskFilter: tham số lọc due_from, due_to, done rỗng trả lỗi (tiêu chí 17)', () => {
  assert.equal(typeof parse('due_from=').error, 'string');
  assert.equal(typeof parse('due_to=').error, 'string');
  assert.equal(typeof parse('done=').error, 'string');
});

test('edge parseTaskFilter: assignee_id bằng 0, số âm hoặc số thập phân trả lỗi (tiêu chí 14)', () => {
  assert.equal(typeof parse('assignee_id=0').error, 'string');
  assert.equal(typeof parse('assignee_id=-1').error, 'string');
  assert.equal(typeof parse('assignee_id=1.5').error, 'string');
});

test('edge parseTaskFilter: khoảng hạn một ngày due_from bằng due_to là hợp lệ (tiêu chí 11, 16)', () => {
  assert.deepStrictEqual(parse('due_from=2026-12-13&due_to=2026-12-13'), {
    filter: { q: '', done: null, assigneeId: null, dueFrom: '2026-12-13', dueTo: '2026-12-13' },
  });
});

test('edge filterTasks: khoảng hạn một ngày chỉ giữ việc đúng ngày đó (tiêu chí 11, 16)', () => {
  assert.deepStrictEqual(idsFor('due_from=2026-12-13&due_to=2026-12-13'), [5]);
});

test('edge filterTasks: chỉ có due_from vẫn bỏ việc chưa có hạn (tiêu chí 11, 12)', () => {
  assert.deepStrictEqual(idsFor('due_from=2026-12-10'), [2, 3, 5, 6]);
  assert.deepStrictEqual(idsFor('due_from=2027-01-01'), []);
});

test('edge filterTasks: assignee_id không có trong nhóm trả mảng rỗng (tiêu chí 13)', () => {
  assert.deepStrictEqual(idsFor('assignee_id=9'), []);
});

test('edge filterTasks: lọc chỉ theo assignee_id hoặc done=true (tiêu chí 8, 9)', () => {
  assert.deepStrictEqual(idsFor('assignee_id=3'), [1, 5]);
  assert.deepStrictEqual(idsFor('done=true'), [1]);
});

test('edge filterTasks: ô tìm chỉ có dấu cách coi như rỗng, trả đủ sáu việc (tiêu chí 5, 6)', () => {
  assert.deepStrictEqual(idsFor('q=   '), [1, 2, 3, 4, 5, 6]);
  assert.deepStrictEqual(idsFor('q=   &assignee_id=3'), [1, 5]);
});

test('edge filterTasks: ô tìm có hoa thường và khoảng trắng thừa đầu, cuối, giữa (tiêu chí 2, 5)', () => {
  assert.deepStrictEqual(idsFor('q=ĐĂNG Nhập'), [1, 5]);
  assert.deepStrictEqual(idsFor('q=  đăng   nhập '), [1, 5]);
});

test('edge filterTasks: chữ đ trong ô tìm khớp với Đ và d trong tên việc (tiêu chí 4)', () => {
  assert.deepStrictEqual(idsFor('q=đặt phòng'), [4]);
  const sample = [{ id: 10, title: 'Duyet don', assignee_id: 1, due_date: null, done: false }];
  assert.deepStrictEqual(filterTasks(sample, parse('q=đon').filter).map(t => t.id), [10]);
});

test('edge foldText: chữ đ thường, chữ Đ hoa, null và số (tiêu chí 4, 6)', () => {
  assert.equal(foldText('Đường đi'), 'duong di');
  assert.equal(foldText(null), '');
  assert.equal(foldText(123), '');
});

test('edge filterTasks: danh sách rỗng và tham số q rỗng kèm bộ lọc khác (tiêu chí 6, 7)', () => {
  assert.deepStrictEqual(filterTasks([], parse('q=demo').filter), []);
  assert.deepStrictEqual(idsFor('q=&done=false'), [2, 3, 4, 5, 6]);
});
