# Khải Huyền Memory Master — GitHub Pages

404 câu theo nguồn 1925 và 145 hình giữ nguyên từ bản trước; học theo hình, 6 chế độ luyện tập, Spaced Repetition, theo dõi thời gian, tốc độ và lịch sử.

## Kết nối Firebase miễn phí (Spark)
1. Tạo project trong Firebase Console, giữ gói Spark, tạo Web App.
2. Bật Authentication > Sign-in method > Google; thêm `innerlabvn.github.io` vào Authorized domains.
3. Tạo Cloud Firestore database (production mode). Đăng các quy tắc chính xác từ `firestore.rules` trong Firestore > Rules, không dùng test mode.
4. Thay `null` trong `firebase-config.js` bằng đối tượng cấu hình **web public** do Firebase cung cấp. Không lưu service account, private key hoặc password trong repo.
5. Sau khi kiểm tra tài khoản, hợp nhất nhánh vào main; Settings > Pages > Deploy from a branch, chọn main /root.
6. Kiểm tra đăng nhập Google trên máy tính và điện thoại, tạo một lượt đọc, tải lại và xem lịch sử. Kiểm tra hai tài khoản khác nhau không chia sẻ dữ liệu.

Dữ liệu riêng nằm ở `learning_progress/{uid}`, Firebase Security Rules chỉ cho phép chính tài khoản đó đọc/ghi. Chế độ khách hoạt động khi chưa cấu hình. Màn hình hiển thị 500 hoạt động gần nhất; thời gian tính từ thao tác đọc/kiểm tra hoàn tất, không tính cửa sổ ẩn.

## Hai nguồn hiển thị riêng
- `assets/data.json` chứa 404 câu nguyên văn tiếng Việt 1925 và các hình Việt hóa. `title` của mỗi hình là **nhãn hình ghi nhớ**, không phải nhan đề của bài speech.
- `speech-sections.mjs` chép 23 nhan đề (chương 1 chia hai phần) từ các trang mở đầu phần trong file PDF tiếng Hàn `khaihuyen.pdf` do người học cung cấp; mỗi mục có số trang, tiêu đề tiếng Hàn và bản dịch Việt. Đây là **tiêu đề diễn giải của bài speech**, không thay đổi nguyên văn 1925.
- Khi thêm hoặc sửa một câu, đối chiếu với tài liệu Word 1925 do người học cung cấp. Khi sửa tiêu đề bài speech, đối chiếu trang PDF tương ứng; không suy ra tiêu đề từ nhãn trên hình.
