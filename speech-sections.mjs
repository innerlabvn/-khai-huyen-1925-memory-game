// Tiêu đề được đối chiếu với trang mở đầu từng phần trong PDF "khaihuyen.pdf"
// (계시록 실상 10분 스피치 대사). Đây là nhan đề của tài liệu diễn giải,
// không phải nguyên văn Kinh Thánh 1925.
export const speechSections=[
 {chapter:1,from:1,to:8,page:2,ko:'계시록 전장의 요약과 결론',vi:'Tóm tắt và kết luận toàn bộ sách Khải Huyền'},
 {chapter:1,from:9,to:20,page:6,ko:'계시록 사건의 시작과 일곱 별과 일곱 금 촛대의 비밀',vi:'Sự khởi đầu của sự kiện Khải Huyền và mầu nhiệm bảy sao, bảy chân đèn vàng'},
 {chapter:2,page:11,ko:'일곱 교회 사자에게 보낸 편지',vi:'Thư gửi các thiên sứ của bảy Hội thánh'},
 {chapter:3,page:17,ko:'일곱 교회 사자에게 보낸 편지',vi:'Thư gửi các thiên sứ của bảy Hội thánh'},
 {chapter:4,page:21,ko:'영계 하나님의 보좌와 계열',vi:'Ngôi Đức Chúa Trời và hệ thống trong cõi linh'},
 {chapter:5,page:26,ko:'일곱 인으로 봉한 책',vi:'Quyển sách đóng bảy ấn'},
 {chapter:6,page:30,ko:'배도한 선천 해·달·별에 대한 심판',vi:'Sự phán xét mặt trời, mặt trăng và các ngôi sao của trời cũ bội đạo'},
 {chapter:7,page:34,ko:'새 창조 된 영적 새 이스라엘 열두 지파',vi:'Mười hai chi phái I-sơ-ra-ên mới thuộc linh được tạo dựng'},
 {chapter:8,page:39,ko:'마지막 인과 일곱 나팔',vi:'Ấn cuối cùng và bảy loa'},
 {chapter:9,page:44,ko:'무저갱의 황충과 범죄한 천사',vi:'Châu chấu từ vực sâu không đáy và thiên sứ phạm tội'},
 {chapter:10,page:49,ko:'하늘에서 온 계시 책과 약속의 목자',vi:'Sách mặc thị từ trời và người chăn được hứa'},
 {chapter:11,page:54,ko:'두 증인과 일곱째 나팔',vi:'Hai người làm chứng và loa thứ bảy'},
 {chapter:12,page:59,ko:'용과 하나님과의 전쟁',vi:'Cuộc chiến giữa rồng và Đức Chúa Trời'},
 {chapter:13,page:63,ko:'짐승에게 표 받고 배도한 선민',vi:'Dân được chọn bội đạo nhận dấu của con thú'},
 {chapter:14,page:69,ko:'처음 익은 열매 시온산 십사만 사천',vi:'Trái chín đầu mùa, 144.000 người trên núi Si-ôn'},
 {chapter:15,page:73,ko:'만국이 와서 경배할 증거장막 성전',vi:'Đền thờ Đền tạm Chứng cớ, nơi muôn nước đến thờ lạy'},
 {chapter:16,page:78,ko:'진노의 일곱 대접',vi:'Bảy bát thạnh nộ'},
 {chapter:17,page:83,ko:'마귀의 양식 음행의 포도주',vi:'Rượu tà dâm, thức ăn của ma quỷ'},
 {chapter:18,page:88,ko:'만국을 무너뜨린 사단과의 결혼',vi:'Cuộc hôn nhân với Sa-tan khiến muôn nước sụp đổ'},
 {chapter:19,page:93,ko:'영육 어린양의 혼인 잔치',vi:'Tiệc cưới Chiên Con giữa linh và xác'},
 {chapter:20,page:97,ko:'순교의 영과 산 자의 첫째 부활',vi:'Sự sống lại thứ nhất của linh người tuận đạo và người sống'},
 {chapter:21,page:102,ko:'약속한 새 하늘 새 땅 신천지',vi:'Trời mới, đất mới đã hứa — Tân Thiên Địa'},
 {chapter:22,page:107,ko:'생명나무가 있는 거룩한 성',vi:'Thành thánh có cây sự sống'}
];
export const speechFor=(chapter,verse)=>speechSections.find(x=>x.chapter===chapter&&(x.from===undefined||verse>=x.from&&verse<=x.to));
