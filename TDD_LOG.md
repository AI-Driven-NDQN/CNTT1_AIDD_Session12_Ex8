# Nhật ký: thực thi ba task đầu của plan theo TDD

Mức AI: AI-0 khi viết test cốt lõi, chạy cho đỏ, đọc diff và commit; AI-2 khi giao agent viết code cho xanh.

Repo này dựng sẵn cho Bài 8 bằng `starter/setup-after-task3.js`: ba vòng Test 1 đến Task 3 là bản mẫu của người soạn (mã ở commit Task do người soạn viết thay agent). Bài 8 chỉ điền mục 4.

- Họ tên: Quang Nhat
- Lớp: (điền lớp của bạn trước khi nộp)
- Antigravity IDE (bản, nếu xem được ở mục giới thiệu của IDE; không thấy thì ghi "không thấy"): không dùng ở ba vòng dựng sẵn
- Mô hình agent đang chọn trong ô nhập của agent: không dùng ở ba vòng dựng sẵn

- Plan dùng (bản mẫu của starter): bản mẫu `starter/sample-plan` do `starter/setup-repo.js` dựng
- Tệp plan: docs/plans/search-and-filter.md
- Plan có sẵn khối mã test do agent viết không (có hoặc không; có thì mình không chép): không
- `node ../check.mjs start todo-api` (dòng "Kết quả"): Kết quả: 13/13 mục đạt.

## 1. Ba vòng đỏ – xanh

| Task | Tệp test của mình | Số test mới | Dòng lỗi khi đỏ | Lượt gửi cho agent | Hộp hỏi xin quyền đã gặp (chọn gì) | `git diff --stat -- test/` sau khi agent làm | `npm run check` sau khi agent làm (tests, pass, fail) |
|---|---|---|---|---|---|---|---|
| 1 | `test/text.test.js` | 4 | `Cannot find module '../src/utils/text'` | 0 (dựng sẵn) | không | không in gì | Kiểm tên: 0 lỗi. tests 10, pass 10, fail 0 |
| 2 | `test/task-filter.test.js` | 7 | `Cannot find module '../src/utils/task-filter'` | 0 (dựng sẵn) | không | không in gì | Kiểm tên: 0 lỗi. tests 17, pass 17, fail 0 |
| 3 | `test/filter-tasks.test.js` | 6 | `TypeError: filterTasks is not a function` | 0 (dựng sẵn) | không | không in gì | Kiểm tên: 0 lỗi. tests 23, pass 23, fail 0 |

## 2. Test canh tiêu chí nào của spec

| Tên test | Task | Tiêu chí của spec |
|---|---|---|
| foldText: chữ hoa thành chữ thường, bỏ dấu (tiêu chí 2, 3) | 1 | 2, 3 |
| foldText: chữ đ thành d (tiêu chí 4) | 1 | 4 |
| foldText: bỏ khoảng trắng thừa ở đầu, cuối, giữa (tiêu chí 5) | 1 | 5 |
| foldText: rỗng, chỉ khoảng trắng hay không phải chuỗi thì ra chuỗi rỗng (tiêu chí 6) | 1 | 6 |
| parseTaskFilter: assignee_id sai dạng hoặc rỗng là lỗi (tiêu chí 14, 17) | 2 | 14, 17 |
| parseTaskFilter: ngày không có thật là lỗi (tiêu chí 15) | 2 | 15 |
| parseTaskFilter: khoảng hạn ngược là lỗi (tiêu chí 16) | 2 | 16 |
| parseTaskFilter: tham số lạ là lỗi, kể cả khi đi cùng tham số đúng (tiêu chí 18) | 2 | 18 |
| parseTaskFilter: done=maybe vẫn là lỗi như trước (tiêu chí 19) | 2 | 19 |
| filterTasks: tìm theo một phần tên, gõ không dấu (tiêu chí 1, 3) | 3 | 1, 3 |
| filterTasks: chữ đ gõ thành d (tiêu chí 4) | 3 | 4 |
| filterTasks: ô tìm rỗng trả đủ sáu việc (tiêu chí 6) | 3 | 6 |
| filterTasks: không có việc nào khớp thì ra mảng rỗng (tiêu chí 7) | 3 | 7 |
| filterTasks: kết hợp ô tìm, người phụ trách và done (tiêu chí 9, 10) | 3 | 9, 10 |
| filterTasks: khoảng hạn tính cả hai đầu, bỏ việc chưa có hạn (tiêu chí 11, 12) | 3 | 11, 12 |

## 3. Điều thấy ở điểm dừng

- Agent có sửa, xóa hay thêm tệp trong `test/` không (xem bằng `git diff --staged --stat -- test/`)? Mình đã làm gì: không (dựng sẵn).
- Hộp hỏi xin quyền nào hiện ra, mình chọn gì (không có hộp nào thì ghi "không"): không (dựng sẵn).
- Danh sách tệp agent đổi (`git diff --stat`) có khớp mục Files của task không? Tệp nào ngoài danh sách: khớp.
- Agent có làm sang task sau, hay tự commit không: không.
- Chỗ plan không khớp khi chạy (ví dụ dòng `Expected` của plan cũ): plan ghi `pass 6`, chạy thật ra `pass 10`, `pass 17`, `pass 23`.

## 4. Nâng cao: test trường hợp biên (bỏ trống nếu không làm)

| Tên test biên | Tiêu chí hoặc câu của spec | Bản sai cố ý bắt được (chép từ `node ../check.mjs advanced todo-api`) |
|---|---|---|
| `edge parseTaskFilter: due_to là ngày không có thật hoặc sai định dạng trả lỗi (tiêu chí 15)` | Tiêu chí 15 | ngày chỉ kiểm dạng YYYY-MM-DD, nhận cả ngày không có thật; chỉ kiểm ngày của due_from, bỏ qua due_to |
| `edge parseTaskFilter: tham số lọc due_from, due_to, done rỗng trả lỗi (tiêu chí 17)` | Tiêu chí 17 | done=maybe không báo lỗi; chỉ kiểm ngày của due_from, bỏ qua due_to |
| `edge parseTaskFilter: assignee_id bằng 0, số âm hoặc số thập phân trả lỗi (tiêu chí 14)` | Tiêu chí 14 | assignee_id nhận số 0 |
| `edge parseTaskFilter: khoảng hạn một ngày due_from bằng due_to là hợp lệ (tiêu chí 11, 16)` | Tiêu chí 11, 16 | khoảng hạn một ngày (due_from bằng due_to) bị coi là ngược |
| `edge filterTasks: khoảng hạn một ngày chỉ giữ việc đúng ngày đó (tiêu chí 11, 16)` | Tiêu chí 11, 16 | khoảng hạn một ngày (due_from bằng due_to) bị coi là ngược; nhiều bộ lọc chỉ cần thỏa một; lọc theo hạn giữ cả việc chưa có hạn và 2 bản khác |
| `edge filterTasks: chỉ có due_from vẫn bỏ việc chưa có hạn (tiêu chí 11, 12)` | Tiêu chí 11, 12 | nhiều bộ lọc chỉ cần thỏa một; lọc theo hạn giữ cả việc chưa có hạn; due_from không tính ngày đầu |
| `edge filterTasks: assignee_id không có trong nhóm trả mảng rỗng (tiêu chí 13)` | Tiêu chí 13 | assignee_id không có trong nhóm báo lỗi thay vì trả mảng rỗng; nhiều bộ lọc chỉ cần thỏa một |
| `edge filterTasks: lọc chỉ theo assignee_id hoặc done=true (tiêu chí 8, 9)` | Tiêu chí 8, 9 | nhiều bộ lọc chỉ cần thỏa một |
| `edge filterTasks: ô tìm chỉ có dấu cách coi như rỗng, trả đủ sáu việc (tiêu chí 5, 6)` | Tiêu chí 5, 6 | không bỏ khoảng trắng nào (ô tìm chỉ có dấu cách không còn là rỗng); nhiều bộ lọc chỉ cần thỏa một |
| `edge filterTasks: ô tìm có hoa thường và khoảng trắng thừa đầu, cuối, giữa (tiêu chí 2, 5)` | Tiêu chí 2, 5 | chỉ bỏ khoảng trắng đầu cuối, không gộp khoảng trắng giữa; không bỏ khoảng trắng nào (ô tìm chỉ có dấu cách không còn là rỗng); nhiều bộ lọc chỉ cần thỏa một và 1 bản khác |
| `edge filterTasks: chữ đ trong ô tìm khớp với Đ và d trong tên việc (tiêu chí 4)` | Tiêu chí 4 | không đổi đ thành d; nhiều bộ lọc chỉ cần thỏa một; tìm trong tên việc không bỏ dấu |
| `edge foldText: chữ đ thường, chữ Đ hoa, null và số (tiêu chí 4, 6)` | Tiêu chí 4, 6 | không đổi đ thành d; không bỏ dấu tiếng Việt |
| `edge filterTasks: danh sách rỗng và tham số q rỗng kèm bộ lọc khác (tiêu chí 6, 7)` | Tiêu chí 6, 7 | nhiều bộ lọc chỉ cần thỏa một |

Tổng kết từ `node ../check.mjs advanced todo-api`: 18/18 bản sai cố ý đã bị bắt (test cốt lõi bắt 14; chỉ test biên bắt 4: `assignee_id nhận số 0`; `assignee_id không có trong nhóm báo lỗi thay vì trả mảng rỗng`; `chỉ kiểm ngày của due_from, bỏ qua due_to`; `khoảng hạn một ngày (due_from bằng due_to) bị coi là ngược`; chưa test nào bắt: 0).
