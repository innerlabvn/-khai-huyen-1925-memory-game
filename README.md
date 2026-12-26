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

## Quy ước nguồn và tiêu đề
- Chỉ dùng nhan đề trong PDF tiếng Hàn `khaihuyen.pdf` (계시록 실상 10분 스피치 대사) làm tiêu đề trên web. `speech-sections.mjs` lưu 23 phần, gồm hai phần của chương 1, với tiêu đề tiếng Hàn, bản dịch Việt và số trang PDF.
- `assets/data.json` lưu 404 câu tiếng Việt 1925 và 145 hình. `scenes[].title` là bản dịch nhan đề speech tương ứng; không dùng đề mục in trong Kinh Thánh 1925 làm tiêu đề.
- Nội dung câu Kinh Thánh 1925 vẫn là nguồn chuẩn cho đáp án. Ảnh minh họa giữ nguyên theo nguồn; chữ nằm sẵn trong ảnh không phải tiêu đề web.

## Trò luyện ghi nhớ
Chín chế độ gồm nhìn hình đọc thuộc, điền từ, gõ nguyên văn, sắp xếp cụm, nhớ địa chỉ, che dần câu, gợi ý chữ đầu, ghép câu với địa chỉ và thử thách toàn chương. Những gợi ý chỉ lấy từ câu nguồn. Trò có gợi ý ghi nhận luyện tập và lịch ôn nhưng không tự tăng mức thuộc nguyên văn; mức thuộc chỉ tăng với bài gõ không gợi ý hoặc tự đọc thuộc được xác nhận. Từng câu có lộ trình quan sát hình, chia cụm và móc từ đầu cụm, ghi liên tưởng cá nhân, che câu tự đọc, kiểm tra nguyên văn.
