# Vấn Đạo: Nghịch Mệnh

Wiki dự án Tu Tiên.

Tài liệu gồm 90 mục tra cứu, 303 bảng và 3.061 dòng dữ liệu, được sắp theo hệ thống để đọc độc lập. Nội dung gồm cẩm nang chơi, quy định có ngày xác nhận, danh mục chi tiết, đặc tả các hệ phát triển và timeline cập nhật.

Các thông số có nhãn “Đặc tả thiết kế” là thông số trong tài liệu dự án. Các danh mục đề xuất được ghi rõ trạng thái; nguồn chưa công bố dữ liệu nào thì mục tương ứng nêu dữ liệu còn thiếu. Mỗi bài có tham chiếu nguồn ở cuối.

## Mục lục

- [1. Tổng quan và nhập môn](#1-tổng-quan-và-nhập-môn)
  - [1.1. Giới thiệu Vấn Đạo: Nghịch Mệnh](#11-giới-thiệu-vấn-đạo-nghịch-mệnh)
  - [1.2. Hướng dẫn tân thủ](#12-hướng-dẫn-tân-thủ)
  - [1.3. Nhập môn và nhịp chơi](#13-nhập-môn-và-nhịp-chơi)
  - [1.4. Tu luyện nền, treo máy và tiến trình ngoại tuyến](#14-tu-luyện-nền-treo-máy-và-tiến-trình-ngoại-tuyến)
  - [1.5. Chọn trang bị, dùng đan và Điểm Cảm Ngộ](#15-chọn-trang-bị-dùng-đan-và-điểm-cảm-ngộ)
- [2. Thế giới, cảnh giới và chính tuyến](#2-thế-giới-cảnh-giới-và-chính-tuyến)
  - [2.1. Lộ trình sáu thế giới](#21-lộ-trình-sáu-thế-giới)
  - [2.2. Đường tu từ Ngưng Khí đến Đạp Thiên](#22-đường-tu-từ-ngưng-khí-đến-đạp-thiên)
  - [2.3. Mười sáu chương chính tuyến](#23-mười-sáu-chương-chính-tuyến)
  - [2.4. Vùng đất, động phủ và tài nguyên](#24-vùng-đất-động-phủ-và-tài-nguyên)
  - [2.5. Đột phá, hỗ trợ đan dược và hao tổn](#25-đột-phá-hỗ-trợ-đan-dược-và-hao-tổn)
- [3. Chiến đấu, công pháp và kinh mạch](#3-chiến-đấu-công-pháp-và-kinh-mạch)
  - [3.1. Năm hướng tu và thiết lập tự chiến](#31-năm-hướng-tu-và-thiết-lập-tự-chiến)
  - [3.2. Mười hai công pháp và 60 kỹ năng](#32-mười-hai-công-pháp-và-60-kỹ-năng)
  - [3.3. Kinh mạch và ba đan điền](#33-kinh-mạch-và-ba-đan-điền)
- [4. Ngộ Đạo, ý cảnh và bản nguyên](#4-ngộ-đạo-ý-cảnh-và-bản-nguyên)
  - [4.1. Mười sáu ý cảnh và các nhánh nghiên cứu](#41-mười-sáu-ý-cảnh-và-các-nhánh-nghiên-cứu)
  - [4.2. Mười hai bản nguyên và 24 tổ hợp](#42-mười-hai-bản-nguyên-và-24-tổ-hợp)
- [5. Ma Tu, Luyện Thể và Cổ Thần](#5-ma-tu-luyện-thể-và-cổ-thần)
  - [5.1. Ma Tu, Luyện Sát Khí, Luyện Thể và Cổ Thần](#51-ma-tu-luyện-sát-khí-luyện-thể-và-cổ-thần)
  - [5.2. Ma tu và chín sao Cổ Thần](#52-ma-tu-và-chín-sao-cổ-thần)
- [6. Trang bị, nguyên liệu và chế tạo](#6-trang-bị-nguyên-liệu-và-chế-tạo)
  - [6.1. 100 trang bị và mười bộ](#61-100-trang-bị-và-mười-bộ)
  - [6.2. Túi đồ, cường hóa và chuyển cường hóa](#62-túi-đồ-cường-hóa-và-chuyển-cường-hóa)
  - [6.3. Linh điền, khai khoáng và 62 nguyên liệu](#63-linh-điền-khai-khoáng-và-62-nguyên-liệu)
  - [6.4. Nghề chế tạo và hàng đợi](#64-nghề-chế-tạo-và-hàng-đợi)
  - [6.5. 100 công thức và nguyên liệu đầu vào](#65-100-công-thức-và-nguyên-liệu-đầu-vào)
- [7. Pháp bảo](#7-pháp-bảo)
  - [7.1. Năm pháp bảo có hồ sơ hình ảnh](#71-năm-pháp-bảo-có-hồ-sơ-hình-ảnh)
  - [7.2. Pháp bảo bản mệnh và tiến trình nuôi dưỡng](#72-pháp-bảo-bản-mệnh-và-tiến-trình-nuôi-dưỡng)
  - [7.3. Danh mục 24 pháp bảo có thiết kế kỹ năng](#73-danh-mục-24-pháp-bảo-có-thiết-kế-kỹ-năng)
  - [7.4. Hình thái của 24 pháp bảo khi trưởng thành](#74-hình-thái-của-24-pháp-bảo-khi-trưởng-thành)
  - [7.5. Danh sách đề xuất cho vòng quay pháp bảo](#75-danh-sách-đề-xuất-cho-vòng-quay-pháp-bảo)
  - [7.6. Danh mục pháp bảo đề xuất bậc 1–3](#76-danh-mục-pháp-bảo-đề-xuất-bậc-13)
  - [7.7. Danh mục pháp bảo đề xuất bậc 4–6](#77-danh-mục-pháp-bảo-đề-xuất-bậc-46)
  - [7.8. Danh mục pháp bảo đề xuất bậc 7–9](#78-danh-mục-pháp-bảo-đề-xuất-bậc-79)
  - [7.9. Danh mục pháp bảo đề xuất bậc 10–12](#79-danh-mục-pháp-bảo-đề-xuất-bậc-1012)
  - [7.10. Nhận diện 30 pháp bảo siêu hiếm](#710-nhận-diện-30-pháp-bảo-siêu-hiếm)
- [8. Linh thú, đạo hữu và đồng hành](#8-linh-thú-đạo-hữu-và-đồng-hành)
  - [8.1. Linh thú, tiến hóa và khu săn](#81-linh-thú-tiến-hóa-và-khu-săn)
  - [8.2. Mười hai đạo hữu và 36 nhiệm vụ riêng](#82-mười-hai-đạo-hữu-và-36-nhiệm-vụ-riêng)
- [9. Bí cảnh, boss bản đồ và boss chung](#9-bí-cảnh-boss-bản-đồ-và-boss-chung)
  - [9.1. Mười hai bí cảnh và 72 phòng](#91-mười-hai-bí-cảnh-và-72-phòng)
  - [9.2. Boss bản đồ và boss chung](#92-boss-bản-đồ-và-boss-chung)
- [10. Tông môn, bang hội, PvP, giao dịch và cộng đồng](#10-tông-môn-bang-hội-pvp-giao-dịch-và-cộng-đồng)
  - [10.1. Tông môn, bang hội, PvP và Chợ](#101-tông-môn-bang-hội-pvp-và-chợ)
  - [10.2. Vấn Đạo Chiến Tuyến](#102-vấn-đạo-chiến-tuyến)
  - [10.3. Chợ, niêm yết và đấu giá](#103-chợ-niêm-yết-và-đấu-giá)
  - [10.4. Phân vùng tương tác theo đại cảnh giới](#104-phân-vùng-tương-tác-theo-đại-cảnh-giới)
  - [10.5. Bạn bè, tông môn, thư và nhiệm vụ](#105-bạn-bè-tông-môn-thư-và-nhiệm-vụ)
  - [10.6. Discord, mã quà và quy định cộng đồng](#106-discord-mã-quà-và-quy-định-cộng-đồng)
- [11. Ngoại trang, vòng quay và sự kiện](#11-ngoại-trang-vòng-quay-và-sự-kiện)
  - [11.1. 36 ngoại trang và năm bộ chỉ số](#111-36-ngoại-trang-và-năm-bộ-chỉ-số)
  - [11.2. Sổ sự kiện và hành trình cốt truyện](#112-sổ-sự-kiện-và-hành-trình-cốt-truyện)
  - [11.3. Thiên Cơ Bảo Luân và 24 món giới hạn](#113-thiên-cơ-bảo-luân-và-24-món-giới-hạn)
  - [11.4. Lịch và thể lệ sự kiện tháng 11/2026](#114-lịch-và-thể-lệ-sự-kiện-tháng-112026)
- [12. Ngũ Hành Linh Căn và Thiên Nghịch Châu](#12-ngũ-hành-linh-căn-và-thiên-nghịch-châu)
  - [12.1. Mở Ngũ Hành Linh Căn và Thiên Nghịch Châu](#121-mở-ngũ-hành-linh-căn-và-thiên-nghịch-châu)
  - [12.2. Năm linh căn và công thức chỉ số](#122-năm-linh-căn-và-công-thức-chỉ-số)
  - [12.3. Bậc châu và chi phí thăng bậc](#123-bậc-châu-và-chi-phí-thăng-bậc)
  - [12.4. Vũ khí truyền thừa kích hoạt linh căn](#124-vũ-khí-truyền-thừa-kích-hoạt-linh-căn)
  - [12.5. Tương sinh và một đường cộng hưởng](#125-tương-sinh-và-một-đường-cộng-hưởng)
  - [12.6. Lôi, Băng, Phong, Âm và Dương](#126-lôi-băng-phong-âm-và-dương)
  - [12.7. Chi phí từng cấp linh căn và tổng đầu tư](#127-chi-phí-từng-cấp-linh-căn-và-tổng-đầu-tư)
  - [12.8. Chín vật liệu và bốn công thức](#128-chín-vật-liệu-và-bốn-công-thức)
  - [12.9. Nguồn vật liệu, tỷ lệ rơi và nhiệm vụ tuần](#129-nguồn-vật-liệu-tỷ-lệ-rơi-và-nhiệm-vụ-tuần)
  - [12.10. Hiệu lực trong chiến đấu và khi treo máy](#1210-hiệu-lực-trong-chiến-đấu-và-khi-treo-máy)
  - [12.11. Hình thái châu, linh căn và vật liệu](#1211-hình-thái-châu-linh-căn-và-vật-liệu)
  - [12.12. Tra cứu và thao tác trên màn Linh Căn](#1212-tra-cứu-và-thao-tác-trên-màn-linh-căn)
- [13. Thế giới Cầu Ma](#13-thế-giới-cầu-ma)
  - [13.1. Cầu Ma và hành trình bản thể – phân thân](#131-cầu-ma-và-hành-trình-bản-thể--phân-thân)
  - [13.2. Khởi đầu Ô Sơn và sáu nhiệm vụ nhập môn](#132-khởi-đầu-ô-sơn-và-sáu-nhiệm-vụ-nhập-môn)
  - [13.3. Cảnh giới, huyết tuyến và đột phá](#133-cảnh-giới-huyết-tuyến-và-đột-phá)
  - [13.4. Man Văn, Tu Mệnh, tu linh và chín bài cảm ngộ](#134-man-văn-tu-mệnh-tu-linh-và-chín-bài-cảm-ngộ)
  - [13.5. Cốt truyện Cầu Ma qua 19 chương](#135-cốt-truyện-cầu-ma-qua-19-chương)
  - [13.6. Bản đồ Cầu Ma và 66 địa điểm](#136-bản-đồ-cầu-ma-và-66-địa-điểm)
  - [13.7. Hai mươi bí cảnh và quy tắc kết toán](#137-hai-mươi-bí-cảnh-và-quy-tắc-kết-toán)
  - [13.8. Các trận, kẻ đối đầu và điều kiện thắng](#138-các-trận-kẻ-đối-đầu-và-điều-kiện-thắng)
  - [13.9. Bộ kỹ năng Man thuật và cấu hình chiến đấu](#139-bộ-kỹ-năng-man-thuật-và-cấu-hình-chiến-đấu)
  - [13.10. Ba mươi tám hồ sơ đồng hành và quan hệ](#1310-ba-mươi-tám-hồ-sơ-đồng-hành-và-quan-hệ)
  - [13.11. Pháp khí, bậc thành thạo và nguồn thu thập](#1311-pháp-khí-bậc-thành-thạo-và-nguồn-thu-thập)
  - [13.12. Năm mươi công pháp nghiên cứu và cách phối hợp](#1312-năm-mươi-công-pháp-nghiên-cứu-và-cách-phối-hợp)
  - [13.13. Chín mươi tư trang bị Cầu Ma](#1313-chín-mươi-tư-trang-bị-cầu-ma)
  - [13.14. Kinh tế, thu thập, dược và nơi trú](#1314-kinh-tế-thu-thập-dược-và-nơi-trú)
  - [13.15. Tu luyện nền, ngoại tuyến và chu kỳ hoạt động](#1315-tu-luyện-nền-ngoại-tuyến-và-chu-kỳ-hoạt-động)
  - [13.16. Phòng thủ Thiên Lam, chiến tông môn và PvP](#1316-phòng-thủ-thiên-lam-chiến-tông-môn-và-pvp)
  - [13.17. Sáu sự kiện và tám skin Cầu Ma](#1317-sáu-sự-kiện-và-tám-skin-cầu-ma)
  - [13.18. Mỹ thuật, giao diện và hiệu ứng Cầu Ma](#1318-mỹ-thuật-giao-diện-và-hiệu-ứng-cầu-ma)
  - [13.19. Âm nhạc, âm nền và tín hiệu chiến đấu](#1319-âm-nhạc-âm-nền-và-tín-hiệu-chiến-đấu)
  - [13.20. Các thông số còn cần cấu hình chạy thực](#1320-các-thông-số-còn-cần-cấu-hình-chạy-thực)
- [14. Đồ giám nhân vật, yêu thú, cảnh và vật phẩm](#14-đồ-giám-nhân-vật-yêu-thú-cảnh-và-vật-phẩm)
  - [14.1. Tu sĩ, NPC và linh thú buổi đầu](#141-tu-sĩ-npc-và-linh-thú-buổi-đầu)
  - [14.2. Quái thường · Âm Triều Ảnh đến Kính Hải Nữ](#142-quái-thường--âm-triều-ảnh-đến-kính-hải-nữ)
  - [14.3. Quái thường · Kính Tăng đến Quang Diễm Linh](#143-quái-thường--kính-tăng-đến-quang-diễm-linh)
  - [14.4. Quái thường · Quỷ Đăng đến Yêu lang](#144-quái-thường--quỷ-đăng-đến-yêu-lang)
  - [14.5. Boss khu vực và boss thế giới](#145-boss-khu-vực-và-boss-thế-giới)
  - [14.6. Hóa thân thí luyện và đại kiếp](#146-hóa-thân-thí-luyện-và-đại-kiếp)
  - [14.7. Đồ giám 25 cảnh chiến đấu](#147-đồ-giám-25-cảnh-chiến-đấu)
  - [14.8. Nguyên liệu, đan dược và trang bị cơ bản](#148-nguyên-liệu-đan-dược-và-trang-bị-cơ-bản)
  - [14.9. Chiêu thức và kỹ năng pháp bảo](#149-chiêu-thức-và-kỹ-năng-pháp-bảo)
  - [14.10. Nội tại, ý cảnh và trạng thái chiến đấu](#1410-nội-tại-ý-cảnh-và-trạng-thái-chiến-đấu)
- [15. Từ điển thuật ngữ](#15-từ-điển-thuật-ngữ)
  - [15.1. Từ điển tu tiên](#151-từ-điển-tu-tiên)
- [16. Timeline cập nhật và thay đổi tính năng](#16-timeline-cập-nhật-và-thay-đổi-tính-năng)
  - [16.1. Timeline cập nhật và thay đổi tính năng](#161-timeline-cập-nhật-và-thay-đổi-tính-năng)
- [17. Nguồn tư liệu và phạm vi đối chiếu](#17-nguồn-tư-liệu-và-phạm-vi-đối-chiếu)

## 1. Tổng quan và nhập môn

### 1.1. Giới thiệu Vấn Đạo: Nghịch Mệnh

Trạng thái nguồn: Cẩm nang.

Vấn Đạo: Nghịch Mệnh là game nhập vai tu tiên online miễn phí, chơi bằng trình duyệt trên PC và điện thoại. Bạn bắt đầu ở thế giới Tiên Nghịch, điều khiển một tu sĩ, chọn công pháp và để nhân vật tự chiến đấu theo cách đã chuẩn bị.

#### Thể loại và vòng chơi

Vấn Đạo: Nghịch Mệnh là game nhập vai tu tiên trên trình duyệt, hướng tới cách chơi tích lũy và tự chiến đấu. Người chơi tạo một tu sĩ, chọn hướng công pháp, sắp kỹ năng và ưu tiên mục tiêu. Kết quả tu luyện, farm, thử thách và chế tạo cung cấp tài nguyên cho lần nâng cấp kế tiếp.

Hành trình bắt đầu tại Tiên Nghịch. Các hệ phát triển gồm cảnh giới, trang bị, công pháp, kinh mạch, ý cảnh, bản nguyên, pháp bảo, linh thú, đạo hữu, động phủ và các hoạt động cộng đồng. Cầu Ma có hệ phân thân và tiến độ Man tu riêng.

#### Nền tảng và cộng đồng

Cẩm nang dự án hướng dẫn chơi bằng trình duyệt trên máy tính hoặc điện thoại. Thông báo ngày 07/11/2026 nêu game chơi miễn phí và dự án không nhận Donate hoặc Boost. Discord được sử dụng cho hướng dẫn, nội quy, sự kiện, cập nhật và mã quà.

#### Phạm vi của wiki

Wiki tổng hợp các tài liệu thiết kế, cẩm nang, hồ sơ nội dung và quyết định của chủ dự án đã truy xuất được đến ngày 27/11/2026. Quy tắc được người dùng chốt và lịch thông báo có ngày riêng. Các bảng thông số lấy từ đặc tả được ghi trạng thái thiết kế; đó là thông số tài liệu, chưa phải xác nhận đã triển khai trên máy chủ.

Những phần chưa có số liệu nguồn được ghi rõ tại chỗ. Bốn thế giới sau Cầu Ma hiện có tên trong lộ trình; chưa có bộ cơ chế đủ để viết các danh mục chi tiết cho từng thế giới. Wiki không tự thêm vật phẩm, tỷ lệ rơi, giá bán hay ngày phát hành.

#### Cách đọc bảng

| Nhãn | Ý nghĩa |
| --- | --- |
| Cẩm nang | Cách thao tác và khái niệm được mô tả trong tài liệu dành cho người chơi. |
| Quy định / thông báo | Nội dung chủ dự án trực tiếp nêu, kèm ngày hoặc khung giờ nếu có. |
| Đặc tả thiết kế | Cơ chế và con số đã được ghi trong hồ sơ thiết kế; cần dữ liệu vận hành để xác nhận tình trạng triển khai. |
| Danh mục đề xuất | Tên và vai trò được chuẩn bị để bổ sung; chưa coi toàn bộ danh mục là vật phẩm có thể kiếm trong game. |
| Hồ sơ hình ảnh | Tên, hình tượng, dấu hiệu nhận diện và trạng thái asset trong sổ hình ảnh; không thay thế thông số gameplay. |

Các giờ sự kiện trong wiki dùng giờ Việt Nam, UTC+7. Ngày ghi đặc tả là ngày tài liệu, không tự được coi là ngày phát hành tính năng.

Nguồn: [SRC-01](#src-01-cẩm-nang-người-chơi), [SRC-02](#src-02-đặc-tả-nền-của-game), [CTX-11A](#ctx-11a-giới-thiệu-tông-môn-bảo-trì-và-cộng-đồng).

[Về mục lục](#mục-lục)

### 1.2. Hướng dẫn tân thủ

Trạng thái nguồn: Cẩm nang.

Bắt đầu ở Tiên Nghịch với một tu sĩ. Khi có ít thời gian, hãy chọn một việc để nhân vật tự làm. Khi quay lại, dùng kết quả của lần treo máy đó để quyết định lần nâng cấp kế tiếp.

#### Lần đầu vào game

| Bạn muốn làm gì? | Mở đâu và xem gì? |
| --- | --- |
| Biết mình đang ở đâu | Vào Tu Luyện xem cảnh giới và thanh tu vi. Mở Nhiệm Vụ để xem mục tiêu đang theo dõi. Đầu hành trình là Ngưng Khí, gồm 15 tầng. |
| Bắt đầu treo máy | Ở Bản Đồ, chọn vùng vừa sức có nguyên liệu cần kiếm. Xem một lượt tự đánh để biết nhân vật có hạ quái đều hay cần đổi kỹ năng. |
| Dùng món vừa nhặt | Vào Túi Đồ, đọc mô tả và điều kiện. Với trang bị, so món mới với món đang mặc ở cùng vị trí. Khóa món định giữ trước khi phân giải. |
| Chuẩn bị đột phá | Ở Đột Phá, xem thanh tu vi, vật liệu còn thiếu và yêu cầu nhiệm vụ hoặc thử thách. Chỉ đổi nơi farm nếu nơi mới cho đúng thứ đang thiếu. |
| Thử sức với người khác | Theo hướng dẫn dự án, đạt Trúc Cơ mở PvP. Kiểm tra bộ kỹ năng trước khi vào Đấu Trường. |

#### Ví dụ một lần chơi

Nếu đang thiếu dược liệu để luyện đan, hãy xem tên dược liệu trong đan phương trước khi mở Bản Đồ hoặc Linh Điền. Sau khi luyện, tìm thành phẩm trong Túi Đồ → Đan Dược hoặc Vật Phẩm Tiêu Hao. Chọn viên đan để đọc hiệu quả rồi mới dùng.

#### Hệ thống nào quyết định điều gì?

| Hệ thống | Vai trò |
| --- | --- |
| Cảnh giới | Tiến độ tu hành và các cửa mở nội dung. |
| Công pháp và kỹ năng | Cách đánh, các đòn có thể dùng và điều kiện kích hoạt khi auto. |
| Trang bị và pháp bảo | Trang bị lấp các vị trí trên người. Pháp bảo có cơ chế kích hoạt và nuôi dưỡng riêng. |
| Ngộ Đạo | Nơi theo đuổi ý cảnh. Tài nguyên đầu tư mang tên Điểm Cảm Ngộ. |
| Động Phủ | Nơi tổ chức trồng dược, luyện đan, luyện khí và đầu tư công trình. |

Xem thêm: [Xem sáu thế giới](#21-lộ-trình-sáu-thế-giới).

Xem thêm: [Tra trang bị và cách dùng đan](#15-chọn-trang-bị-dùng-đan-và-điểm-cảm-ngộ).

Nguồn: [SRC-01](#src-01-cẩm-nang-người-chơi), [SRC-02](#src-02-đặc-tả-nền-của-game).

[Về mục lục](#mục-lục)

### 1.3. Nhập môn và nhịp chơi

Trạng thái nguồn: Đặc tả thiết kế.

Người chơi điều khiển một tu sĩ và một linh thú. Trận đánh tự diễn ra theo thứ tự ưu tiên kỹ năng. Người chơi quyết định đi đâu, nuôi hướng công pháp nào và lúc nào đủ sức thử đột phá.

Vấn Đạo: Nghịch Mệnh là game tu tiên trực tuyến chơi qua trình duyệt trên PC và điện thoại. Giao diện ưu tiên tiếng Việt. Nhân vật đứng bên trái trong trận nhìn ngang hơi 3/4, chiến đấu bằng cấu hình đã sắp trước. Tiên Nghịch là chặng tu hành đầu tiên của hành trình qua các thế giới.

Người mới có thể đi theo nhiệm vụ hướng dẫn để biết khu farm, nhận trang bị và vượt Trúc Cơ. Mỗi lần mở một tính năng, đọc yêu cầu ở màn tương ứng rồi chọn mục tiêu tiếp theo. Nhật ký nhiệm vụ lưu việc đã hoàn thành để có thể đọc lại khi quay lại game.

#### Những quyết định đầu tiên

| Việc cần làm | Cách đọc giao diện và chọn hành động |
| --- | --- |
| Tạo tu sĩ | Đặt đạo danh, chọn ngoại hình, màu y phục và xuất thân. Bốn xuất thân gợi ý là thôn dã, gia tộc suy tàn, tạp dịch tông môn và dược đồng. Các thiên tư gồm căn cốt, ngộ tính, đạo tâm và cơ duyên. |
| Nhìn phần thưởng vừa nhận | Tu vi dùng cho cảnh giới. Linh lực là tài nguyên thi triển trong trận. Linh thạch trả phí giao dịch, chế tạo và nâng cấp. |
| Chọn một hoạt động chính | Farm vùng đã mở để tích đồ, hái dược hoặc đào khoáng khi cần vật liệu, bế quan để ưu tiên tu vi. Việc chế tạo chạy theo hàng đợi riêng. |
| Xếp kỹ năng | Giữ hồi phục cho lúc máu thấp, dành ngắt niệm cho lúc boss chuẩn bị tung đòn hoặc chọn kỹ năng diện rộng khi gặp nhóm quái. Có thể lưu cấu hình Farm, Boss và PvP khi mở tính năng. |
| Chuẩn bị đột phá | Xem thanh tu vi, vật liệu còn thiếu, nhiệm vụ cảm ngộ và thử thách. Đổi trang bị hoặc luật auto sau khi xem lại trận thua. |
| Quay lại sau khi nghỉ | Đọc thời gian hợp lệ và kết quả từng hoạt động. Mức mặc định trong thiết kế gốc là 12 giờ tích lũy chưa kết toán, có thể nâng đến 24 giờ nhờ động phủ. |

Tu luyện nền có một tốc độ cho mỗi nhân vật. Đổi giờ máy, mở thêm tab hoặc xem trận ở tốc độ ×4 đều giữ nguyên sản lượng. Farm ngoại tuyến chỉ tính ở vùng đủ điều kiện. Đột phá lớn, boss mở khóa, PvP, giao dịch và world boss cần người chơi tham gia.

Nhiệm vụ ngày và tuần đưa ra các hoạt động thay thế. Thiết kế nhắm khoảng 10–20 phút thao tác chủ động mỗi ngày. Giờ làm mới mặc định của world Việt Nam là 05:00 theo giờ Việt Nam.

#### Các màn hình thường dùng

| Màn hình | Việc thực hiện |
| --- | --- |
| Tu luyện | Xem tu vi, tốc độ tích lũy, hoạt động chính, thời gian ghi nhận và kết quả lúc vắng mặt. |
| Nhân vật | Xem thuộc tính, ngoại hình, thiên tư, kinh mạch, đan điền và các đường tu đã mở. |
| Công pháp / Kỹ năng | Học chiêu, chọn công pháp chính và phụ, xếp bốn kỹ năng chủ động, ba nội tại và thứ tự tự chiến. |
| Túi đồ / Trang bị | Lọc, so sánh, khóa, mặc, cường hóa, chuyển cường hóa hoặc phân giải. |
| Bản đồ / Chiến đấu / Boss | Chọn vùng đã mở, xem nguồn nguyên liệu, vào phó bản và đối chiếu cơ chế boss. |
| Đột phá | Kiểm tra tu vi, vật liệu, chứng nhận, hỗ trợ đã chọn và mức hao tổn trước khi thử. |
| Động phủ / Chế tạo | Nâng phòng, trồng dược liệu, đặt hàng nghề và nhận thành phẩm. |
| Ngộ đạo / Bản nguyên | Xem chứng cảm ngộ, nghiên cứu cây và chọn tổ hợp đang trang bị. |
| Linh thú | Tra nơi thu phục, chọn thú xuất chiến, nuôi thân thiết và tiến hóa. |
| Cộng đồng | Tông môn, bạn bè, chat, thư, chợ, đấu giá, xếp hạng và đấu trường. |
| Nhiệm vụ / Thành tựu | Theo dõi mục tiêu chính, hoạt động ngày, tuần, đồ giám và dấu mốc sưu tầm. |
| Cài đặt | Âm lượng nhạc và hiệu ứng, mức đồ họa, chữ, giảm chuyển động và rung màn hình. |

Nguồn: [SRC-02](#src-02-đặc-tả-nền-của-game), [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 1.4. Tu luyện nền, treo máy và tiến trình ngoại tuyến

Trạng thái nguồn: Đặc tả thiết kế.

Một nhân vật có một hoạt động chính và một nguồn tu vi nền. Kết quả trong lúc vắng mặt được ghi theo thời gian hợp lệ và cấu hình đang sử dụng.

#### Chọn hoạt động

| Hoạt động | Nhận được | Điều cần chuẩn bị |
| --- | --- | --- |
| Farm | Tu vi, linh thạch, vật liệu và đồ rơi của vùng | Vùng phải mở và nhân vật phải đủ điều kiện farm. |
| Hái dược | Dược liệu từ vùng thu thập | Chọn nơi có đúng loài cần cho công thức. |
| Đào khoáng | Khoáng và tiến độ nghề tương ứng | Chọn bậc nguyên liệu cần dùng. |
| Bế quan pháp tu | Ưu tiên hiệu suất tu vi | Thay phần thưởng farm hoặc thu thập bằng lợi ích tu luyện. |
| Bế quan luyện thể | Tu vi nền cùng điểm tôi cốt theo nhịp luyện thể | Phần tăng thêm của hoạt động tập trung vào tôi cốt. |

Trần thiết kế là 12 giờ tiến trình chưa kết toán, tăng đến 24 giờ thông qua động phủ. Ví dụ trần 12 giờ và vắng mặt 15 giờ thì 12 giờ đầu được ghi thưởng, ba giờ vượt trần được hiển thị trong báo cáo. Nhận lại báo cáo nhiều lần vẫn ứng với một khoảng tiến trình.

Thay đồ, đổi hoạt động, tiến hóa linh thú, thay công pháp hoặc bật một hiệu ứng mới sẽ ghi nhận khoảng thời gian trước đó theo cấu hình đã dùng. Tác dụng mới áp dụng từ khi thay đổi được ghi nhận. Hiệu ứng hết hạn trong khoảng vắng mặt chỉ có hiệu lực đến đúng giờ kết thúc.

Báo cáo trở lại gồm thời gian hợp lệ, phần vượt trần, tu vi, tiền, vật liệu, đồ hiếm, nghề và lý do hoạt động dừng. Khi túi đầy, vật liệu xếp chồng theo giới hạn và trang bị tràn vào kho tạm theo sức chứa của hệ thống.

Linh điền và chế tạo tính theo công việc đã đặt. Cây chín lưu lại để thu hoạch, thành phẩm chờ nhận. Người chơi có thể tắt trình duyệt trong lúc chờ. Đột phá đại cảnh giới là hành động chủ động sau khi kiểm tra điều kiện và lựa chọn hỗ trợ.

Nguồn: [SRC-02](#src-02-đặc-tả-nền-của-game), [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 1.5. Chọn trang bị, dùng đan và Điểm Cảm Ngộ

Trạng thái nguồn: Cẩm nang.

Ba quyết định thường gặp khi trở về sau một buổi farm là giữ món nào, dùng đan lúc nào và đầu tư Điểm Cảm Ngộ vào đâu.

#### Đọc một món trang bị

Bộ thiết kế có tám vị trí gồm vũ khí, pháp y, đầu, hộ oản, đai, giày, nhẫn và ngọc bội. Bảy phẩm cơ bản lần lượt là Phàm, Linh, Huyền, Địa, Thiên, Tiên và Đạo. Yêu cầu cảnh giới, phẩm, bậc cường hóa và hiệu ứng bộ là các thông tin độc lập.

| Mục tiêu | Cách so sánh hai lựa chọn |
| --- | --- |
| Farm ổn định | Thử trên cùng một vùng. Xem thời gian hạ quái và khả năng duy trì linh lực qua nhiều trận. |
| Vượt boss | Xem nguyên nhân thất bại. Nếu bị hạ trước khi tung đòn chính, thử thay một món phòng thủ hoặc điều chỉnh điều kiện dùng khiên. |
| Đấu Trường | Xem lại trận và kiểm tra hiệu quả của tốc độ, khống chế hoặc chống chịu khi gặp kiểu đối thủ cụ thể. |

#### Luyện đan và sử dụng

- Tại Đan Phòng, chọn đan phương rồi kiểm tra nguyên liệu, thời gian luyện và đầu ra.
- Sau khi nhận đan, mở Túi Đồ, tìm nhóm Đan Dược hoặc Vật Phẩm Tiêu Hao, chọn đan rồi bấm Sử Dụng.
- Hướng dẫn người chơi ghi hiệu quả đan hỗ trợ tu vi theo phần trăm. Đọc mô tả của chính viên đan để biết hiệu lực và thời điểm dùng.

#### Đầu tư Điểm Cảm Ngộ

Sinh Tử, Nhân Quả, Chân Giả và Sát Lục là bốn hướng ý cảnh khởi đầu được giới thiệu. Khi chưa chọn được lối đánh, có thể giữ điểm. Hóa phàm, sự kiện và các thử thách là nguồn Điểm Cảm Ngộ trong thiết kế. Mảnh bản nguyên phục vụ nghiên cứu và phối hợp bản nguyên ở giai đoạn sau.

Trong đặc tả Ngũ Hành Linh Căn · Thiên Nghịch Châu, Điểm Cảm Ngộ còn được dùng ở mốc cấp linh căn, thăng bậc châu và thức tỉnh phái sinh. Đây là cùng tài nguyên Cảm Ngộ, cần cân đối với kế hoạch phát triển ý cảnh và bản nguyên.

Nguồn: [SRC-01](#src-01-cẩm-nang-người-chơi), [SRC-02](#src-02-đặc-tả-nền-của-game), [SRC-12](#src-12-đặc-tả-ngũ-hành-linh-căn--thiên-nghịch-châu).

[Về mục lục](#mục-lục)

## 2. Thế giới, cảnh giới và chính tuyến

### 2.1. Lộ trình sáu thế giới

Trạng thái nguồn: Lộ trình.

Sáu thế giới là sáu chặng lớn trong hành trình của Vấn Đạo. Thanh Khê Thôn hay Vân Thạch Sơn là địa điểm bên trong một thế giới, còn Trúc Cơ và Đạp Thiên là mốc tu luyện.

| Thứ tự | Thế giới | Vị trí trong dự án |
| --- | --- | --- |
| 1 | Tiên Nghịch | Thế giới khởi đầu. Tại đây tu sĩ tích lũy tu vi, học công pháp, nuôi linh thú, vượt bí cảnh và xây bản nguyên. |
| 2 | Cầu Ma | Chặng mở rộng đã có tài liệu chi tiết riêng cho phân thân, Man tu, Ngưng Huyết, bộ lạc và đồng hành. |
| 3 | Ngã Dục Phong Thiên | Đã nêu tên trong lộ trình dài hạn. |
| 4 | Nhất Niệm Vĩnh Hằng | Đã nêu tên trong lộ trình dài hạn. |
| 5 | Tam Thốn Nhân Gian | Đã nêu tên trong lộ trình dài hạn. |
| 6 | Quang Âm Chi Ngoại | Đã nêu tên trong lộ trình dài hạn. |

#### Qua Cầu Ma có mất bản thể không?

Theo quy tắc chủ dự án chốt ngày 19/10, bản thể Tiên Nghịch giữ Đạp Thiên và thành quả đã có. Phân thân sang Cầu Ma một lần, bắt đầu ở Ngưng Huyết tầng 1 với ba huyết tuyến ổn định. Người chơi có thể chuyển quyền điều khiển giữa hai thân rồi tiếp tục từ tiến độ đã lưu. Mỗi hành trình chỉ có một thân chạy hoạt động chính ở một thời điểm.

Hai bên có công thức phát triển riêng. Cảnh giới, chỉ số và vật phẩm của bản thể không cộng thẳng vào chỉ số khởi đầu của phân thân. Bốn thế giới sau Cầu Ma hiện chỉ có tên và thứ tự trong các nguồn của wiki.

#### Phân biệt các lớp tiến độ

| Lớp | Ví dụ | Cách đọc |
| --- | --- | --- |
| Thế giới cốt truyện | Tiên Nghịch, Cầu Ma | Chặng nội dung lớn, có thể có hệ phát triển và nhân vật điều khiển khác nhau. |
| Vùng đất / bản đồ | Vân Thạch Sơn, Cổ Mộc Cấm Địa | Địa điểm hoạt động bên trong một thế giới. |
| Đại cảnh giới | Trúc Cơ, Nguyên Anh, Đạp Thiên | Mốc sức mạnh và điều kiện mở nội dung. |
| Vùng tương tác theo cảnh giới | Mỗi nhóm ba đại cảnh giới | Quy tắc giới hạn tương tác được chủ dự án yêu cầu ngày 25/11; xem mục phân vùng. |

Nguồn: [SRC-01](#src-01-cẩm-nang-người-chơi), [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 2.2. Đường tu từ Ngưng Khí đến Đạp Thiên

Trạng thái nguồn: Đặc tả thiết kế.

Cảnh giới trong Tiên Nghịch gồm những bước tu, các mốc chuyển tiếp và các cửa thử thách. Bảng dưới đây trình bày thứ tự của hành trình tu luyện.

#### Thứ tự tu hành

| Chặng | Cảnh giới hoặc thử thách | Cơ chế theo bản thiết kế |
| --- | --- | --- |
| Bước thứ nhất | Ngưng Khí (Luyện Khí) tầng 1–15 → Trúc Cơ → Kết Đan → Nguyên Anh → Hóa Thần → Anh Biến → Vấn Đỉnh | Đầu đường tu tập kỹ năng và farm. Trúc Cơ mở động phủ, Kết Đan mở pháp bảo bản mệnh. Hóa Thần gắn với hóa phàm và ý cảnh. |
| Chuyển tiếp | Âm Hư → Dương Thực | Chuẩn bị bước hai và chuyển nguồn lực tu luyện. |
| Bước thứ hai | Khuy Niết → Tịnh Niết → Toái Niết | Phát triển bản nguyên, nghiên cứu quy tắc và tham gia nội dung tinh vực. |
| Cửa chuyển bước | Thiên Nhân ngũ suy | Năm cửa thử chuyên biệt. Sau khi hoàn thành mới chuẩn bị Không Niết. |
| Bước thứ ba | Không Niết → Không Linh → Không Huyền → chín Huyền Kiếp → Không Kiếp | Huyền Kiếp đặt sau Không Huyền viên mãn. Các cửa cho phép thử và chỉnh cách đánh. |
| Bước thứ tư | Đạp Thiên | Đích của chiến dịch chứng đạo trong phạm vi thiết kế. |

Sơ kỳ, Trung kỳ, Hậu kỳ và Viên mãn là phân đoạn cho các đại cảnh giới phù hợp. Kim Tôn, Thiên Tôn, Dược Thiên Tôn và Đại Thiên Tôn được quản lý như các danh hiệu hoặc mốc sức mạnh cuối game với điều kiện riêng.

#### Mở từng phân đoạn của đại cảnh giới

| Mốc | Điều kiện thiết kế |
| --- | --- |
| Sơ kỳ → Trung kỳ | Đủ tu vi và ba khảo chứng farm. |
| Trung kỳ → Hậu kỳ | Đủ tu vi và một boss phụ trong vùng. |
| Hậu kỳ → Viên mãn | Đủ tu vi và một thử thách biến thể giới thiệu cơ chế chương sau. |
| Viên mãn → đại cảnh giới tiếp | Hoàn điều kiện chương, vật liệu, cảm ngộ và thử thách đột phá tương ứng. |

Ngưng Khí dùng tầng 1–15. Âm Hư, Dương Thực, các cửa suy, kiếp và Đạp Thiên có cấu trúc riêng. Các điều kiện trên chỉ áp dụng cho đại cảnh giới được chia Sơ, Trung, Hậu và Viên mãn.

Nguồn: [SRC-02](#src-02-đặc-tả-nền-của-game), [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 2.3. Mười sáu chương chính tuyến

Trạng thái nguồn: Đặc tả thiết kế.

Chính tuyến bắt đầu ở Kết Đan viên mãn. Từng chương ghi nhân vật liên quan, biến cố, điều kiện thử thách và phần mở khóa. Các nhánh truyện có thể cho kết quả khác nhau.

#### Cốt truyện và mốc tiến trình

| Chương | Điều kiện → mục tiêu | Người liên quan · biến cố | Thưởng hoặc nội dung mở |
| --- | --- | --- | --- |
| 01. Phá Đan Thành Anh | Kết Đan viên mãn → Nguyên Anh | Bạch Tố · một khối đan tâm bắt đầu nứt ·  người giữ mạch cảnh báo rằng cố cưỡng ép sẽ tổn thương thần thức | mở Khí Hải cấp 1 và quyền nghiên cứu 8 mạch chính · nhận 5 Thông Mạch Đan · mở nhiệm vụ Cổ Thần và trợ chiến kết nghĩa |
| 02. Một Đời Trong Xưởng Mộc | Nguyên Anh viên mãn → Hóa Thần | Lão thợ mộc cũ / Bạch Tố · người thợ giữ lời hứa làm một chiếc thuyền đồ chơi ·  mùa nước về trước khi ông hoàn thành | mở Hóa Thần và cây ý cảnh · Có thể học các nhánh tiếp theo qua Hồi Tưởng · nhận 100 cảm ngộ +mở Nguyên Phủ |
| 03. Tiên Tức Trong Thân Phàm | Hóa Thần viên mãn → Anh Biến | Lạc Tinh Dao · mỏ tiên linh có thể giúp chuyển hóa, nhưng khí mỏ đang làm người khai thác kiệt sức | mở Anh Biến, biến thể công pháp và nghề cấp 50 · thêm một lựa chọn ma tu không bắt buộc |
| 04. Hỏi Đỉnh Không Hỏi Quyền | Anh Biến viên mãn → Vấn Đỉnh | Yên Từ · một di tích hứa ban quyền thống lĩnh, nhưng điều kiện là xóa tên người đã dựng nó | Mở Vấn Đỉnh, Đạo Cung, ý cảnh tiếng vọng và nhóm chiến tông môn bậc cao. Hôn phối có thể mở từ Nguyên Anh khi đủ điều kiện. |
| 05. Bóng Mình Trên Hắc Hà | Vấn Đỉnh viên mãn → Âm Hư | Mặc Nghiên · tâm cảnh phản chiếu những điều nhân vật từng chối bỏ ·  người dẫn đường có một khế ước chưa trả | đạt trạng thái chuyển tiếp Âm Hư · mở nguồn hư tức, hoàn tất trạng thái chuyển tiếp |
| 06. Dương Quang Định Thực | Âm Hư hoàn tất → Dương Thực | Sở Kình · ánh dương trong vùng rỗng đang hóa mọi lời hứa thành vật chất nặng nề | mở Dương Thực, quyền chuẩn bị bước hai · Chuẩn bị nghiên cứu bản nguyên ở Khuy Niết |
| 07. Cửa Ngoài Tinh Hải | Dương Thực hoàn tất → Khuy Niết | Lạc Tinh Dao · tinh đồ chỉ mở cho người có một nguyên lý riêng, không cho kẻ vay trọn đạo của người khác | mở Khuy Niết, bản nguyên chính/phụ, pet bậc 6 và tiến trình tinh vực |
| 08. Gạn Đục Giữa Tinh Hà | Khuy Niết viên mãn → Tịnh Niết | Bạch Tố · nguồn lực càng mạnh càng mang ký ức lẫn lộn ·  một người chữa trị đang giữ nợ thay cả đoàn | mở Tịnh Niết, Nguyên lưu và Cổ Thần 5 sao theo tuyến phụ |
| 09. Phá Mảnh Niết Bàn | Tịnh Niết viên mãn → Toái Niết | Tề Nham · giới cũ muốn giữ tu sĩ ở trạng thái ổn định, trong khi con đường phía trước yêu cầu phá chính giới hạn ấy | mở Toái Niết và Nguyên tướng · mở Ngũ suy, Cổ Thần 6 sao và nội dung biển nghịch |
| 10. Năm Lần Đối Mặt Suy Tàn | Toái Niết viên mãn → Thiên Nhân ngũ suy | Từ Hạc · sức mạnh không còn vận hành đúng điều nhân vật từng quen ·  mỗi cửa suy thử một kiểu phụ thuộc | Hoàn tất Ngũ suy · giữ Toái Niết cho đến thắng chương 11 · +100 cảm ngộ |
| 11. Không Mà Không Diệt | Toái Niết viên mãn +năm chứng suy → Không Niết | Yên Từ · sau khi bỏ lớp cũ, nhân vật đối diện khoảng trống có thể nuốt cả điều mình muốn giữ | mở Không Niết, Chân nguyên, Chứng cảnh và pháp bảo Chân bảo |
| 12. Linh Tính Trong Khoảng Trống | Không Niết viên mãn → Không Linh | Nguyệt Chi · những tạo vật linh tính muốn được nhìn nhận thay vì chỉ làm công cụ của người mạnh | mở Không Linh, Hợp nguyên thường và nghiên cứu Thời Gian |
| 13. Huyền Luật Do Ai Đặt | Không Linh viên mãn → Không Huyền | Hạ Vân · một bản luật bị cho là vĩnh viễn đang bảo vệ quyền lợi của kẻ không còn tồn tại | mở Không Huyền, Quy Nhất và chín Huyền Kiếp |
| 14. Chín Cửa Huyền Kiếp | Không Huyền viên mãn → Huyền Kiếp | Trầm Uyên · không còn một kẻ địch duy nhất để đổ lỗi: mỗi cửa là hệ quả của cách tu sĩ đang vận hành sức mạnh | Hoàn tất chín Huyền Kiếp · Chứng vượt chín Huyền Kiếp · +120 cảm ngộ |
| 15. Kiếp Không Còn Trói Đạo | Không Huyền viên mãn +chín huyền chứng → Không Kiếp | Sở Kình · người canh cửa cho rằng vượt kiếp cho phép bỏ lại mọi trách nhiệm với thế giới | mở Không Kiếp, pet bậc 10, Cổ Thần 9 sao và chiến dịch chứng đạo |
| 16. Một Bước Không Mượn Trời | Không Kiếp viên mãn +chứng đạo các tuyến đã chọn → Đạp Thiên | Lạc Tinh Dao / Yên Từ · cửa cuối không yêu cầu có tất cả sức mạnh, mà yêu cầu con đường đã đi có thể đứng vững khi không còn lời bảo đảm từ ai | mở mốc Đạp Thiên, kết chiến dịch và các thử thách endgame · Mở thử thách sau chiến dịch |

#### Lựa chọn và các thử thách cuối mỗi chương

| Chương | Hai lựa chọn | Thử thách trước khi hoàn tất |
| --- | --- | --- |
| Phá Đan Thành Anh | Giữ cấu trúc đan tâm, tách từng mạch / Tự phá lớp vỏ cũ và tái tụ | Nguyên Anh Kính Ảnh dùng hình người giữ hồn trong cuộc chạm trán mới. Pha 1 giữ linh lực>20% · pha 2 phá 2 hồn khóa · pha 3 sống qua 3 nhịp bạo phát. Thắng cả 3 mới mở Nguyên Anh. |
| Một Đời Trong Xưởng Mộc | Giữ lời hứa cho người đã mất / Nói sự thật và trao việc dang dở cho người sống | Tâm Cảnh không thể thắng chỉ nhờ sát thương:3 phòng yêu cầu ghi nhận biến đổi, trả đúng tín vật và đánh đúng ảnh thật. Sau đó đối mặt thử thách Tâm Cảnh, cần đạt ít nhất 2/3 chứng · chứng thứ ba lấy qua hồi tưởng. |
| Tiên Tức Trong Thân Phàm | Lọc tiên tức chậm, giữ phần tạp ở ngoài / Chuyển nhanh rồi tự điều hòa | Ba pha đổi nguồn lực: linh lực thường, tiên tức nhiễu, hợp nhất. Kỹ năng không đúng nguồn vẫn gây 70% sát thương chứ không tắt toàn bộ hướng tu. Chỉ khi vượt mức ổn định>=70/100 mới xác nhận chuyển hóa. |
| Hỏi Đỉnh Không Hỏi Quyền | Bảo hộ người giữ đỉnh / Từ chối ngôi vị, phá cấm để mọi người rời | Vấn Đỉnh Tam Vấn dùng ba bài đã chọn · hoàn 2 trong 3 rồi đấu bản ảnh điện chủ. Không có câu hỏi văn bản mơ hồ khiến thất bại sau khi thắng chiến đấu. |
| Bóng Mình Trên Hắc Hà | Nhận lấy phần ký ức chưa trọn / Buông lời tự kết tội nhưng giữ trách nhiệm | Trận không cho dựa hoàn toàn vào hút máu: một pha khóa hút máu 12 s, hai pha khác hoạt động bình thường. Hai nhánh cùng tiêu chí ổn định và ngân sách thưởng. |
| Dương Quang Định Thực | Giữ trụ làm nền cho người đến sau / Mang nguyên lý đi, để trụ trở về hư vô | Hai thanh Âm/Dương cần giữ chênh lệch<=30 trong 90 s, auto dùng hai loại kỹ năng khác nhóm kỹ năng. Bất kỳ hướng tu nào đều có kỹ năng nhiệm vụ dùng tạm để hoàn cơ chế. |
| Cửa Ngoài Tinh Hải | Neo một bến an toàn / Mở đường đi mới | Dùng nguyên chủng vừa được cho trong ba nhịp thử · không yêu cầu đã đạt Khuy Niết để lấy món cần đột phá. Sau thắng mới mở research đầy đủ và vị trí phụ. |
| Gạn Đục Giữa Tinh Hà | Gạn một loại nguyên lực thật sâu / Giữ hai nguồn cân bằng | Mỗi 30 s boss tẩy hiệu ứng có lợi một nhóm · cần tái lập cơ chế thay vì cộng vĩnh viễn. Dấu nghiên cứu không bị xóa khi hiệu ứng có lợi chiến đấu bị tẩy. |
| Phá Mảnh Niết Bàn | Giữ đường về cho người chưa thể đi / Để dấu chỉ đường nhưng không quay lại | Boss có ba thanh phá thế, mỗi thanh thay sát thương resistance. Chiến thắng cần phá cả 3, không bắt thắng bằng thuộc tính bị khóa trong hướng tu. |
| Năm Lần Đối Mặt Suy Tàn | Nhìn nhận giới hạn và sửa cách vận hành / Giữ mục tiêu nhưng đổi công cụ | Năm encounter khác nhau ở bảng dưới, không cùng một boss đổi màu. Chỉ trận kết thúc đã cam kết mới áp mất tu vi 5% · cửa luyện tập không trừ q. |
| Không Mà Không Diệt | Giữ một ký ức làm neo / Giữ một lời thệ làm neo | Boss luân phiên hiện/thất hình · chỉ gây sát thương khi neo ổn. Khi địch không thể trúng, auto chuyển sang giữ/thiền thay vì đốt tài nguyên vô ích. |
| Linh Tính Trong Khoảng Trống | Khế ước có thời hạn và quyền rời / Khế ước đồng hành nhưng không chiếm hữu | Boss phản chép kỹ năng mạnh nhất mỗi 45 s · cần giữ phương án ngắt. Trợ chiến tạm không được tăng thành ba nhân vật thường trú. |
| Huyền Luật Do Ai Đặt | Sửa luật nhưng giữ đường bảo hộ / Giữ luật làm nền rồi mở ngoại lệ minh bạch | Boss đặt 3 giới hạn đã hiển thị · hoàn ít nhất 2/3 rồi phá cấm. Không thưởng cho người khai thác bug sát thương để bỏ qua luật encounter. |
| Chín Cửa Huyền Kiếp | Đi theo thứ tự an toàn đã học / Tự chọn thứ tự trong nhóm ba cửa | Chín luật riêng trong bảng dưới. Cửa 9 là lần thử cam kết áp mất tu vi 8% · các cửa 1–8 không làm mất tu vi pháp tu, nhưng vẫn tiêu hỗ trợ đã dùng. Chứng trước đó giữ. |
| Kiếp Không Còn Trói Đạo | Mang thế giới cũ theo trong lời thệ / Mở nơi ở mới cho người muốn rời | Boss phản ứng tổ hợp đang dùng: có khắc chế một phần, không miễn nhiễm hoàn toàn. Hoàn bài cơ chế +thắng trong 180 s · seed và rulesVersion lưu replay. |
| Một Bước Không Mượn Trời | Giữ lời thệ bảo hộ một thế giới có quyền khác mình / Mở con đường để mỗi người tự chọn giới của họ | Giám Chứng Tàn Ảnh đưa ra ba bài thử khác nhau. Thua trận cam kết chỉ làm hao tu vi theo quy tắc 10% của đoạn. |

#### Thiên Nhân ngũ suy và chín Huyền Kiếp

| Cửa | Điều kiện trong thử thách | Cách ứng phó |
| --- | --- | --- |
| Thân Suy | HP tối đa tạm 70%, bộ khiên vẫn bị tính theo H đã giảm · giữ sống 60 s và phá 2 mạch độc | hồi đều và giảm sát thương · không chỉ dồn sát thương |
| Linh Suy | hồi MP bị giảm 50% · hoàn 90 s với ít nhất 3 đòn thường xen kỹ năng | kỹ năng chi phí thấp, thứ tự auto và thuốc hồi |
| Thần Suy | mỗi 20 s khóa kỹ năng ưu tiên cao nhất 5 s | cấu hình phương án dự phòng, không chỉ một tuyệt kỹ |
| Tâm Suy | ba tiếng gọi cũ hiện biểu tượng, phải chọn bảo hộ/giải ấn/phá ngụy theo dấu chứng | quyết định giữa pha, không dựa âm thanh duy nhất |
| Đạo Suy | phản ảnh học vòng auto của chủ · thắng bằng đổi quy tắc sau pha 1 trước pha sau | đổi thứ tự/mục tiêu ngoài trận, chốt cấu hình riêng cho từng trận |
| Phong Kiếp | gió giảm chính xác · tạo 2 dấu neo trước bùng gió | dùng kỹ năng đánh dấu/kháng chậm |
| Hỏa Kiếp | khiên giữ quá 8 s bị đốt, DOT cần giải | khiên ngắn và hồi đều |
| Lôi Kiếp | chín đòn chia ba nhịp, chỉ nhịp giữa có thể ngắt | autoưu tiên ngắt theo trạng thái đang niệm |
| Hồn Kiếp | hồn khóa tiêu MP, đánh khế neo hoàn tài nguyên | đổi mục tiêu chính |
| Ảnh Kiếp | ba ảnh chỉ một thật, ảnh thật đánh dấu bằng trật tự vết chân | UI biểu tượng, không phụ thuộc tốc độ x 4 |
| Giới Kiếp | hai vùng luật thay mỗi 20 s: ưu tiên phép/vật lý, loại còn lại vẫn 70% hiệu lực | lưu 2 bộ cấu hình trước, chọn một biện pháp thử tạm |
| Nhân Quả Kiếp | đánh quá 5 kỹ năngtrong 10 s nhận phản · đòn thường không tính | ngắt chuỗi dồn sát thương |
| Bản Ngã Kiếp | gặp cấu hình chốt đầu trận mình nhưng hồi chiêu cao hơn 10%, bỏ 1 hiệu ứng có lợi chủ để mở điểm yếu | không cố win bằng chỉ số cao hơn chính mình |
| Quy Nhất Kiếp | ghép hai luật khó đã qua+1 điều kiện lời thệ · chọn trước không tạo lại kết quả ngẫu nhiên | chuẩn bị liên hệ kỹ năng, pet, pháp bảo và bản nguyên |

Mỗi chương có ba hồi, mỗi hồi khoảng hai đến ba mục tiêu thu thập, bảo hộ, chiến đấu, lựa chọn hoặc nghiên cứu. Hai nhánh đều có đường sang chương kế. Nhật ký lưu NPC liên quan, điều đã chọn, hệ quả và chứng nhận nhận được.

Hồi Tưởng cho phép trở lại một nhánh khác sau 24 giờ với một mức phí cơ sở của bậc. Người chơi nhận chứng còn thiếu của nhánh, còn các phần thưởng một lần đã nhận được lưu theo nhân vật. Sau Đạp Thiên, hoạt động tiếp tục qua săn thú, thu thập trang bị, ngoại trang, chiến tông môn và thử thách độ khó.

Nguồn: [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 2.4. Vùng đất, động phủ và tài nguyên

Trạng thái nguồn: Đặc tả thiết kế.

Chọn địa điểm trên bản đồ rồi vào cảnh chiến đấu nhìn ngang. Một vùng có thể tiếp tục hữu ích sau khi người chơi vượt qua vì còn cung cấp nguyên liệu chế tạo.

#### Địa danh và tổ chức

| Nhóm | Tên trong thiết kế gốc | Vai trò |
| --- | --- | --- |
| Vùng khởi đầu | Thanh Khê Thôn, Vân Thạch Sơn, Hàn Vụ Cốc, Xích Sa Hoang Nguyên, Cổ Mộc Cấm Địa, Tàn Nguyệt Cổ Thành | Farm, nhiệm vụ, nguyên liệu và boss vùng |
| Vùng cao | Vạn Tinh Hải, Hư Không Liệt Vực, Vô Thanh Đạo Giới | Nội dung giai đoạn cao |
| Tông môn NPC | Thanh Vân Kiếm Các, Lôi Đình Cốc, Thiết Sơn Môn, Hồn Đăng Các, Cấm Văn Sơn Trang | Danh vọng, nhiệm vụ, cửa hàng và công pháp |
| Động phủ | Tụ Linh Trận, Linh Điền, Đan Phòng, Khí Phòng, Tĩnh Thất, Kho | Trồng, luyện đan, luyện khí, chế phù, nghiên cứu và lưu trữ |
| Boss chung mẫu | Lôi Uyên Giao, Cổ Mộc Tâm Ma, Hư Không Thôn Thú | Mỗi người đánh lượt riêng và góp vào máu chung. Thưởng theo mốc cá nhân và thành tích. |

#### Nguồn và nơi dùng

| Tài nguyên | Nguồn thiết kế | Công dụng |
| --- | --- | --- |
| Tu vi | Tu luyện, farm, nhiệm vụ | Tiến qua cảnh giới |
| Linh thạch | Farm, nhiệm vụ, giao dịch | Chế tạo, cường hóa, dịch vụ, phí chợ |
| Dược liệu | Thu thập, linh điền, vùng đặc thù | Luyện đan |
| Khoáng và tinh chất | Thu thập, quái, phân giải | Luyện khí, nuôi pháp bảo |
| Điểm cảm ngộ | Hóa phàm, sự kiện, thử thách | Nghiên cứu ý cảnh |
| Cống hiến tông môn | Nhiệm vụ, đóng góp | Đổi công pháp và vật liệu có hạn mức |
| Mảnh bản nguyên | Nội dung cao tầng | Nghiên cứu và ghép tổ hợp |

Túi đồ có tám vị trí mặc gồm vũ khí, pháp y, đầu, hộ oản, đai, giày, nhẫn và ngọc bội. Pháp bảo bản mệnh có vị trí kích hoạt riêng. Phẩm trang bị trong thiết kế đi từ Phàm, Linh, Huyền, Địa, Thiên, Tiên đến Đạo.

Tông môn người chơi phụ trách hoạt động chung, quỹ tự nguyện, boss và chiến tông môn. Bạn bè, lời mời, chat thế giới hoặc tông môn, thư, hồ sơ công khai, chặn và xếp hạng thuộc hệ xã hội. Luận bàn dùng để thử đội hình. Đấu trường xếp hạng ghép nhóm cảnh giới hoặc điểm đấu và lưu replay.

Nguồn: [SRC-02](#src-02-đặc-tả-nền-của-game), [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 2.5. Đột phá, hỗ trợ đan dược và hao tổn

Trạng thái nguồn: Đặc tả thiết kế.

Trước đại đột phá, người chơi chuẩn bị tu vi, chứng nhận truyện, vật liệu và cách ứng phó với thử thách. Một lần thử có cấu hình, tiêu hao và kết quả được lưu lại để xem.

Màn đột phá cho biết tiến độ tu vi, tốc độ tích lũy, thời gian dự kiến, vật liệu hoặc chứng còn thiếu và nơi tìm. Khi đã đáp ứng điều kiện, có thể luyện tập để chỉnh công pháp và thứ tự kỹ năng trước trận cam kết.

#### Hao tu vi khi thua trận đột phá cam kết

| Đích đột phá | Tỷ lệ trên phần tu vi cần cho đoạn hiện tại |
| --- | --- |
| Ngưng Khí, Trúc Cơ, Kết Đan | Bảo hộ theo hướng dẫn nhập môn |
| Nguyên Anh, Hóa Thần | 2% |
| Anh Biến, Vấn Đỉnh | 3% |
| Âm Hư đến Toái Niết | 5% |
| Không Niết đến Không Kiếp | 8% |
| Chứng Đạo Đạp Thiên | 10% |

Sàn cảnh giới và tiểu cảnh đã đạt được giữ lại. Mỗi lần thua chỉ mất tối đa số tu vi đang có trong đoạn. Cùng một đại cảnh giới có trần hao tổn 25% trong 24 giờ tính từ lần thua đầu. Tĩnh Tâm hoặc Hộ Đạo có thể giảm hao tổn lần lượt 25% hoặc 50%.

Đan tu vi thêm tiến độ theo tu vi nền khi chế. Mỗi viên thêm 20 dược tải, tự giảm 5 điểm/giờ. Ở dược tải 0–39 hiệu suất là 100%, 40–69 là 80%, 70–89 là 50%, từ 90 tạm dừng dùng. Chỉ dùng khi tải sau khi cộng 20 vẫn không vượt 100. Đan bổ khuyết chỉ bù phần thiếu trước trận nếu đủ điều kiện. Mốc tối thiểu là 85% ở Nguyên Anh–Vấn Đỉnh, 90% ở bước hai và 95% ở bước ba.

#### Ba nhóm hỗ trợ

| Nhóm | Cách hoạt động | Lưu ý khi dùng |
| --- | --- | --- |
| Đan tăng tu vi | Thêm tu vi đã xác định theo công thức và bậc viên đan. | Hiệu suất phụ thuộc dược tải trước khi uống. |
| Đan bổ khuyết | Bù phần còn thiếu để đạt ngưỡng vào đột phá khi thanh tu vi đã đủ 85%, 90% hoặc 95% theo bước tu. | Phần bù được dùng trước trận. Các điều kiện truyện và chứng nhận vẫn cần hoàn thành. |
| Đan hộ kiếp hoặc phục hồi | Giảm tổn thất, chống lôi, hồi phục hoặc ổn định linh lực theo mô tả. | Chọn loại và lượng hỗ trợ ở màn xem trước lần thử. |

Dược tải có trần 100, mỗi viên tu vi tăng 20 và tự giảm 5 điểm/giờ. Chỉ có thể dùng khi tải hiện tại dưới 90 và tải sau dùng không quá 100. Ví dụ tải 75 vẫn dùng thêm một viên với hiệu suất 50%, sau đó lên 95. Tải 85 cần chờ giảm trước khi dùng tiếp.

Tu vi dư của viên cuối được giữ vào phần dự trữ tối đa 20% lượng cần của đoạn đang tích. Sau khi mở đoạn mới bằng tu luyện hoặc thử thách, phần dự trữ mới chuyển vào đoạn đó. Trước khi dùng nhiều viên, màn xem trước chỉ ra lượng vượt dung lượng sẽ lãng phí.

Tổn thất tính trên lượng tu vi cần của đoạn hiện tại rồi giới hạn bởi số tu vi đang có. Ví dụ đoạn cần 100.000 tu vi, mức hao 2% và chưa dùng đan bảo vệ thì mất tối đa 2.000. Thuốc giảm hao 25% đưa mức này còn 1.500. Những sàn cảnh giới đã đạt và chứng nhận truyện được giữ.

Khi thua lần thử cam kết, tiêu 20% số vật liệu chuẩn bị thường đã được đánh dấu, làm tròn lên. Đạo cụ độc bản và điểm nghiên cứu đã mở được bảo toàn. Luyện tập hoặc phòng phụ của một chuỗi kiếp không gây khoản hao tu vi của trận cam kết cuối. Lỗi kết nối được xử lý theo kết quả đã lưu của lần thử.

Nguồn: [SRC-02](#src-02-đặc-tả-nền-của-game), [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

## 3. Chiến đấu, công pháp và kinh mạch

### 3.1. Năm hướng tu và thiết lập tự chiến

Trạng thái nguồn: Đặc tả thiết kế.

Công pháp, kỹ năng, pháp bảo và trang bị tạo thành lối đánh. Có thể đổi hướng và lưu bộ thiết lập khi đã mở khóa.

#### Đặc trưng và chiêu thức mẫu của năm hướng tu

| Hướng tu | Cơ chế | Chiêu thức mẫu |
| --- | --- | --- |
| Kiếm tu | Tích kiếm ý, phá phòng ngự rồi dồn đòn kết liễu vào một mục tiêu. | Phi Kiếm, Kiếm Ấn, Hồi Phong, Phá Giáp, Nhất Tuyến Trảm |
| Lôi pháp | Tích điện và dẫn lôi qua nhiều mục tiêu. Theo dõi linh lực để giữ nhịp gián đoạn. | Lôi Tiễn, Dẫn Điện, Lôi Võng, Tĩnh Điện Hộ Thể, Thiên Lôi Giáng |
| Luyện thể | Dùng máu, hộ thể và phản kích để phá tư thế. Chịu đòn tốt, cần tính cách dọn nhóm. | Thiết Cốt, Chấn Sơn, Hộ Mạch, Phản Chấn, Phá Trận Quyền |
| Hồn tu | Gắn hồn ấn và suy yếu mục tiêu. Các sự kiện chiến đấu nuôi hồn lực cả khi chỉ còn một boss. | Dẫn Hồn, Hồn Ấn, U Ảnh, Nhiếp Phách, Hồn Bạo |
| Cấm trận | Đặt cấm chế, nối dấu ấn và chọn lúc nổ trận. Hưởng lợi khi có thời gian bố trí. | Cấm Ấn, Tụ Linh Trận, Phong Mạch, Liên Hoàn Cấm, Phá Cấm Bạo |

Bộ kỹ năng đầy đủ có một công pháp chính, tối đa hai công pháp phụ, bốn kỹ năng chủ động, ba nội tại và một pháp bảo kích hoạt. Luật tự chiến xét từ ưu tiên cao xuống thấp. Khi không có chiêu nào hợp lệ, nhân vật đánh thường.

Sinh lực giữ nhân vật sống. Công vật lý và công pháp thuật cấp sức mạnh theo kỹ năng. Phòng ngự, kháng, xuyên giáp, chính xác, né tránh, bạo kích, hồi phục và giảm hồi chiêu quyết định kết quả theo từng loại đối thủ. Lực chiến trên hồ sơ là ước lượng.

#### Điều kiện tự chiến

| Điều kiện chọn | Mục đích |
| --- | --- |
| Sinh lực chủ xuống dưới ngưỡng | Ưu tiên chữa, hộ thể hoặc thanh tẩy trước đòn gây sát thương. |
| Đủ linh lực | Chỉ tung chiêu khi còn đủ tài nguyên cho chi phí được ghi. |
| Mục tiêu có ấn phù hợp | Tiêu kiếm ý, hồn ấn, cấm ấn hoặc sát ấn khi đúng điều kiện chiêu kết thúc. |
| Boss đang niệm và đòn có thể ngắt | Dành kỹ năng ngắt hoặc phá thế cho cửa cơ chế đó. |
| Có nhiều mục tiêu | Chọn kỹ năng diện rộng và đổi ưu tiên giữa boss, quái nhỏ, vật triệu hồi. |
| Mục tiêu đang có khiên hoặc hiệu ứng có lợi | Dùng phá giáp, gỡ hiệu ứng hoặc chuẩn bị đòn vào cửa hở. |
| Chủ đang chịu trạng thái bất lợi | Kích thanh tẩy hoặc kháng phù hợp, xét thời gian hồi của từng kỹ năng. |

Mỗi luật tự chiến có điều kiện, mục tiêu và thứ tự ưu tiên. Thứ tự được xét ổn định để người chơi đọc lại trận và sửa đúng điểm gây thua. Đổi cấu hình ngoài trận có hiệu lực từ trận tiếp theo.

#### Trạng thái và quy tắc trong trận

| Nội dung | Ý nghĩa trong thiết kế |
| --- | --- |
| Cháy, nhiễm điện, suy hồn, chậm, câm lặng | Theo dõi số lớp, thời gian còn lại, nguồn gây và công cụ giải trạng thái. |
| Khiên | Tổng khiên có trần 35% sinh lực tối đa trong thiết kế. Trong cùng nhóm, khiên mạnh hơn thay hiệu quả yếu hơn. |
| Giảm hồi chiêu | Trần thiết kế là 30%. Hiệu ứng giảm thời gian còn lại của một chiêu phải tuân theo giới hạn riêng. |
| Giảm sát thương | Bonus hỗ trợ cộng thêm giới hạn 20 điểm phần trăm trước khi áp trần giảm chung 80%. |
| Phản kích | Hiệu ứng phản không tự tạo chuỗi phản qua lại vô hạn. |
| Hồi phục theo sinh lực tối đa | Chỉ bạo kích khi mô tả kỹ năng ghi rõ. |
| Khống chế boss | Boss có quy tắc chống khóa liên tục. Đòn ngắt có thể tác động vào thanh phá thế hoặc thời lượng riêng. |
| Tốc độ ×1, ×2, ×4 | Thay tốc độ xem diễn biến. Thời gian farm và lượng thưởng tính theo thời gian của máy chủ. |

Khi cần đọc hệ số kỹ năng, A là công phù hợp của tu sĩ, P là công linh thú, H là sinh lực tối đa và MP là linh lực tối đa trong trận. Một đòn 200% A có sát thương cơ bản bằng hai lần công, sau đó mới chịu giảm trừ và các hiệu ứng của mục tiêu.

Nguồn: [SRC-02](#src-02-đặc-tả-nền-của-game), [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 3.2. Mười hai công pháp và 60 kỹ năng

Trạng thái nguồn: Đặc tả thiết kế.

Mỗi công pháp bổ sung gồm bốn kỹ năng chủ động và một nội tại. Bảng dưới ghi điều kiện kích hoạt, tác dụng và chi phí vận hành. A là công phù hợp của tu sĩ, H là sinh lực tối đa, MP là linh lực trong trận.

#### Tàng thư công pháp

| Công pháp | Hướng tu · cảnh giới | Nguồn học |
| --- | --- | --- |
| Tàng Phong Tâm Quyết | Kiếm · Nguyên Anh | nhiệm vụ hướng tu chương phù hợp · NPC sect hoặc Mộ Đan Tàn Ảnh lần đầu, đường đổi 20 cống hiến khảo chứng nghề |
| Đoạn Giới Thiên Kiếm Kinh | Kiếm · Khuy Niết | nhiệm vụ hướng tu chương phù hợp · NPC sect hoặc Lôi Trì Phong Ấn lần đầu, đường đổi 20 cống hiến khảo chứng nghề |
| Ngự Lôi Linh Kinh | Lôi · Hóa Thần | nhiệm vụ hướng tu chương phù hợp · NPC sect hoặc Huyền Cốt Động lần đầu, đường đổi 20 cống hiến khảo chứng nghề |
| Cửu Kiếp Lôi Điển | Lôi · Không Niết | nhiệm vụ hướng tu chương phù hợp · NPC sect hoặc U Đăng Cổ Các lần đầu, đường đổi 20 cống hiến khảo chứng nghề |
| Huyền Cốt Chân Pháp | Luyện thể · Nguyên Anh | nhiệm vụ hướng tu chương phù hợp · NPC sect hoặc Vạn Cấm Lưu Lang lần đầu, đường đổi 20 cống hiến khảo chứng nghề |
| Cổ Diệu Tinh Thể Kinh | Luyện thể · Toái Niết | nhiệm vụ hướng tu chương phù hợp · NPC sect hoặc Đoạn Giới Kiếm Trủng lần đầu, đường đổi 20 cống hiến khảo chứng nghề |
| Tịch Hồn Khế Điển | Hồn · Anh Biến | nhiệm vụ hướng tu chương phù hợp · NPC sect hoặc Táng Lôi Tinh Uyên lần đầu, đường đổi 20 cống hiến khảo chứng nghề |
| Vô Sinh Ngự Hồn Kinh | Hồn · Không Linh | nhiệm vụ hướng tu chương phù hợp · NPC sect hoặc Cổ Diệu Phế Thành lần đầu, đường đổi 20 cống hiến khảo chứng nghề |
| Thiên Văn Cấm Lục | Cấm trận · Vấn Đỉnh | nhiệm vụ hướng tu chương phù hợp · NPC sect hoặc Vô Sinh Mộng Vực lần đầu, đường đổi 20 cống hiến khảo chứng nghề |
| Vạn Giới Cấm Thư | Cấm trận · Không Huyền | nhiệm vụ hướng tu chương phù hợp · NPC sect hoặc Quy Tắc Thiên Cung lần đầu, đường đổi 20 cống hiến khảo chứng nghề |
| Hắc Hà Tự Chủ Kinh | Ma tu · Nguyên Anh | nhiệm vụ hướng tu chương phù hợp · NPC sect hoặc Hắc Hà Khế Ngục lần đầu, đường đổi 20 cống hiến khảo chứng nghề |
| Nghịch Mệnh Ma Đạo Lục | Ma tu · Không Niết | nhiệm vụ hướng tu chương phù hợp · NPC sect hoặc Quy Nguyên Chứng Đài lần đầu, đường đổi 20 cống hiến khảo chứng nghề |

#### Tàng Phong Tâm Quyết

| Kỹ năng | Loại | Điều kiện và tác dụng | Linh lực · hồi chiêu |
| --- | --- | --- | --- |
| Tàng Kiếm Thức | Chủ động | có mục tiêu hợp lệ · 180% A, nhận 1 kiếm ý | 8% linh lực tối đa · 10 giây |
| Lạc Phong Phá | Chủ động | mục tiêu chưa có hiệu ứng bất lợi tương ứng · 160% A, giảm giáp 10%6 s | 10% linh lực tối đa · 14 giây |
| Tam Ấn Quy Kiếm | Chủ động | đủ 3 ấn đúng loại · không dùng khi tài nguyên thiếu · tiêu 3 kiếm ý, gây 380% A · nếu chưa đủ dùng đòn thường | 18% linh lực tối đa · 30 giây |
| Tĩnh Kiếm Hộ Mạch | Chủ động | chủ dưới 60% HP hoặc địch đang niệm tùy tác dụng · khiên 10% H và kháng câm lặng 15%5 s | 12% linh lực tối đa · 24 giây |
| Kiếm Tức Liên Hoàn | Nội tại | sự kiện nội tại · mỗi 3 kỹ năng kiếm khác tên trả 4 linh lực, hồi 12 s | Xem tác dụng nội tại |

#### Đoạn Giới Thiên Kiếm Kinh

| Kỹ năng | Loại | Điều kiện và tác dụng | Linh lực · hồi chiêu |
| --- | --- | --- | --- |
| Đoạn Giới Nhất Tuyến | Chủ động | có mục tiêu hợp lệ · 280% A, thêm 1 kiếm ý khi địch có khiên | 8% linh lực tối đa · 10 giây |
| Hư Kiếm Trảm | Chủ động | mục tiêu chưa có hiệu ứng bất lợi tương ứng · 230% A, xóa giả ảnh thường tối đa 1 | 10% linh lực tối đa · 14 giây |
| Tàn Dạ · Diễn Pháp | Chủ động | đủ 3 ấn đúng loại · không dùng khi tài nguyên thiếu · tiêu 3 kiếm ý,500% A lên một hoặc 300% A lên 3 địch · ảnh chân trời bình minh | 18% linh lực tối đa · 30 giây |
| Vô Phong Định Thế | Chủ động | chủ dưới 60% HP hoặc địch đang niệm tùy tác dụng · giảm 15% sát thương 4 s, đòn kiếm kế thêm 100% A | 12% linh lực tối đa · 24 giây |
| Chấp Kiếm Vô Hồi | Nội tại | sự kiện nội tại · một địch còn trận tăng 8% sát thương gốc kiếm · không cộng dồn | Xem tác dụng nội tại |

#### Ngự Lôi Linh Kinh

| Kỹ năng | Loại | Điều kiện và tác dụng | Linh lực · hồi chiêu |
| --- | --- | --- | --- |
| Dẫn Lôi Tiểu Ấn | Chủ động | có mục tiêu hợp lệ · 170% A,1 điện ấn, tối đa 3 | 8% linh lực tối đa · 10 giây |
| Lôi Trì Khóa Mạch | Chủ động | mục tiêu chưa có hiệu ứng bất lợi tương ứng · 130% A lên 3 địch, chậm 15%4 s | 10% linh lực tối đa · 14 giây |
| Tam Lôi Hội Tụ | Chủ động | đủ 3 ấn đúng loại · không dùng khi tài nguyên thiếu · tiêu 3 điện ấn,400% A và 20 phá thế | 18% linh lực tối đa · 30 giây |
| Định Thân Thuật · Tàn Quyển | Chủ động | boss đang niệm một đòn có thể ngắt, hoặc đối thủ PvP chưa có miễn nhiễm khống chế · giữ địch thường 1 s · boss+20 phá thế · PvP 0.4 s, hồi khống chế chung 8 s | 12% linh lực tối đa · 24 giây |
| Lôi Tức Quy Nguyên | Nội tại | sự kiện nội tại · khi điện ấn đủ 3 hồi 5 linh lực, hồi 14 s | Xem tác dụng nội tại |

#### Cửu Kiếp Lôi Điển

| Kỹ năng | Loại | Điều kiện và tác dụng | Linh lực · hồi chiêu |
| --- | --- | --- | --- |
| Huyền Kiếp Lôi Chỉ | Chủ động | có mục tiêu hợp lệ · 300% A, điện ấn | 8% linh lực tối đa · 10 giây |
| Hô Phong · Diễn Pháp | Chủ động | mục tiêu chưa có hiệu ứng bất lợi tương ứng · 180% A lên 3 địch, giảm chính xác 8%4 s | 10% linh lực tối đa · 14 giây |
| Cửu Lôi Phá Ách | Chủ động | đủ 3 ấn đúng loại · không dùng khi tài nguyên thiếu · tiêu 3 điện ấn,540% A chia 3 lần, ngắt đòn thường | 18% linh lực tối đa · 30 giây |
| Hoán Vũ · Diễn Pháp | Chủ động | chủ dưới 60% HP hoặc địch đang niệm tùy tác dụng · hồi 10% H và thủy ấn cho địch 5 s | 12% linh lực tối đa · 24 giây |
| Kiếp Lôi Tự Chủ | Nội tại | sự kiện nội tại · bị chịu lôi tăng kháng lôi 8%6 s, hồi 16 s | Xem tác dụng nội tại |

#### Huyền Cốt Chân Pháp

| Kỹ năng | Loại | Điều kiện và tác dụng | Linh lực · hồi chiêu |
| --- | --- | --- | --- |
| Ngọc Cốt Chấn | Chủ động | có mục tiêu hợp lệ · 180% A+10 phá thế,1 cương ấn | 8% linh lực tối đa · 10 giây |
| Huyền Cốt Phản Chấn | Chủ động | mục tiêu chưa có hiệu ứng bất lợi tương ứng · giảm 10% sát thương 3 s, phản 140% A lần đầu bị đánh | 10% linh lực tối đa · 14 giây |
| Tam Trụ Băng Quyền | Chủ động | đủ 3 ấn đúng loại · không dùng khi tài nguyên thiếu · tiêu 3 cương ấn,380% A+25 phá thế | 18% linh lực tối đa · 30 giây |
| Bất Động Hộ Tâm | Chủ động | chủ dưới 60% HP hoặc địch đang niệm tùy tác dụng · khiên 12% H 6 s, kháng đẩy 10% | 12% linh lực tối đa · 24 giây |
| Thân Tức Bất Tán | Nội tại | sự kiện nội tại · tạo phá thế và hồi 4% H, hồi 16 s | Xem tác dụng nội tại |

#### Cổ Diệu Tinh Thể Kinh

| Kỹ năng | Loại | Điều kiện và tác dụng | Linh lực · hồi chiêu |
| --- | --- | --- | --- |
| Tinh Thể Phá Nhạc | Chủ động | có mục tiêu hợp lệ · 280% A+15 phá thế | 8% linh lực tối đa · 10 giây |
| Cổ Tượng Trấn Mạch | Chủ động | mục tiêu chưa có hiệu ứng bất lợi tương ứng · giảm 12% sát thương 4 s, nhận 1 cương ấn | 10% linh lực tối đa · 14 giây |
| Cửu Tinh Quyền Ảnh | Chủ động | đủ 3 ấn đúng loại · không dùng khi tài nguyên thiếu · tiêu 3 cương ấn,520% A+35 phá thế · ảnh cổ thể không actor | 18% linh lực tối đa · 30 giây |
| Huyết Mạch Quy Nguyên | Chủ động | chủ dưới 60% HP hoặc địch đang niệm tùy tác dụng · hồi 14% H trong 4 s, không nhân doT | 12% linh lực tối đa · 24 giây |
| Cổ Tâm Kiên Định | Nội tại | sự kiện nội tại · HP dưới 40% tăng kháng khống chế 15%, không bất tử | Xem tác dụng nội tại |

#### Tịch Hồn Khế Điển

| Kỹ năng | Loại | Điều kiện và tác dụng | Linh lực · hồi chiêu |
| --- | --- | --- | --- |
| Tịch Hồn Khế Ấn | Chủ động | có mục tiêu hợp lệ · 160% A,1 hồn ấn 6 s | 8% linh lực tối đa · 10 giây |
| U Hỏa Khấu Hồn | Chủ động | mục tiêu chưa có hiệu ứng bất lợi tương ứng · 40% A mỗi giây × 5, thời gian sát thương định kỳ không tự làm mới vô hạn | 10% linh lực tối đa · 14 giây |
| Tam Khế Tịch Diệt | Chủ động | đủ 3 ấn đúng loại · không dùng khi tài nguyên thiếu · tiêu 3 hồn ấn,400% A, hồi 4 linh lực | 18% linh lực tối đa · 30 giây |
| Tàng Hồn Hộ Chủ | Chủ động | chủ dưới 60% HP hoặc địch đang niệm tùy tác dụng · gỡ 1 suy hồn, khiên 8% H | 12% linh lực tối đa · 24 giây |
| Khế Tức Hồi Lưu | Nội tại | sự kiện nội tại · hồn ấn bị xóa trả 1/2 chi phí linh lực, hồi 15 s · không tự tạo vòng | Xem tác dụng nội tại |

#### Vô Sinh Ngự Hồn Kinh

| Kỹ năng | Loại | Điều kiện và tác dụng | Linh lực · hồi chiêu |
| --- | --- | --- | --- |
| Vô Sinh Hồn Chỉ | Chủ động | có mục tiêu hợp lệ · 280% A, giảm hồi 20%5 s | 8% linh lực tối đa · 10 giây |
| Niệm Ảnh Truy Hồn | Chủ động | mục tiêu chưa có hiệu ứng bất lợi tương ứng · triệu 1 ảnh đánh 2 lần 120% A, không actor/phần thưởng | 10% linh lực tối đa · 14 giây |
| Chấp Niệm Táng Hồn | Chủ động | đủ 3 ấn đúng loại · không dùng khi tài nguyên thiếu · tiêu 3 hồn ấn,560% A, suy công 8%4 s | 18% linh lực tối đa · 30 giây |
| Tĩnh Niệm Hồi Đăng | Chủ động | chủ dưới 60% HP hoặc địch đang niệm tùy tác dụng · Hồi 12% H. Tác dụng liên quan Ma Chướng áp dụng theo mục Ma tu. | 12% linh lực tối đa · 24 giây |
| Tịch Ấn Bất Tán | Nội tại | sự kiện nội tại · lần đầu DOT bị tịnh giữ 1 hồn ấn, hồi 18 s | Xem tác dụng nội tại |

#### Thiên Văn Cấm Lục

| Kỹ năng | Loại | Điều kiện và tác dụng | Linh lực · hồi chiêu |
| --- | --- | --- | --- |
| Thiên Văn Khắc Ấn | Chủ động | có mục tiêu hợp lệ · 150% A, đặt 1 cấm ấn 8 s | 8% linh lực tối đa · 10 giây |
| Phong Môn Khế Tỏa | Chủ động | mục tiêu chưa có hiệu ứng bất lợi tương ứng · 120% A, xóa 1 hiệu ứng có lợi thường | 10% linh lực tối đa · 14 giây |
| Tam Cấm Liên Bạo | Chủ động | đủ 3 ấn đúng loại · không dùng khi tài nguyên thiếu · tiêu 3 ấn,420% A, giảm giáp 10%5 s | 18% linh lực tối đa · 30 giây |
| Định Tâm Trận Giáp | Chủ động | chủ dưới 60% HP hoặc địch đang niệm tùy tác dụng · khiên 12% H, giảm chậm 20%6 s | 12% linh lực tối đa · 24 giây |
| Cấm Tức Tuần Hoàn | Nội tại | sự kiện nội tại · nổ cấm ấn trả 5 linh lực, hồi 15 s | Xem tác dụng nội tại |

#### Vạn Giới Cấm Thư

| Kỹ năng | Loại | Điều kiện và tác dụng | Linh lực · hồi chiêu |
| --- | --- | --- | --- |
| Huyền Giới Lạc Ấn | Chủ động | có mục tiêu hợp lệ · 260% A,1 cấm ấn | 8% linh lực tối đa · 10 giây |
| Lưu Nguyệt · Diễn Pháp | Chủ động | mục tiêu chưa có hiệu ứng bất lợi tương ứng · giảm tốc 10%3 s · chủ giảm một hồi thường 2 s · không sửa đồng hồ idle | 10% linh lực tối đa · 14 giây |
| Vạn Cấm Quy Nhất | Chủ động | đủ 3 ấn đúng loại · không dùng khi tài nguyên thiếu · tiêu 3 ấn,580% A chia 2 nhịp, không nhân mỗi nhịp sát thương định kỳ | 18% linh lực tối đa · 30 giây |
| Giới Môn Hộ Đạo | Chủ động | chủ dưới 60% HP hoặc địch đang niệm tùy tác dụng · ngăn 1 projectile thường, khiên 10% H | 12% linh lực tối đa · 24 giây |
| Tự Luật Cấm Tâm | Nội tại | sự kiện nội tại · không vi phạm luật encounter 15 snhận 1 ấn, hồi 20 s | Xem tác dụng nội tại |

#### Hắc Hà Tự Chủ Kinh

| Kỹ năng | Loại | Điều kiện và tác dụng | Linh lực · hồi chiêu |
| --- | --- | --- | --- |
| Dẫn Sát Khai Khế | Chủ động | có mục tiêu hợp lệ · 190% A, nhận một sát ấn. Tác dụng liên quan Ma Chướng áp dụng theo mục Ma tu. | 8% linh lực tối đa · 10 giây |
| Hắc Hà Hồn Tức | Chủ động | mục tiêu chưa có hiệu ứng bất lợi tương ứng · 160% A, nhận một hồn ấn. Tác dụng liên quan Ma Chướng áp dụng theo mục Ma tu. | 10% linh lực tối đa · 14 giây |
| Nghịch Huyết Bạo | Chủ động | đủ 3 ấn đúng loại ·  không dùng khi tài nguyên thiếu · Tiêu ba sát ấn, gây 430% A và tiêu 3% sinh lực hiện có, giữ sinh lực ít nhất 15% H. Tác dụng liên quan Ma Chướng áp dụng theo mục Ma tu. | 18% linh lực tối đa · 30 giây |
| Tự Chủ Tĩnh Ma | Chủ động | chủ dưới 60% HP hoặc địch đang niệm tùy tác dụng · Tạo khiên 6% H. Tác dụng liên quan Ma Chướng áp dụng theo mục Ma tu. | 12% linh lực tối đa · 24 giây |
| Khế Ma Bất Khuất | Nội tại | sự kiện nội tại · phản phệ kết thúc hồi 4% H, hồi 30 s | Xem tác dụng nội tại |

#### Nghịch Mệnh Ma Đạo Lục

| Kỹ năng | Loại | Điều kiện và tác dụng | Linh lực · hồi chiêu |
| --- | --- | --- | --- |
| Ma Tâm Nghịch Chỉ | Chủ động | có mục tiêu hợp lệ · 300% A, nhận một sát ấn. Tác dụng liên quan Ma Chướng áp dụng theo mục Ma tu. | 8% linh lực tối đa · 10 giây |
| Vạn Khế Truy Ảnh | Chủ động | mục tiêu chưa có hiệu ứng bất lợi tương ứng · 260% A và xóa một hiệu ứng có lợi thường của mục tiêu. Tác dụng liên quan Ma Chướng áp dụng theo mục Ma tu. | 10% linh lực tối đa · 14 giây |
| Nghịch Mệnh Phá Chướng | Chủ động | đủ 3 ấn đúng loại ·  không dùng khi tài nguyên thiếu · Tiêu ba sát ấn, gây 600% A theo giới hạn hồi chiêu tuyệt kỹ. Tác dụng liên quan Ma Chướng áp dụng theo mục Ma tu. | 18% linh lực tối đa · 30 giây |
| Vô Ma Tự Chứng | Chủ động | chủ dưới 60% HP hoặc địch đang niệm tùy tác dụng · Kháng khống chế +15% trong sáu giây. Tác dụng liên quan Ma Chướng áp dụng theo mục Ma tu. | 12% linh lực tối đa · 24 giây |
| Ngự Ma Minh Tâm | Nội tại | sự kiện nội tại · Nội tại gắn với việc vận hành Ma Chướng. Xem quy tắc tại mục Ma tu. | Xem tác dụng nội tại |

#### Nghiên cứu công pháp và kỹ năng

| Mục | Chi tiết |
| --- | --- |
| Cấp nghiên cứu công pháp | Tối đa năm bậc. |
| Công pháp chính | Tăng 6% hiệu quả cơ chế của hướng tu theo hồ sơ. |
| Công pháp phụ | Mỗi bản chỉ áp 2%, tối đa hai công pháp phụ. |
| Học chiêu | Đủ cảnh giới và trả cảm ngộ theo từng chiêu. |
| Kích hoạt nội tại | Theo sự kiện chiến đấu và hồi nội tại ghi trong mô tả. |

#### Chi phí học đủ 60 kỹ năng

| Kỹ năng | Cảnh giới | Cảm ngộ học |
| --- | --- | --- |
| Tàng Kiếm Thức | Nguyên Anh | 80 |
| Lạc Phong Phá | Nguyên Anh | 120 |
| Tam Ấn Quy Kiếm | Nguyên Anh | 240 |
| Tĩnh Kiếm Hộ Mạch | Nguyên Anh | 160 |
| Kiếm Tức Liên Hoàn | Nguyên Anh | 180 |
| Đoạn Giới Nhất Tuyến | Khuy Niết | 160 |
| Hư Kiếm Trảm | Khuy Niết | 240 |
| Tàn Dạ · Diễn Pháp | Khuy Niết | 480 |
| Vô Phong Định Thế | Khuy Niết | 320 |
| Chấp Kiếm Vô Hồi | Khuy Niết | 360 |
| Dẫn Lôi Tiểu Ấn | Hóa Thần | 80 |
| Lôi Trì Khóa Mạch | Hóa Thần | 120 |
| Tam Lôi Hội Tụ | Hóa Thần | 240 |
| Định Thân Thuật · Tàn Quyển | Hóa Thần | 160 |
| Lôi Tức Quy Nguyên | Hóa Thần | 180 |
| Huyền Kiếp Lôi Chỉ | Không Niết | 160 |
| Hô Phong · Diễn Pháp | Không Niết | 240 |
| Cửu Lôi Phá Ách | Không Niết | 480 |
| Hoán Vũ · Diễn Pháp | Không Niết | 320 |
| Kiếp Lôi Tự Chủ | Không Niết | 360 |
| Ngọc Cốt Chấn | Nguyên Anh | 80 |
| Huyền Cốt Phản Chấn | Nguyên Anh | 120 |
| Tam Trụ Băng Quyền | Nguyên Anh | 240 |
| Bất Động Hộ Tâm | Nguyên Anh | 160 |
| Thân Tức Bất Tán | Nguyên Anh | 180 |
| Tinh Thể Phá Nhạc | Toái Niết | 160 |
| Cổ Tượng Trấn Mạch | Toái Niết | 240 |
| Cửu Tinh Quyền Ảnh | Toái Niết | 480 |
| Huyết Mạch Quy Nguyên | Toái Niết | 320 |
| Cổ Tâm Kiên Định | Toái Niết | 360 |
| Tịch Hồn Khế Ấn | Anh Biến | 80 |
| U Hỏa Khấu Hồn | Anh Biến | 120 |
| Tam Khế Tịch Diệt | Anh Biến | 240 |
| Tàng Hồn Hộ Chủ | Anh Biến | 160 |
| Khế Tức Hồi Lưu | Anh Biến | 180 |
| Vô Sinh Hồn Chỉ | Không Linh | 160 |
| Niệm Ảnh Truy Hồn | Không Linh | 240 |
| Chấp Niệm Táng Hồn | Không Linh | 480 |
| Tĩnh Niệm Hồi Đăng | Không Linh | 320 |
| Tịch Ấn Bất Tán | Không Linh | 360 |
| Thiên Văn Khắc Ấn | Vấn Đỉnh | 80 |
| Phong Môn Khế Tỏa | Vấn Đỉnh | 120 |
| Tam Cấm Liên Bạo | Vấn Đỉnh | 240 |
| Định Tâm Trận Giáp | Vấn Đỉnh | 160 |
| Cấm Tức Tuần Hoàn | Vấn Đỉnh | 180 |
| Huyền Giới Lạc Ấn | Không Huyền | 160 |
| Lưu Nguyệt · Diễn Pháp | Không Huyền | 240 |
| Vạn Cấm Quy Nhất | Không Huyền | 480 |
| Giới Môn Hộ Đạo | Không Huyền | 320 |
| Tự Luật Cấm Tâm | Không Huyền | 360 |
| Dẫn Sát Khai Khế | Nguyên Anh | 80 |
| Hắc Hà Hồn Tức | Nguyên Anh | 120 |
| Nghịch Huyết Bạo | Nguyên Anh | 240 |
| Tự Chủ Tĩnh Ma | Nguyên Anh | 160 |
| Khế Ma Bất Khuất | Nguyên Anh | 180 |
| Ma Tâm Nghịch Chỉ | Không Niết | 160 |
| Vạn Khế Truy Ảnh | Không Niết | 240 |
| Nghịch Mệnh Phá Chướng | Không Niết | 480 |
| Vô Ma Tự Chứng | Không Niết | 320 |
| Ngự Ma Minh Tâm | Không Niết | 360 |

Các hệ số, hao linh lực và hồi chiêu trong bảng là số liệu thiết kế. Những thành phần điều tiết Ma Chướng được xác định bởi cơ chế Ma tu đang áp dụng trong mục riêng.

Nguồn: [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 3.3. Kinh mạch và ba đan điền

Trạng thái nguồn: Đặc tả thiết kế.

Sau chương Phá Đan Thành Anh, Khí Hải cấp 1 mở tám chính mạch đầu. Chọn tối đa bốn chính mạch và hai kỳ mạch cộng hưởng để nhận chỉ số. Có thể đổi mạch cộng hưởng miễn phí ngoài trận.

Các hệ số, chi phí, số lượt và điều kiện định lượng trong mục này là số liệu thiết kế được lưu trong hồ sơ dự án.

#### Đan điền

| Lõi | Mốc mở | Điều kiện bổ sung |
| --- | --- | --- |
| Khí Hải | Nguyên Anh | Nhận ngay từ chương đầu |
| Nguyên Phủ | Hóa Thần | 8 mạch đã Thông và 50 cảm ngộ |
| Đạo Cung | Vấn Đỉnh | 12 mạch đã Thông và 100 cảm ngộ |

#### Từ Khai đến Thông và Hợp

| Mạch | Cảnh giới | Tổng tác dụng ở ba nấc |
| --- | --- | --- |
| Tụ Khí | Nguyên Anh | linh lực tối đa +2/+4/+6% |
| Hồi Nguyên | Nguyên Anh | hồi linh lực +2/+4/+6% |
| Huyết Hải | Nguyên Anh | HP +2/+4/+6% |
| Kiên Cốt | Nguyên Anh | phòng ngự +2/+4/+6% |
| Linh Thức | Nguyên Anh | chính xác +1/+2/+3 điểm phần trăm |
| Tật Hành | Nguyên Anh | né +1/+2/+3 điểm phần trăm |
| Phá Chướng | Nguyên Anh | xuyên giáp +1/+2/+3 điểm phần trăm |
| Định Tâm | Nguyên Anh | giảm thời gian câm lặng 3/6/9% |
| Ngự Lôi | Hóa Thần | kháng lôi +2/+4/+6% |
| Hộ Hồn | Hóa Thần | kháng suy hồn +2/+4/+6% |
| Khống Pháp | Hóa Thần | giảm tiêu linh lực 1/2/3% |
| Tịnh Thể | Hóa Thần | hồi phục nhận +2/+4/+6% |
| Nhâm | Hóa Thần | giá trị khiên +2/+4/+6% |
| Đốc | Hóa Thần | hiệu quả đan hồi phục trong trận +2/+4/+6% |
| Xung | Hóa Thần | phá thế +2/+4/+6 mỗi cast, hồi nội tại 8 s |
| Đới | Hóa Thần | giảm sát thương đòn đầu 3/6/9%, hồi nội tại 20 s |
| Âm Kiều | Vấn Đỉnh | kháng DOT +2/+4/+6% |
| Dương Kiều | Vấn Đỉnh | tăng hồi phục trực tiếp +2/+4/+6% |
| Âm Duy | Vấn Đỉnh | thời lượng hiệu ứng có lợi bản thân +0.2/0.4/0.6 s |
| Dương Duy | Vấn Đỉnh | giảm hồi chiêu pháp bảo 1/2/3% |

Mỗi mạch có ba nấc, dùng lần lượt 2, 5, 10 Thông Mạch Đan và 10, 20, 40 tinh chất vùng cùng phí linh thạch. Chỉ số ở mỗi nấc là tổng hiện hành. Mỗi lõi có năm cấp.

#### Phân bố mạch theo đan điền

| Đan điền | Nhóm mở | Điều kiện nghiên cứu tiếp |
| --- | --- | --- |
| Khí Hải | Tụ Khí, Hồi Nguyên, Huyết Hải, Kiên Cốt, Linh Thức, Tật Hành, Phá Chướng, Định Tâm | Nguyên Anh, nhận quyền mở từ Phá Đan Thành Anh. |
| Nguyên Phủ | Ngự Lôi, Hộ Hồn, Khống Pháp, Tịnh Thể cùng Nhâm, Đốc, Xung, Đới | Hóa Thần, tám mạch đã Thông và 50 cảm ngộ. |
| Đạo Cung | Âm Kiều, Dương Kiều, Âm Duy, Dương Duy | Vấn Đỉnh, 12 mạch đã Thông và 100 cảm ngộ. |

#### Chi phí từng nấc kinh mạch

| Nấc | Thông Mạch Dưỡng Ngọc Đan | Tinh chất vùng | Phí theo mức cơ sở |
| --- | --- | --- | --- |
| Khai | 2 | 10 | ×1 |
| Thông | 5 | 20 | ×2 |
| Hợp | 10 | 40 | ×4 |

#### Nâng cấp các lõi đan điền

| Cấp đạt được | Đan thông mạch | Phí theo mức cơ sở |
| --- | --- | --- |
| 1 | Khí Hải miễn phí · Nguyên Phủ và Đạo Cung dùng 5 | Khí Hải miễn phí · hai lõi sau ×1 |
| 2 | 10 | ×2 |
| 3 | 15 | ×3 |
| 4 | 20 | ×4 |
| 5 | 25 | ×5 |

Quyền mở lõi cho phép nghiên cứu mạch. Mỗi mạch phải học Khai rồi Thông rồi Hợp, và chỉ các mạch đang cộng hưởng mới tăng thuộc tính. Trần cộng hưởng là bốn chính mạch và hai kỳ mạch xuyên suốt năm cấp lõi.

Nguồn: [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

## 4. Ngộ Đạo, ý cảnh và bản nguyên

### 4.1. Mười sáu ý cảnh và các nhánh nghiên cứu

Trạng thái nguồn: Đặc tả thiết kế.

Hóa phàm đưa tu sĩ trở lại đời sống bình thường và trao lựa chọn qua những câu chuyện sinh tử, nhân quả, chân giả. Từ Hóa Thần có một ý cảnh chính. Từ Vấn Đỉnh có thể chọn thêm một tiếng vọng với 25% tác dụng gốc.

Các hệ số, chi phí, số lượt và điều kiện định lượng trong mục này là số liệu thiết kế được lưu trong hồ sơ dự án.

Mỗi ý cảnh có sáu nút theo thứ tự Lĩnh ngộ, hai nhánh Diễn pháp Công và Thủ, Tinh nghiên, Thâm ngộ, Chứng cảnh. Trong chiến đấu chỉ áp dụng nhánh đang chọn.

#### Mười sáu cây ý cảnh

| Ý cảnh | Mốc | Cơ chế gốc | Nhánh công / thủ | Chứng cảnh |
| --- | --- | --- | --- | --- |
| Sinh Tử | Hóa Thần | mỗi lần chủ mất hoặc hồi ít nhất 3% H nhận 1 sinh tử ấn, hồi nội 3 s, tối đa 5 | tiêu 3 ấn:đòn kế thêm 160% A / tiêu 3 ấn:khiên 8% H | khi đủ 5 ấn, chọn theo auto:hồi 12% H hoặc đánh 320% A, hồi 25 s |
| Nhân Quả | Hóa Thần | đánh dấu một địch 6 s, lưu 10% sát thương chủ nhận, trần 250% A | tăng trần lưu lên 300% A / trả quả đồng thời hồi 4% H | kết thúc dấu trả tối đa 420% A, hồi 28 s · không ghi lại sát thương phản |
| Chân Giả | Hóa Thần | sau 2 kỹ năng khác nhóm kỹ năng tạo 1 giả ảnh, hồi 12 s | giả ảnh kết thúc thêm 120% A / giả ảnh chặn 1 đòn thường, hệ số không cộng né | giả ảnh tan xóa 1 hiệu ứng bất lợi và đánh 240% A, hồi 30 s |
| Sát Lục | Hóa Thần | mỗi 3 đòn trúng nhận 1 sát ấn, tối đa 5, không đòi giết quái | tiêu 3 ấn tăng bạo kích đòn kế 8 điểm / tiêu 3 ấn giảm sát thương nhận 6% trong 4 s | tiêu 5 ấn vào địch dưới 35% HP thêm 360% A, hồi 28 s · boss luôn có ích |
| Luân Hồi | Anh Biến | dùng 4 kỹ năng khác nhau cho 1 luân ấn, tối đa 2 | luân ấn tăng 10% hệ số kỹ năng kế / luân ấn hồi 5% H | hai ấn làm mới hồi kỹ năng thường tối đa 4 s, hồi 30 s · không reset ultimate |
| Thủ Hộ | Hóa Thần | chặn đòn hoặc khiên vỡ nhận 1 hộ ấn, tối đa 4, hồi 3 s | phản kích sau tiêu ấn thêm 120% A / tiêu 2 ấn tạo khiên 10% H | khi đồng minh tạm xuất hiện chủ nhận khiên 14% H, hồi 35 s · không cần kết hôn |
| Vô Thường | Anh Biến | mỗi khi boss đổi pha nhận 2 vô thường ấn, tối đa 4 | đòn đầu sau pha thêm 140% A / pha mới gỡ 1 chậm hoặc suy hồn | tiêu 4 ấn chọn thích nghi:loại sát thương gần nhất kháng 12% 8 s, hồi 30 s |
| Tịch Diệt | Vấn Đỉnh | DOT hoàn tất đủ thời lượng nhận 1 tịch ấn, tối đa 3 | đòn DOT cuối thêm 80% A / DOT cuối hồi 3% H, hồi 8 s | tiêu 3 ấn giảm hồi phục địch 30% và 240% A, hồi 30 s |
| Bất Khuất | Vấn Đỉnh | bị khống chế nhận 1 kiên ấn, tối đa 3, hồi 5 s | sau thoát khống chế tăng 8% công 4 s / giảm 20% thời lượng khống chế kế | tiêu 3 ấn gỡ 1 khóa kỹ năng, khiên 10% H, hồi 32 s |
| Vong Tình | Vấn Đỉnh | bỏ một hiệu ứng có lợi ngắn qua tự chọn auto nhận 1 tĩnh ấn, hồi 10 s | tiêu ấn tăng xuyên giáp 5 điểm 4 s / tiêu ấn tăng kháng hồn 8%4 s | tiêu 3 ấn xóa 1 hiệu ứng có lợi thường của địch, đánh 280% A, hồi 30 s |
| Hữu Tình | Hóa Thần | chữa chủ/pet hoặc trợ chiến xuất hiện cho 1 tình ấn, hồi 6 s, tối đa 3 | tiêu ấn đòn kế thêm 100% A / tiêu ấn hồi phục thêm 3% H | tiêu 3 ấn hồi 12% H và gỡ 1 hiệu ứng bất lợi, hồi 32 s · NPC/bạn bè tương đương đạo lữ |
| Tự Tại | Khuy Niết | dùng kỹ năng ngoài hai nhóm kỹ năng gần nhất cho 1 tự tại ấn, tối đa 3 | tiêu ấn giảm tiêu linh lực kỹ năng kế 4 điểm phần trăm / tiêu ấn tăng né 4 điểm 4 s | tiêu 3 ấn giảm một hồi thường 3 s và 180% A, hồi 30 s |
| Cô Phong | Khuy Niết | khi chỉ có 1 mục tiêu địch nhận 1 phong ấn mỗi 8 s, tối đa 3 | đơn mục tiêu thêm 8% sát thương gốc kỹ năng kế / mục tiêu đơn gây lên chủ giảm 6%4 s | tiêu 3 ấn đơn kích 380% A, hồi 30 s · khi AoE đổi thành 220% A mỗi 2 địch |
| Chấp Niệm | Tịnh Niết | liên tục chọn cùng mục tiêu 3 kỹ năng cho 1 niệm ấn, tối đa 3 | tiêu ấn chống xóa 1 dấu đã đặt / tiêu ấn giữ 1 hiệu ứng có lợi bản thân thêm 1 s | tiêu 3 ấn đòn kế thêm 340% A, hồi 30 s · đổi mục tiêu không mất nghiên cứu |
| Tín Niệm | Không Niết | hoàn một điều kiện auto đã đăng ký cho 1 tín ấn, hồi 10 s, tối đa 3 | tiêu ấn tăng 12% hệ số kỹ năng chủ kế / tiêu ấn khiên 7% H | tiêu 3 ấn gây 400% A hoặc hồi phục 14% H, hồi 35 s |
| Quy Nhất | Không Huyền | trong 12 s dùng công pháp, pet, pháp bảo cho 1 nhất ấn, hồi 15 s, tối đa 2 | tiêu ấn đòn kế cộng 120% A / tiêu ấn cho 5 linh lực | tiêu 2 ấn làm tổ hợp nguồn đã trang bị thêm 20% hệ số một lần, hồi 40 s |

#### Nấc nghiên cứu và chi phí

| Nấc | Mốc tối thiểu | Cảm ngộ | Ngọc giản | Phí theo mức cơ sở |
| --- | --- | --- | --- | --- |
| Lĩnh ngộ | Hóa Thần | 100 | 2 | ×1 |
| Diễn pháp Công | Anh Biến | 160 | 4 | ×2 |
| Diễn pháp Thủ | Anh Biến | 160 | 4 | ×2 |
| Tinh nghiên | Vấn Đỉnh | 300 | 8 | ×3 |
| Thâm ngộ | Khuy Niết | 600 | 12 | ×5 |
| Chứng cảnh | Không Niết | 1.200 | 20 | ×8 |

Mốc mở thực tế của nút là mốc cao hơn giữa điều kiện riêng của ý cảnh và mốc tối thiểu của nấc. Ví dụ một ý cảnh mở từ Không Huyền sẽ bắt đầu nghiên cứu từ Không Huyền dù nấc Lĩnh ngộ dùng mốc chung Hóa Thần.

Tinh nghiên chỉ cần hoàn một trong hai nhánh Diễn pháp Công hoặc Diễn pháp Thủ. Cả hai nhánh có thể học để đổi ngoài trận, mỗi lúc chọn một nhánh. Tinh nghiên giảm một giây hồi nội tại của nguồn tích ấn, thấp nhất hai giây. Thâm ngộ tăng 10% hệ số của nhánh đang chọn. Tiếng vọng phụ có 25% tác dụng gốc và chưa dùng Chứng cảnh.

Ngộ đạo ngọc giản đổi bằng hai cống hiến tông môn/cuốn, tối đa 20 cuốn/ngày. Nhiệm vụ nghiên cứu cấp hai cuốn/ngày, chương liên quan cấp bốn cuốn lần đầu. Thực hành ý cảnh và Hồi Tưởng cung cấp chứng cho những nhánh đã trải.

Nguồn: [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 4.2. Mười hai bản nguyên và 24 tổ hợp

Trạng thái nguồn: Đặc tả thiết kế.

Khuy Niết mở một bản nguyên chính và một phụ. Chỉ một tổ hợp từ hai bản nguyên đang trang bị có hiệu lực. Phong, Không Gian và Thời Gian là ba chủ đề bản nguyên bổ sung riêng cho game.

Các hệ số, chi phí, số lượt và điều kiện định lượng trong mục này là số liệu thiết kế được lưu trong hồ sơ dự án.

#### Hồ sơ bản nguyên

| Bản nguyên | Điều kiện | Chủ đề | Tác dụng gốc |
| --- | --- | --- | --- |
| Sinh Tử | Khuy Niết | hồi phục chuyển hóa | sau hồi phục tích 10% lượng hồi phục, trần 10% H · tiêu thành khiên hoặc 80% A/10 s |
| Nhân Quả | Khuy Niết | đánh dấu rồi trả theo sự kiện | mục tiêu đánh dấu gây 3 đòn thì nhận 180% A phản hồi, hồi 16 s |
| Chân Giả | Khuy Niết | ảnh và nhận diện | sau giả ảnh tan kỹ năng chủ kế+100% A, hồi 14 s |
| Cấm Chế | Khuy Niết | đặt luật hạn chế hữu hạn | đặt 2 cấm ấn rồi nổ 160% A, kéo hiệu ứng có lợi chủ 1 s, hồi 16 s |
| Sát Lục | Tịnh Niết | áp lực và kết liễu | đánh địch dưới 40% HP thêm 120% A/12 s |
| Lôi | Khuy Niết | dẫn điện, phá nhịp | mỗi 3 đòn lôi nảy 80% A lên 2 mục tiêu, hồi 12 s |
| Hỏa | Khuy Niết | thiêu đốt, chuyển năng lượng | DOT hỏa đủ 4 tick thêm 100% A, hồi 12 s |
| Thủy | Khuy Niết | giảm tốc và hồi phục | sau giảm tốc hồi 4% H, hồi 14 s |
| Thổ | Khuy Niết | giữ thế, phòng hộ | bị 3 đòn nhận khiên 6% H, hồi 14 s |
| Phong | Tịnh Niết | chuyển nhịp kỹ năng | dùng 3 kỹ năng khác tên hồi 6 linh lực, hồi 14 s |
| Không Gian | Không Niết | neo vị trí, sai lệch projectile | ngăn 1 projectile thường và 80% A phản, hồi 22 s |
| Thời Gian | Không Linh | nhịp trong mô phỏng trận | sau 20 s giảm hồi kỹ năng thường đang hồi 2 s, hồi 20 s · không sửa thời gian của máy chủ |

#### Hai mươi bốn tổ hợp

| Tên tổ hợp | Cặp bản nguyên | Điều kiện · chứng riêng | Tác dụng |
| --- | --- | --- | --- |
| Nhân Quả Luân Hồi | Sinh Tử, Nhân Quả | Toái Niết · nút 3 · chứng 2 kết quả trong chương Hóa phàm | khi dấu Nhân Quả trả, sử dụng danh sách rơi Sinh Tử cho khiên 8% H · hồi 24 s |
| Sinh Hỏa Tương Tức | Sinh Tử, Hỏa | Toái Niết · nút 3 · hoànD 02 không NPC ngã | DOT hỏa cuối hồi 5% H · hồi 16 s |
| Tịnh Thủy Hồi Sinh | Sinh Tử, Thủy | Toái Niết · nút 3 · giữ cây thuốc trong chương 2 | hồi phục trực tiếp tạo khiên 6% H · hồi 18 s |
| Sát Sinh Tương Chuyển | Sinh Tử, Sát Lục | Toái Niết · nút 3 · giải ơn khế ở U Đăng Cổ Các | địch dưới 35% HP nhận thêm 220% A · chủ hồi 4% H · hồi 24 s |
| Truy Ảnh Tầm Nhân | Nhân Quả, Chân Giả | Toái Niết · nút 3 · phá hình giả ở Vô Sinh Mộng Vực | đòn địch phá giả ảnh kích dấu Nhân Quả 120% A · hồi 20 s |
| Sát Nghiệp Hồi Báo | Nhân Quả, Sát Lục | Toái Niết · nút 3 · qua nhiệm vụ Sát Tâm không chạm 90 chướng | nhận 3 đòn trong dấu, đòn phản thêm 160% A · hồi 22 s |
| Niên Luân Nghiệp | Nhân Quả, Thời Gian | Không Linh · nút 5 · chứng nhịp thời gian Quy Tắc Thiên Cung | ghi 4 s, kết thúc giảm hồi thường 2 s, không reset dấu · hồi 28 s |
| Hư Giới Ảnh | Chân Giả, Không Gian | Không Niết · nút 3 · vượt 4 neo khu săn 8 | né 1 projectile bằng ảnh, đòn chủ kế+180% A · hồi 26 s |
| Lưỡng Nghi Cấm | Chân Giả, Cấm Chế | Toái Niết · nút 3 · giải 3 chuỗi cấm Vạn Cấm Lưu Lang | giả ảnh tan tan thêm 1 cấm ấn, tối đa 1/18 s |
| Mộng Tuế | Chân Giả, Thời Gian | Không Linh · nút 5 · đánh boss Vô Sinh Mộng Vực bằng 3 nhóm kỹ năng | ảnh ghi 1 kỹ năng thường, phát lại 35% sát thương gốc, tối đa 180% A · hồi 28 s |
| Thiên Lôi Cấm Vực | Cấm Chế, Lôi | Toái Niết · nút 3 · vượtD 07 đúng 3 nhịp | cấm ấn nổ thêm 100% A lôi và 10 phá thế · hồi 18 s |
| Sơn Hà Cấm | Cấm Chế, Thổ | Toái Niết · nút 3 · giữ cổ trụ chương Cổ Thần 4 | khiên Thổ hết tự nhiên đặt 1 ấn, lần trận nổ kế+120% A · hồi 22 s |
| Tỏa Giới | Cấm Chế, Không Gian | Không Niết · nút 3 · khóa vết giới Quy Tắc Thiên Cung | xóa 1 hiệu ứng có lợi thường khi địch projectile bị chặn · hồi 26 s |
| Kiếp Sát Lôi | Sát Lục, Lôi | Toái Niết · nút 3 · phá thếToái Giới Thiết Ngưu | đánh địch dưới 40% HP bằng lôi nổ 220% A · hồi 22 s |
| Sát Hỏa | Sát Lục, Hỏa | Toái Niết · nút 3 · vượt thử kiềm ma Hóa Thần | mỗi 4 mỗi nhịp hỏa vào địch có dấu sát thêm 130% A · hồi 18 s |
| Dẫn Lôi Huyền Thủy | Lôi, Thủy | Toái Niết · nút 3 · phá thủy trụ Lôi Trì Phong Ấn | địch đang chậm bị lôi nảy 160% A lên 2 địch · hồi 20 s |
| Phong Lôi | Lôi, Phong | Toái Niết · nút 3 · vượt cầu gió khu săn 5 | sau 3 nhóm kỹ năng khác nhau, lôi kế giảm tiêu linh lực 5 điểm và thêm 120% A · hồi 20 s |
| Dung Nham Trấn | Hỏa, Thổ | Toái Niết · nút 3 · hộ lò khu săn 6 | đốt xong một nhịp tạo khiên 6% H · hồi 18 s |
| Liệt Diễm Hỏa Vũ | Hỏa, Phong | Toái Niết · nút 3 · đánhD 07 không roll thay hướng tu | hỏa DOT kết thúc đánh mục tiêu khác 140% A · hồi 18 s |
| Trấn Hải | Thủy, Thổ | Toái Niết · nút 3 · hoàn áp suất khu săn 7 | khiên Thổ vỡ làm chậm 15%3 s, hồi 3% H · hồi 20 s |
| Ngưng Triều | Thủy, Thời Gian | Không Linh · nút 5 · qua khảo nghiệm 4 của Ngũ suy | giảm tốc độ địch 10%3 s, sau đó trả 4 linh lực · hồi 26 s |
| Phong Giới Thạch | Thổ, Không Gian | Không Niết · nút 3 · giữ 4 neo Không Niết | chặn projectile tạo khiên 8% H · hồi 24 s |
| Xuyên Vực | Phong, Không Gian | Không Niết · nút 3 · hoàn nhánh Tự Tại chương 7 | sau 3 kỹ năng khác nhóm kỹ năng, đòn kế xuyên giáp 8 điểm · hồi 24 s |
| Sát Na Giới | Không Gian, Thời Gian | Không Linh · nút 5 · hoàn Huyền Kiếp thứ 9 | đặt dấu 3 s, trìhoãn 20% sát thương đến cuối 3 s, tổng không giảm · đổi lại ghi 180% A phản · hồi 35 s |

Cây bản nguyên có năm nấc Nguyên chủng, Nguyên lưu, Nguyên tướng, Chân nguyên và Hợp nguyên. Tổ hợp thông thường dùng 30 mảnh mỗi bên, 300 cảm ngộ và phí. Loại có Thời Gian dùng 50 mảnh mỗi bên và 600 cảm ngộ.

#### Nấc bản nguyên và chi phí

| Nấc | Mốc tối thiểu | Mảnh cùng loại | Cảm ngộ | Phí theo mức cơ sở | Tổng hiệu lực |
| --- | --- | --- | --- | --- | --- |
| Nguyên chủng | Khuy Niết | 20 | 200 | ×2 | ×1,00 |
| Nguyên lưu | Tịnh Niết | 40 | 400 | ×4 | ×1,05 |
| Nguyên tướng | Toái Niết | 70 | 700 | ×6 | ×1,10 |
| Chân nguyên | Không Niết | 110 | 1.100 | ×9 | ×1,15 |
| Hợp nguyên | Không Linh | 160 | 1.600 | ×12 | ×1,20 |

#### Nguồn mảnh bản nguyên

| Hoạt động | Phần thưởng thiết kế |
| --- | --- |
| Chương liên quan | Mười mảnh. |
| Thử đạo tuần | 20 mảnh chọn loại. |
| Khảo chứng Khuy Niết | Ba mảnh/ngày. |
| Công vụ nghiên cứu | Hai mảnh/ngày. |
| Cửa bí cảnh phù hợp | Năm ấn đổi một mảnh chọn loại. |
| Mốc 300 điểm boss chung | Có thể chọn năm mảnh thay một phần quà tương đương. |

Tổ hợp thường cần cả hai bản nguyên đạt Nguyên tướng và đủ chứng riêng trong bảng. Tổ hợp có Thời Gian cần Hợp nguyên. Nâng nấc tăng tổng hiệu lực theo hệ số của nấc đó. Thời Gian tác động lên nhịp kỹ năng trong trận. Thời gian nhiệm vụ ngày, giờ nhận thưởng và giờ kết thúc hoạt động được tính riêng.

#### Phí nghiên cứu tổ hợp

| Nhóm | Mảnh mỗi bản nguyên | Cảm ngộ | Phí theo mức cơ sở |
| --- | --- | --- | --- |
| Tổ hợp thường | 30 | 300 | ×4 |
| Tổ hợp có Thời Gian | 50 | 600 | ×8 |

Nguồn: [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

## 5. Ma Tu, Luyện Thể và Cổ Thần

### 5.1. Ma Tu, Luyện Sát Khí, Luyện Thể và Cổ Thần

Trạng thái nguồn: Quy định và thông báo dự án.

Các nhánh này có tài nguyên và mục tiêu phát triển riêng. Quy tắc vận dụng dưới đây dựa trên quyết định ngày 10–11/11/2026; các bảng kỹ năng và thử luyện chi tiết nằm ở các mục tiếp theo.

#### Quy tắc được nêu trong tháng 11

| Hệ thống | Nội dung | Ngày |
| --- | --- | --- |
| Ma Tu / Ma Chướng | Farm càng lâu càng cần bổ sung Ma Chướng để giữ mức sát thương mạnh; quy tắc duy trì này cũng áp dụng trong PvP. | 10/11/2026 |
| Hiển thị Ma Chướng | Giao diện cần cho thấy quan hệ giữa lượng Ma Chướng và sát thương. Biểu tượng đầu lâu đỏ–đen nhận diện trạng thái nhiễm chướng khí. | 10–11/11/2026 |
| Luyện Sát Khí | Nằm trong tab Ma Tu, tối đa 4 lần theo nội dung cập nhật. Nguồn chưa xác nhận đây là hạn mức ngày, chu kỳ hay tổng lượt. | 11/11/2026 |
| Luyện Thể | Hướng tu thiên về sinh lực, hộ thể, phản kích; nội dung cập nhật nêu kỹ năng cộng theo phần trăm Máu. Chưa có hệ số phần trăm mới được chốt trong thông báo. | 11/11/2026 |
| Cổ Thần | Theo dõi sao và các chương thử luyện riêng. Có nội dung cập nhật giao diện cùng tab Ma Tu. | 11/11/2026 |
| Công pháp Đạp Thiên | Phạm vi công pháp Đạp Thiên được nêu cho tất cả môn phái. | 11/11/2026 |

Nguồn đã xác nhận vai trò duy trì sát thương của Ma Chướng, nhưng chưa chốt công thức hệ số, trần tài nguyên, phí mỗi trận hoặc nhịp hồi. Wiki không gán các con số thử nghiệm cho quy tắc này.

Trong đặc tả Thiên Nghịch Châu, các hiệu ứng tăng mana, hồi phục và giảm sát thương không tạo Ma Chướng, không giảm phí nhiên liệu Ma Tu và không thay tiến độ sao Cổ Thần.

Nguồn: [CTX-11B](#ctx-11b-ma-tu-chợ-và-trợ-chiến-pvp), [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch), [SRC-12](#src-12-đặc-tả-ngũ-hành-linh-căn--thiên-nghịch-châu).

[Về mục lục](#mục-lục)

### 5.2. Ma tu và chín sao Cổ Thần

Trạng thái nguồn: Đặc tả thiết kế.

Ma tu thay cách vận hành công pháp trên cùng hệ cảnh giới. Cổ Thần là đường luyện thể song song, có tiến độ tôi cốt, cổ huyết và tinh văn riêng.

Các hệ số, chi phí, số lượt và điều kiện định lượng trong mục này là số liệu thiết kế được lưu trong hồ sơ dự án.

Từ Nguyên Anh, gặp Mặc Nghiên trong Bên Kia Hắc Hà để tìm hiểu Ma tu. Chọn một trong ba nhánh chính và có thể đổi ở Tĩnh Thất sau 24 giờ. Bốn nấc chung lần lượt là Kết Khế, Dẫn Sát, Tự Chủ, Ngự Ma.

#### Ba nhánh Ma tu

| Nhánh | Lối đánh |
| --- | --- |
| Sát Tâm | Dồn sát thương và sát ấn |
| Hồn Khế | Hồn ấn, truy kích và hoàn linh lực |
| Nghịch Thể | Dùng sinh lực để đổi sức chống đỡ và sức tấn công |

Bế quan luyện thể dùng hoạt động chính để tích một điểm tôi cốt mỗi 10 phút. Mỗi sao trải qua Bì, Cốt, Huyết, Thần. Chỉ trang bị ba phù văn và cộng hưởng tối đa ba sao. Ba đại khảo nghiệm chia bảy kiếp trước các mốc 7, 8, 9 sao. Trượt khảo nghiệm cam kết cuối sao làm mất 10% tôi cốt chưa khóa.

#### Chín chương cổ thể

| Sao · chương | Cảnh giới · địa điểm | Cổ huyết / tôi cốt | Boss và cách vượt |
| --- | --- | --- | --- |
| 1 · Dấu Chân Trong Đá | Nguyên Anh · Bạch Cốt Cổ Nguyên | 40 / 20 | Thạch Cốt Dẫn Linh · phá giáp tay trái trước 3 nhịp nện |
| 2 · Mạch Máu Dưới Núi | Hóa Thần · Huyết Mạch Địa Cung | 80 / 40 | Huyết Mạch Khôi Vương · chặn hút máu lúc 45 s, giữ trụ chữa trị trên 30% HP |
| 3 · Tinh Văn Trên Trán | Anh Biến · Tinh Cốt Tế Đài | 140 / 70 | Tam Ấn Cổ Vệ · không đập bia đúng · phá bia giả khi phát sáng |
| 4 · Bàn Tay Chống Trời | Vấn Đỉnh · Thiên Trụ Đoạn Khẩu | 220 / 110 | Thiên Trụ Chấp Tượng · giữ chống đỡ 6 s sau mỗi lần phá tư thế, không đốt sát thương vô hạn |
| 5 · Dư Âm Cổ Chiến | Tịnh Niết · Vạn Cốt Tinh Hà | 340 / 170 | Vạn Cốt Chiến Hồn · đánh ba mục tiêu có thứ tự · giết mục tiêu sai tăng một đợt phòng thủ |
| 6 · Huyết Nhục Và Ý Chí | Toái Niết · Lục Tinh Huyết Hải | 500 / 250 | Lục Tinh Phản Ảnh · một pha vô hiệu hút máu · một pha cấm khiên · phải đổi nhịp auto |
| 7 · Hai Kiếp Trên Cầu Sao | Không Niết · Đoạn Tinh Kiếp Kiều | 720 / 360 | Kiếp Kiều Cổ Chủ · hai khảo nghiệm khác tài nguyên · thắng boss sau khi qua cả hai |
| 8 · Lời Thệ Không Chủ | Không Huyền · Cổ Khung Vô Tự Điện | 1000 / 500 | Vô Tự Cổ Hoàng Ảnh · xóa 1 loại hiệu ứng có lợi mỗi 15 s · chứng minh hướng tu không lệ thuộc 1 kích hoạt |
| 9 · Tự Chứng Cổ Đạo | Không Kiếp · Cửu Tinh Quy Nguyên Đài | 1400 / 700 | Cửu Tinh Tàn Nguyện · boss chỉ bị phá thế khi làm đúng mục tiêu pha · không nhận win bằng lực chiến |

#### Tiến trình học nhánh Ma tu

| Nấc | Mốc cảnh giới | Cảm ngộ | Ma tâm chứng | Phí theo mức cơ sở |
| --- | --- | --- | --- | --- |
| Kết Khế | Nguyên Anh | 100 | 1 | ×1 |
| Dẫn Sát | Hóa Thần | 300 | 3 | ×2 |
| Tự Chủ | Vấn Đỉnh | 800 | 6 | ×4 |
| Ngự Ma | Khuy Niết | 1.600 | 10 | ×8 |

Cổ Thần có ba yếu tố cần theo dõi. Tôi cốt là tiến độ luyện thể, cổ huyết là vật liệu nuôi thân, tinh văn là các dấu sao đã chứng nhận. Sau Nguyên Anh, người chơi vào chương đầu Dấu Chân Trong Đá để nhận nhiệm vụ, luyện tập và kiếm vật liệu. Chương tiếp theo cần sao trước cùng cảnh giới ghi trong bảng.

Vượt cốt truyện một sao cấp chứng khảo nghiệm. Nghi lễ lên sao chỉ hoàn tất sau khi đủ chứng, cổ huyết và tôi cốt. Chi phí của sao được chia qua Bì 20%, Cốt 25%, Huyết 25%, Thần 30%, phần dư làm tròn dồn về bậc cuối.

#### Cộng hưởng cổ thể và kiếp luyện thể

| Nội dung | Quy tắc |
| --- | --- |
| Hiệu quả một sao cộng hưởng | Chọn +2% sinh lực tối đa hoặc +2% công quyền theo ngân sách thiết kế. |
| Giới hạn cộng hưởng | Tối đa ba sao và ba phù văn đang dùng. Các sao tiếp theo mở truyện, hình thái và lựa chọn. |
| Trước bảy sao | Vượt kiếp luyện thể 1–2. |
| Trước tám sao | Vượt kiếp luyện thể 3–4. |
| Trước chín sao | Vượt kiếp luyện thể 5–7. |
| Bế quan luyện thể | Một điểm tôi cốt mỗi chu kỳ 10 phút, trong trần ngoại tuyến dùng chung. |

Các cổ chủ cao tầng xuất hiện dưới dạng ký ức, khôi hoặc tàn ảnh trong chương khảo nghiệm. Số sao cổ thể và cảnh giới pháp tu là hai yêu cầu mở nội dung riêng trong game.

Nguồn: [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

## 6. Trang bị, nguyên liệu và chế tạo

### 6.1. 100 trang bị và mười bộ

Trạng thái nguồn: Đặc tả thiết kế.

Tám mươi món hợp thành mười bộ, mỗi bộ tám vị trí. Hai mươi món còn lại có hiệu ứng đặc trưng. Mốc cường hóa tối đa trong thiết kế tăng theo tiến trình.

Các hệ số, chi phí, số lượt và điều kiện định lượng trong mục này là số liệu thiết kế được lưu trong hồ sơ dự án.

Trúc Cơ mở đến +5, Nguyên Anh đến +10, Khuy Niết đến +15, Không Niết đến +20. Mỗi cấp thêm 4% chỉ số chính gốc. Ở +20, chỉ số chính bằng 180% giá trị gốc. Chuyển cường hóa yêu cầu hai món cùng vị trí và cùng bậc, món đích đang +0. Mức phí bằng 5% tổng phí tích lũy của phần cấp chuyển. Phân giải trả 70% tinh luyện đã nạp.

#### Hiệu ứng khi mặc đủ món

| Bộ | Hướng tu | Mốc 2, 4 và 6 món |
| --- | --- | --- |
| Tàng Phong | Kiếm | 2 món: +6% sát thương kiếm · 4: đánh địch giảm giáp nhận 1 kiếm ý/8 s · 6: tiêu 3 kiếm ý tăng 20% hệ số đòn kiếm kế, hồi nội 12 s |
| Thừa Lôi | Lôi | 2: +6% sát thương lôi · 4: mỗi 3 lần gây điện hồi 4 linh lực/10 s · 6: ngắt niệm thành công thêm 160% A lên 1 địch, hồi nội 16 s |
| Huyền Cốt | Luyện thể | 2: HP+6% · 4: khiên vỡ cho 12 phá thế đòn kế/12 s · 6: đỡ đòn tích 3 cốt ấn, quyền kế+180% A, hồi nội 18 s |
| Tịch Hồn | Hồn | 2: +6% sát thương hồn · 4: đủ 3 hồn ấn hồi 5 linh lực/10 s · 6: tiêu ấn xóa 1 hiệu ứng có lợi thường, hồi nội 20 s |
| Thiên Văn | Cấm trận | 2: thời lượng ấn+1 s · 4: trận đủ 2 dấu tăng 8% khiên/15 s · 6: nổ 3 dấu thêm 200% A, hồi nội 20 s |
| Đoạn Giới | Kiếm | 2: xuyên giáp+5 điểm · 4: phá khiên cho 2 kiếm ý/12 s · 6: tuyệt kiếm bỏ qua 10% phòng ngự hiện hữu, hồi nội 24 s, không true sát thương |
| Táng Lôi | Lôi | 2: +8% sát thương lôi · 4: chống phản điện 8% · 6: sau 3 đòn lôi cùng địch tạo lôi ấn nổ 220% A/20 s |
| Cổ Diệu | Luyện thể | 2: HP+8% · 4: phá thế+10 mỗi quyền/10 s · 6: Cổ Thần hoặc thuần thể cùng kích hoạt khiên 12% H/25 s sau phá tư thế |
| Vô Sinh | Hồn | 2: sát thương DOT hồn+8% · 4: refresh ấn không xóa phần tick đã tích · 6: hết 6 s suy hồn gây 240% A/22 s |
| Quy Tắc | Cấm trận | 2: hiệu ứng có lợi trận+1 s · 4: giải cấm hồi 6 linh lực/12 s · 6: đổi cấu trúc trận tạo khiên 10% H và 180% A, hồi nội 25 s |

#### Tàng Phong

| Trang bị | Vị trí · phẩm · cảnh giới | Chỉ số chính · chỉ số phụ hoặc tác dụng | Nguồn kiếm |
| --- | --- | --- | --- |
| Tàng Phong Kiếm | Vũ khí · Huyền · Nguyên Anh | công phù hợp hướng tu · bạo kích +2 điểm · chính xác +2 điểm | Mộ Đan Tàn Ảnh · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Tàng Phong Pháp y | Pháp y · Huyền · Nguyên Anh | HP · kháng hướng tu đối trọng +4% · hồi phục nhận +3% | Mộ Đan Tàn Ảnh · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Tàng Phong Quan | Đầu · Huyền · Nguyên Anh | phòng ngự · kháng khống chế +4% · HP phụ +3% | Mộ Đan Tàn Ảnh · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Tàng Phong Hộ oản | Hộ oản · Huyền · Nguyên Anh | công phù hợp hướng tu · xuyên giáp +2 điểm · hồi linh lực +3% | Mộ Đan Tàn Ảnh · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Tàng Phong Đai | Đai · Huyền · Nguyên Anh | HP · kháng DOT +4% · linh lực tối đa +4% | Mộ Đan Tàn Ảnh · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Tàng Phong Ngoa | Giày · Huyền · Nguyên Anh | phòng ngự · né +2 điểm · kháng chậm +5% | Mộ Đan Tàn Ảnh · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Tàng Phong Giới | Nhẫn · Huyền · Nguyên Anh | công phù hợp hướng tu · giảm tiêu linh lực +2% · bạo kích +2 điểm | Mộ Đan Tàn Ảnh · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Tàng Phong Bội | Ngọc bội · Huyền · Nguyên Anh | HP · giá trị khiên +3% · kháng hồn +4% | Mộ Đan Tàn Ảnh · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |

#### Thừa Lôi

| Trang bị | Vị trí · phẩm · cảnh giới | Chỉ số chính · chỉ số phụ hoặc tác dụng | Nguồn kiếm |
| --- | --- | --- | --- |
| Thừa Lôi Trượng | Vũ khí · Địa · Hóa Thần | công phù hợp hướng tu · bạo kích +2 điểm · chính xác +2 điểm | Lôi Trì Phong Ấn · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Thừa Lôi Pháp y | Pháp y · Địa · Hóa Thần | HP · kháng hướng tu đối trọng +4% · hồi phục nhận +3% | Lôi Trì Phong Ấn · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Thừa Lôi Quan | Đầu · Địa · Hóa Thần | phòng ngự · kháng khống chế +4% · HP phụ +3% | Lôi Trì Phong Ấn · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Thừa Lôi Hộ oản | Hộ oản · Địa · Hóa Thần | công phù hợp hướng tu · xuyên giáp +2 điểm · hồi linh lực +3% | Lôi Trì Phong Ấn · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Thừa Lôi Đai | Đai · Địa · Hóa Thần | HP · kháng DOT +4% · linh lực tối đa +4% | Lôi Trì Phong Ấn · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Thừa Lôi Ngoa | Giày · Địa · Hóa Thần | phòng ngự · né +2 điểm · kháng chậm +5% | Lôi Trì Phong Ấn · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Thừa Lôi Giới | Nhẫn · Địa · Hóa Thần | công phù hợp hướng tu · giảm tiêu linh lực +2% · bạo kích +2 điểm | Lôi Trì Phong Ấn · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Thừa Lôi Bội | Ngọc bội · Địa · Hóa Thần | HP · giá trị khiên +3% · kháng hồn +4% | Lôi Trì Phong Ấn · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |

#### Huyền Cốt

| Trang bị | Vị trí · phẩm · cảnh giới | Chỉ số chính · chỉ số phụ hoặc tác dụng | Nguồn kiếm |
| --- | --- | --- | --- |
| Huyền Cốt Quyền Sáo | Vũ khí · Huyền · Nguyên Anh | công phù hợp hướng tu · bạo kích +2 điểm · chính xác +2 điểm | Huyền Cốt Động · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Huyền Cốt Pháp y | Pháp y · Huyền · Nguyên Anh | HP · kháng hướng tu đối trọng +4% · hồi phục nhận +3% | Huyền Cốt Động · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Huyền Cốt Quan | Đầu · Huyền · Nguyên Anh | phòng ngự · kháng khống chế +4% · HP phụ +3% | Huyền Cốt Động · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Huyền Cốt Hộ oản | Hộ oản · Huyền · Nguyên Anh | công phù hợp hướng tu · xuyên giáp +2 điểm · hồi linh lực +3% | Huyền Cốt Động · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Huyền Cốt Đai | Đai · Huyền · Nguyên Anh | HP · kháng DOT +4% · linh lực tối đa +4% | Huyền Cốt Động · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Huyền Cốt Ngoa | Giày · Huyền · Nguyên Anh | phòng ngự · né +2 điểm · kháng chậm +5% | Huyền Cốt Động · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Huyền Cốt Giới | Nhẫn · Huyền · Nguyên Anh | công phù hợp hướng tu · giảm tiêu linh lực +2% · bạo kích +2 điểm | Huyền Cốt Động · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Huyền Cốt Bội | Ngọc bội · Huyền · Nguyên Anh | HP · giá trị khiên +3% · kháng hồn +4% | Huyền Cốt Động · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |

#### Tịch Hồn

| Trang bị | Vị trí · phẩm · cảnh giới | Chỉ số chính · chỉ số phụ hoặc tác dụng | Nguồn kiếm |
| --- | --- | --- | --- |
| Tịch Hồn Phiên | Vũ khí · Địa · Anh Biến | công phù hợp hướng tu · bạo kích +2 điểm · chính xác +2 điểm | U Đăng Cổ Các · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Tịch Hồn Pháp y | Pháp y · Địa · Anh Biến | HP · kháng hướng tu đối trọng +4% · hồi phục nhận +3% | U Đăng Cổ Các · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Tịch Hồn Quan | Đầu · Địa · Anh Biến | phòng ngự · kháng khống chế +4% · HP phụ +3% | U Đăng Cổ Các · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Tịch Hồn Hộ oản | Hộ oản · Địa · Anh Biến | công phù hợp hướng tu · xuyên giáp +2 điểm · hồi linh lực +3% | U Đăng Cổ Các · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Tịch Hồn Đai | Đai · Địa · Anh Biến | HP · kháng DOT +4% · linh lực tối đa +4% | U Đăng Cổ Các · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Tịch Hồn Ngoa | Giày · Địa · Anh Biến | phòng ngự · né +2 điểm · kháng chậm +5% | U Đăng Cổ Các · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Tịch Hồn Giới | Nhẫn · Địa · Anh Biến | công phù hợp hướng tu · giảm tiêu linh lực +2% · bạo kích +2 điểm | U Đăng Cổ Các · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Tịch Hồn Bội | Ngọc bội · Địa · Anh Biến | HP · giá trị khiên +3% · kháng hồn +4% | U Đăng Cổ Các · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |

#### Thiên Văn

| Trang bị | Vị trí · phẩm · cảnh giới | Chỉ số chính · chỉ số phụ hoặc tác dụng | Nguồn kiếm |
| --- | --- | --- | --- |
| Thiên Văn Trận Bàn | Vũ khí · Thiên · Vấn Đỉnh | công phù hợp hướng tu · bạo kích +2 điểm · chính xác +2 điểm | Vạn Cấm Lưu Lang · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Thiên Văn Pháp y | Pháp y · Thiên · Vấn Đỉnh | HP · kháng hướng tu đối trọng +4% · hồi phục nhận +3% | Vạn Cấm Lưu Lang · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Thiên Văn Quan | Đầu · Thiên · Vấn Đỉnh | phòng ngự · kháng khống chế +4% · HP phụ +3% | Vạn Cấm Lưu Lang · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Thiên Văn Hộ oản | Hộ oản · Thiên · Vấn Đỉnh | công phù hợp hướng tu · xuyên giáp +2 điểm · hồi linh lực +3% | Vạn Cấm Lưu Lang · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Thiên Văn Đai | Đai · Thiên · Vấn Đỉnh | HP · kháng DOT +4% · linh lực tối đa +4% | Vạn Cấm Lưu Lang · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Thiên Văn Ngoa | Giày · Thiên · Vấn Đỉnh | phòng ngự · né +2 điểm · kháng chậm +5% | Vạn Cấm Lưu Lang · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Thiên Văn Giới | Nhẫn · Thiên · Vấn Đỉnh | công phù hợp hướng tu · giảm tiêu linh lực +2% · bạo kích +2 điểm | Vạn Cấm Lưu Lang · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Thiên Văn Bội | Ngọc bội · Thiên · Vấn Đỉnh | HP · giá trị khiên +3% · kháng hồn +4% | Vạn Cấm Lưu Lang · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |

#### Đoạn Giới

| Trang bị | Vị trí · phẩm · cảnh giới | Chỉ số chính · chỉ số phụ hoặc tác dụng | Nguồn kiếm |
| --- | --- | --- | --- |
| Đoạn Giới Kiếm | Vũ khí · Thiên · Khuy Niết | công phù hợp hướng tu · bạo kích +2 điểm · chính xác +2 điểm | Đoạn Giới Kiếm Trủng · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Đoạn Giới Pháp y | Pháp y · Thiên · Khuy Niết | HP · kháng hướng tu đối trọng +4% · hồi phục nhận +3% | Đoạn Giới Kiếm Trủng · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Đoạn Giới Quan | Đầu · Thiên · Khuy Niết | phòng ngự · kháng khống chế +4% · HP phụ +3% | Đoạn Giới Kiếm Trủng · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Đoạn Giới Hộ oản | Hộ oản · Thiên · Khuy Niết | công phù hợp hướng tu · xuyên giáp +2 điểm · hồi linh lực +3% | Đoạn Giới Kiếm Trủng · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Đoạn Giới Đai | Đai · Thiên · Khuy Niết | HP · kháng DOT +4% · linh lực tối đa +4% | Đoạn Giới Kiếm Trủng · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Đoạn Giới Ngoa | Giày · Thiên · Khuy Niết | phòng ngự · né +2 điểm · kháng chậm +5% | Đoạn Giới Kiếm Trủng · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Đoạn Giới Giới | Nhẫn · Thiên · Khuy Niết | công phù hợp hướng tu · giảm tiêu linh lực +2% · bạo kích +2 điểm | Đoạn Giới Kiếm Trủng · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Đoạn Giới Bội | Ngọc bội · Thiên · Khuy Niết | HP · giá trị khiên +3% · kháng hồn +4% | Đoạn Giới Kiếm Trủng · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |

#### Táng Lôi

| Trang bị | Vị trí · phẩm · cảnh giới | Chỉ số chính · chỉ số phụ hoặc tác dụng | Nguồn kiếm |
| --- | --- | --- | --- |
| Táng Lôi Chùy | Vũ khí · Tiên · Toái Niết | công phù hợp hướng tu · bạo kích +2 điểm · chính xác +2 điểm | Táng Lôi Tinh Uyên · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Táng Lôi Pháp y | Pháp y · Tiên · Toái Niết | HP · kháng hướng tu đối trọng +4% · hồi phục nhận +3% | Táng Lôi Tinh Uyên · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Táng Lôi Quan | Đầu · Tiên · Toái Niết | phòng ngự · kháng khống chế +4% · HP phụ +3% | Táng Lôi Tinh Uyên · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Táng Lôi Hộ oản | Hộ oản · Tiên · Toái Niết | công phù hợp hướng tu · xuyên giáp +2 điểm · hồi linh lực +3% | Táng Lôi Tinh Uyên · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Táng Lôi Đai | Đai · Tiên · Toái Niết | HP · kháng DOT +4% · linh lực tối đa +4% | Táng Lôi Tinh Uyên · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Táng Lôi Ngoa | Giày · Tiên · Toái Niết | phòng ngự · né +2 điểm · kháng chậm +5% | Táng Lôi Tinh Uyên · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Táng Lôi Giới | Nhẫn · Tiên · Toái Niết | công phù hợp hướng tu · giảm tiêu linh lực +2% · bạo kích +2 điểm | Táng Lôi Tinh Uyên · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Táng Lôi Bội | Ngọc bội · Tiên · Toái Niết | HP · giá trị khiên +3% · kháng hồn +4% | Táng Lôi Tinh Uyên · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |

#### Cổ Diệu

| Trang bị | Vị trí · phẩm · cảnh giới | Chỉ số chính · chỉ số phụ hoặc tác dụng | Nguồn kiếm |
| --- | --- | --- | --- |
| Cổ Diệu Chiến Phủ | Vũ khí · Tiên · Không Niết | công phù hợp hướng tu · bạo kích +2 điểm · chính xác +2 điểm | Cổ Diệu Phế Thành · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Cổ Diệu Pháp y | Pháp y · Tiên · Không Niết | HP · kháng hướng tu đối trọng +4% · hồi phục nhận +3% | Cổ Diệu Phế Thành · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Cổ Diệu Quan | Đầu · Tiên · Không Niết | phòng ngự · kháng khống chế +4% · HP phụ +3% | Cổ Diệu Phế Thành · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Cổ Diệu Hộ oản | Hộ oản · Tiên · Không Niết | công phù hợp hướng tu · xuyên giáp +2 điểm · hồi linh lực +3% | Cổ Diệu Phế Thành · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Cổ Diệu Đai | Đai · Tiên · Không Niết | HP · kháng DOT +4% · linh lực tối đa +4% | Cổ Diệu Phế Thành · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Cổ Diệu Ngoa | Giày · Tiên · Không Niết | phòng ngự · né +2 điểm · kháng chậm +5% | Cổ Diệu Phế Thành · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Cổ Diệu Giới | Nhẫn · Tiên · Không Niết | công phù hợp hướng tu · giảm tiêu linh lực +2% · bạo kích +2 điểm | Cổ Diệu Phế Thành · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Cổ Diệu Bội | Ngọc bội · Tiên · Không Niết | HP · giá trị khiên +3% · kháng hồn +4% | Cổ Diệu Phế Thành · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |

#### Vô Sinh

| Trang bị | Vị trí · phẩm · cảnh giới | Chỉ số chính · chỉ số phụ hoặc tác dụng | Nguồn kiếm |
| --- | --- | --- | --- |
| Vô Sinh Hồn Linh | Vũ khí · Tiên · Không Linh | công phù hợp hướng tu · bạo kích +2 điểm · chính xác +2 điểm | Vô Sinh Mộng Vực · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Vô Sinh Pháp y | Pháp y · Tiên · Không Linh | HP · kháng hướng tu đối trọng +4% · hồi phục nhận +3% | Vô Sinh Mộng Vực · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Vô Sinh Quan | Đầu · Tiên · Không Linh | phòng ngự · kháng khống chế +4% · HP phụ +3% | Vô Sinh Mộng Vực · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Vô Sinh Hộ oản | Hộ oản · Tiên · Không Linh | công phù hợp hướng tu · xuyên giáp +2 điểm · hồi linh lực +3% | Vô Sinh Mộng Vực · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Vô Sinh Đai | Đai · Tiên · Không Linh | HP · kháng DOT +4% · linh lực tối đa +4% | Vô Sinh Mộng Vực · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Vô Sinh Ngoa | Giày · Tiên · Không Linh | phòng ngự · né +2 điểm · kháng chậm +5% | Vô Sinh Mộng Vực · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Vô Sinh Giới | Nhẫn · Tiên · Không Linh | công phù hợp hướng tu · giảm tiêu linh lực +2% · bạo kích +2 điểm | Vô Sinh Mộng Vực · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Vô Sinh Bội | Ngọc bội · Tiên · Không Linh | HP · giá trị khiên +3% · kháng hồn +4% | Vô Sinh Mộng Vực · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |

#### Quy Tắc

| Trang bị | Vị trí · phẩm · cảnh giới | Chỉ số chính · chỉ số phụ hoặc tác dụng | Nguồn kiếm |
| --- | --- | --- | --- |
| Quy Tắc Cấm Xích | Vũ khí · Đạo · Không Huyền | công phù hợp hướng tu · bạo kích +2 điểm · chính xác +2 điểm | Quy Tắc Thiên Cung · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Quy Tắc Pháp y | Pháp y · Đạo · Không Huyền | HP · kháng hướng tu đối trọng +4% · hồi phục nhận +3% | Quy Tắc Thiên Cung · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Quy Tắc Quan | Đầu · Đạo · Không Huyền | phòng ngự · kháng khống chế +4% · HP phụ +3% | Quy Tắc Thiên Cung · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Quy Tắc Hộ oản | Hộ oản · Đạo · Không Huyền | công phù hợp hướng tu · xuyên giáp +2 điểm · hồi linh lực +3% | Quy Tắc Thiên Cung · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Quy Tắc Đai | Đai · Đạo · Không Huyền | HP · kháng DOT +4% · linh lực tối đa +4% | Quy Tắc Thiên Cung · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Quy Tắc Ngoa | Giày · Đạo · Không Huyền | phòng ngự · né +2 điểm · kháng chậm +5% | Quy Tắc Thiên Cung · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Quy Tắc Giới | Nhẫn · Đạo · Không Huyền | công phù hợp hướng tu · giảm tiêu linh lực +2% · bạo kích +2 điểm | Quy Tắc Thiên Cung · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |
| Quy Tắc Bội | Ngọc bội · Đạo · Không Huyền | HP · giá trị khiên +3% · kháng hồn +4% | Quy Tắc Thiên Cung · đổi 60 ấn bí cảnh cá nhân chọn đúng vị trí · rơi theo trọng số khi vượt bí cảnh |

#### Hai mươi trang bị đặc trưng

| Trang bị | Vị trí · phẩm · cảnh giới | Chỉ số chính · chỉ số phụ hoặc tác dụng | Nguồn kiếm |
| --- | --- | --- | --- |
| Tàn Huyết Ma Kiếm | Vũ khí · Địa · Nguyên Anh | công phù hợp hướng tu · tiêu 3% HP hiện có để đòn thường thứ 3 thêm 120% A · không thể tự giảm dưới 15% H · hồi nội 10 s | Hắc Hà Khế Ngục · 120 ấn bí cảnh chọn món · boss bản đồ Mạch Ngọc Tà Khôi có mảnh phụ |
| Hắc Khế Giới | Nhẫn · Địa · Nguyên Anh | công phù hợp hướng tu · Tương tác kỹ năng Hồn Khế với Ma Chướng. Tác dụng liên quan Ma Chướng áp dụng theo mục Ma tu. | Hắc Hà Khế Ngục · 120 ấn bí cảnh chọn món · boss bản đồ Lôi Môn Cổ Vệ có mảnh phụ |
| Nghịch Mạch Bội | Ngọc bội · Địa · Hóa Thần | HP · Hiệu ứng khiên liên quan biến đổi Ma Chướng. Tác dụng liên quan Ma Chướng áp dụng theo mục Ma tu. | Hắc Hà Khế Ngục · 120 ấn bí cảnh chọn món · boss bản đồ Mộng Trạch Họa Yêu có mảnh phụ |
| Trấn Ma Quan | Đầu · Địa · Hóa Thần | phòng ngự · Hỗ trợ ứng phó hiệu ứng Tâm Ma. Tác dụng liên quan Ma Chướng áp dụng theo mục Ma tu. | Hắc Hà Khế Ngục · 120 ấn bí cảnh chọn món · boss bản đồ Tiên Tủy Hoang Khôi có mảnh phụ |
| Phệ Sát Hộ Oản | Hộ oản · Thiên · Anh Biến | công phù hợp hướng tu · tiêu sát ấn hồi 3 linh lực, hồi nội 8 s | Hắc Hà Khế Ngục · 120 ấn bí cảnh chọn món · boss bản đồ Đoạn Cấm Kiếm Sứ có mảnh phụ |
| Hắc Hà Pháp Y | Pháp y · Thiên · Vấn Đỉnh | HP · bị hồn DOT giảm 1 tầng tối đa/20 s | Hắc Hà Khế Ngục · 120 ấn bí cảnh chọn món · boss bản đồ Âm Hà Chấp Đăng có mảnh phụ |
| Nghịch Tức Ngoa | Giày · Thiên · Khuy Niết | phòng ngự · sau phản phệ né+6 điểm 4 s, hồi nội 20 s | Hắc Hà Khế Ngục · 120 ấn bí cảnh chọn món · boss bản đồ Dương Cực Thạch Quân có mảnh phụ |
| Vạn Khế Ma Đai | Đai · Tiên · Tịnh Niết | HP · Khi chủ động tịnh tâm có hiệu ứng hồi phục theo cấu hình Ma tu. Tác dụng liên quan Ma Chướng áp dụng theo mục Ma tu. | Hắc Hà Khế Ngục · 120 ấn bí cảnh chọn món · boss bản đồ Khuy Giới Tinh Chu có mảnh phụ |
| Tịch Huyết Hồn Trượng | Vũ khí · Tiên · Không Niết | công phù hợp hướng tu · ma kỹ năng trên mục tiêu suy hồn thêm 180% A/18 s | Hắc Hà Khế Ngục · 120 ấn bí cảnh chọn món · boss bản đồ Tịnh Nguyên Huyền Điểu có mảnh phụ |
| Tự Chủ Đạo Giới | Nhẫn · Đạo · Không Huyền | công phù hợp hướng tu · Hỗ trợ thời gian hồi Tĩnh Tâm theo cấu hình Ma tu. Tác dụng liên quan Ma Chướng áp dụng theo mục Ma tu. | Hắc Hà Khế Ngục · 120 ấn bí cảnh chọn món · boss bản đồ Toái Giới Thiết Ngưu có mảnh phụ |
| Cổ Cốt Phá Thiên Chùy | Vũ khí · Huyền · Nguyên Anh | công phù hợp hướng tu · đòn quyền thứ 4 +15 phá thế/12 s | Quy Nguyên Chứng Đài · 120 ấn bí cảnh chọn món · boss bản đồ Không Phách Cấm Tượng có mảnh phụ |
| Tinh Mạch Chiến Oản | Hộ oản · Địa · Hóa Thần | công phù hợp hướng tu · khiên tự tạo tăng 5% giá trị, tối đa thêm 3% H | Quy Nguyên Chứng Đài · 120 ấn bí cảnh chọn món · boss bản đồ Huyền Tâm Giới Hầu có mảnh phụ |
| Vạn Trọng Cốt Đai | Đai · Thiên · Vấn Đỉnh | HP · bị đẩy lùi nhận 10% giảm sát thương 2 s/15 s | Quy Nguyên Chứng Đài · 120 ấn bí cảnh chọn món · boss bản đồ Mạch Ngọc Tà Khôi có mảnh phụ |
| Cổ Tâm Huyền Bội | Ngọc bội · Tiên · Toái Niết | HP · phá tư thế hồi 5% H/18 s | Quy Nguyên Chứng Đài · 120 ấn bí cảnh chọn món · boss bản đồ Lôi Môn Cổ Vệ có mảnh phụ |
| Tinh Khung Chiến Phủ | Vũ khí · Đạo · Không Kiếp | công phù hợp hướng tu · đánh boss vừa đổi pha thêm 320% A/30 s | Quy Nguyên Chứng Đài · 120 ấn bí cảnh chọn món · boss bản đồ Mộng Trạch Họa Yêu có mảnh phụ |
| Tàn Dạ Đạo Kiếm | Vũ khí · Đạo · Không Kiếp | công phù hợp hướng tu · sau 2 lần dùng kỹ năng khác tên, kiếm kế thêm 250% A/24 s | Quy Nguyên Chứng Đài · 120 ấn bí cảnh chọn món · boss bản đồ Tiên Tủy Hoang Khôi có mảnh phụ |
| Cửu Lôi Thiên Quan | Đầu · Đạo · Không Huyền | phòng ngự · lôi ấn đủ 3 ngăn một hiệu ứng bất lợi thường/25 s | Quy Nguyên Chứng Đài · 120 ấn bí cảnh chọn món · boss bản đồ Đoạn Cấm Kiếm Sứ có mảnh phụ |
| Vạn Hồn Ngọc Linh | Ngọc bội · Đạo · Không Kiếp | HP · địch không có hồn ấn: tạo 1 ấn/10 s, không cần giết lính | Quy Nguyên Chứng Đài · 120 ấn bí cảnh chọn món · boss bản đồ Âm Hà Chấp Đăng có mảnh phụ |
| Thiên Cấm Đạo Ngoa | Giày · Đạo · Không Huyền | phòng ngự · đang dựng trận giảm 8% sát thương 2 s/16 s | Quy Nguyên Chứng Đài · 120 ấn bí cảnh chọn món · boss bản đồ Dương Cực Thạch Quân có mảnh phụ |
| Quy Nhất Pháp Y | Pháp y · Đạo · Không Kiếp | HP · dùng 3 loại kỹ năng khác nhóm kỹ năng: hồi 6 linh lực và 4% H/24 s | Quy Nguyên Chứng Đài · 120 ấn bí cảnh chọn món · boss bản đồ Khuy Giới Tinh Chu có mảnh phụ |

Nguồn: [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 6.2. Túi đồ, cường hóa và chuyển cường hóa

Trạng thái nguồn: Đặc tả thiết kế.

Trang bị được quản lý theo từng món. Cảnh giới, phẩm, vị trí mặc, cấp cường hóa và hiệu ứng bộ là những thuộc tính độc lập cần xem khi so sánh.

#### Thao tác túi đồ

| Thao tác | Cách dùng |
| --- | --- |
| Lọc và sắp xếp | Lọc theo vị trí, phẩm, cảnh giới hoặc món cần cho một bộ. |
| Khóa và yêu thích | Đánh dấu đồ đang giữ để tránh bán hoặc phân giải nhầm. |
| So sánh | Xem biến đổi từng thuộc tính, hiệu ứng bộ và công dụng của món hiện tại. |
| Tự mặc | Áp trọng số của cấu hình Farm, Boss hoặc PvP. Bộ đang khóa được bảo vệ. |
| Phân giải nhiều món | Xem tổng đồ và nguyên liệu hoàn trước khi xác nhận. |
| Tự phân giải | Bật theo điều kiện rõ ràng, ưu tiên bảo vệ đồ đang mặc, đã khóa, bộ đang theo và món hiếm mới. |

Nâng lên cấp L trên món bậc t cần L × (t + 1) tinh luyện thạch đúng bậc. Phí linh thạch bằng mức phí cơ sở của bậc × L² / 10, làm tròn lên. Các mốc +5, +10, +15, +20 cần thêm lần lượt 1, 2, 3, 4 Ổn Định Khí Văn Ấn.

#### Mức phí cơ sở cho công thức thiết kế

| Bậc | Linh thạch |
| --- | --- |
| 1 | 1.000 |
| 2 | 3.000 |
| 3 | 8.000 |
| 4 | 20.000 |
| 5 | 50.000 |
| 6 | 120.000 |
| 7 | 300.000 |
| 8 | 800.000 |
| 9 | 2.000.000 |
| 10 | 5.000.000 |

Ví dụ món bậc 3 nâng từ +4 lên +5 dùng 20 tinh luyện thạch, 20.000 linh thạch và một Ổn Định Khí Văn Ấn. Mức phí được lấy từ hệ số bậc 3 là 8.000 linh thạch. Các số trong công thức và ví dụ là thông số thiết kế của hồ sơ dự án.

Chuyển cường hóa yêu cầu hai món cùng vị trí và bậc, món nhận đang +0. Chuyển số cấp đến giới hạn hợp lệ của món nhận, phần cấp dư tiếp tục nằm trên món nguồn. Phí chuyển bằng 5% phí tích lũy cho các cấp đã chuyển. Món đang bán, đang dùng trong chế tạo hoặc bị khóa giao dịch cần xử lý trạng thái đó trước.

Phân giải hoàn 70% tinh luyện thực đã nạp còn gắn với món, làm tròn xuống khi tính tổng. Linh thạch nâng cấp là chi phí đã sử dụng. Trang bị mua được vẫn cần đủ điều kiện cảnh giới để mặc.

Nguồn: [SRC-02](#src-02-đặc-tả-nền-của-game), [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 6.3. Linh điền, khai khoáng và 62 nguyên liệu

Trạng thái nguồn: Đặc tả thiết kế.

Sáu sinh cảnh trồng dược liệu xuất hiện dần theo cảnh giới. Hái dược hoặc khai khoáng chiếm hoạt động chính. Công việc đã đặt trong linh điền và hàng chế tạo có thời điểm hoàn tất riêng.

#### Sáu sinh cảnh

| Sinh cảnh | Cảnh giới | Số ô tối đa | Công thức mở |
| --- | --- | --- | --- |
| Thổ dưỡng | Trúc Cơ | 4 | Mở cùng linh điền |
| Hàn tuyền | Nguyên Anh | 4 | Hàn Tuyền Tưới Gốc |
| Lôi trì | Hóa Thần | 4 | Lôi Trì Dẫn Mạch Thạch |
| Âm viên | Anh Biến | 4 | Âm Viên Tịnh Vụ Đăng |
| Dương viên | Nguyên Anh | 4 | Dương Viên Tụ Nhật Thạch |
| Hư viên | Khuy Niết | 4 | Hư Viên Định Giới Trụ |

#### Hai mươi bốn dược liệu

| Dược liệu | Sinh cảnh · cảnh giới | Thời gian | Sản lượng | Công dụng |
| --- | --- | --- | --- | --- |
| Thanh Tủy Thảo | Thổ dưỡng · Trúc Cơ | 2 giờ | 4 | bổ linh |
| Ngọc Tâm Chi | Thổ dưỡng · Kết Đan | 4 giờ | 5 | ổn định |
| Hoàng Cốt Căn | Thổ dưỡng · Nguyên Anh | 6 giờ | 6 | luyện thể |
| Thạch Huyết Đằng | Thổ dưỡng · Hóa Thần | 8 giờ | 6 | ma tu có kiểm soát |
| Lôi Tuệ Hoa | Lôi trì · Hóa Thần | 4 giờ | 4 | chống lôi |
| Tử Điện Diệp | Lôi trì · Anh Biến | 6 giờ | 5 | linh lực |
| Minh Lôi Quả | Lôi trì · Khuy Niết | 10 giờ | 6 | lôi pháp |
| Tịch Lôi Liên | Lôi trì · Không Niết | 16 giờ | 7 | kiếp cao |
| Hàn Phách Lan | Hàn tuyền · Nguyên Anh | 4 giờ | 4 | thanh tẩy |
| Băng Tâm Quả | Hàn tuyền · Hóa Thần | 6 giờ | 5 | tịnh tâm |
| Nguyệt Hoa Chi | Hàn tuyền · Vấn Đỉnh | 10 giờ | 6 | cảm ngộ |
| Huyền Sương Liên | Hàn tuyền · Không Linh | 18 giờ | 7 | ổn hồn |
| U Hồn Thảo | Âm viên · Anh Biến | 6 giờ | 4 | hồn tu |
| Vong Ưu Hoa | Âm viên · Vấn Đỉnh | 8 giờ | 5 | chướng niệm |
| Dạ Mộng Quả | Âm viên · Tịnh Niết | 12 giờ | 6 | chân giả |
| Tịch Niệm Liên | Âm viên · Không Huyền | 20 giờ | 7 | ý cảnh |
| Xích Dương Sâm | Dương viên · Nguyên Anh | 5 giờ | 4 | tu vi |
| Tinh Hỏa Chi | Dương viên · Anh Biến | 8 giờ | 5 | chuyển linh |
| Cổ Dương Quả | Dương viên · Toái Niết | 14 giờ | 6 | cổ huyết |
| Chứng Đạo Hoa | Dương viên · Không Kiếp | 24 giờ | 8 | chứng đạo |
| Hư Linh Mộc | Hư viên · Khuy Niết | 12 giờ | 5 | bản nguyên |
| Toái Tinh Liên | Hư viên · Toái Niết | 16 giờ | 6 | pháp bảo |
| Nguyên Sơ Chi | Hư viên · Không Huyền | 24 giờ | 7 | nguyên lực |
| Giới Tâm Quả | Hư viên · Không Kiếp | 30 giờ | 8 | giới khế |

#### Mười mỏ và công vụ tinh chất

| Mỏ | Mốc mở | Sản lượng khoáng | Công vụ |
| --- | --- | --- | --- |
| Vân Thạch Sơn | Trúc Cơ | khai khoáng là một hoạt động chính, 2 khoáng mỗi 10 phút | Khảo chứng Vân Thạch Sơn: 1 trận chuẩn hóa theo realm, thưởng 4 tinh chất bậc 1 · chung 3 lượt công vụ/ngày, không cần đã mở khu săn cao hơn |
| Hàn Vụ Cốc | Kết Đan | khai khoáng là một hoạt động chính, 2 khoáng mỗi 10 phút | Khảo chứng Hàn Vụ Cốc: 1 trận chuẩn hóa theo realm, thưởng 4 tinh chất bậc 2 · chung 3 lượt công vụ/ngày, không cần đã mở khu săn cao hơn |
| U Minh Ngọc Mạch | Nguyên Anh | khai khoáng là một hoạt động chính, 2 khoáng mỗi 10 phút | Khảo chứng U Minh Ngọc Mạch: 1 trận chuẩn hóa theo realm, thưởng 4 tinh chất bậc 3 · chung 3 lượt công vụ/ngày, không cần đã mở khu săn cao hơn |
| Phàm Tâm Dược Khê | Hóa Thần | khai khoáng là một hoạt động chính, 2 khoáng mỗi 10 phút | Khảo chứng Phàm Tâm Dược Khê: 1 trận chuẩn hóa theo realm, thưởng 4 tinh chất bậc 4 · chung 3 lượt công vụ/ngày, không cần đã mở khu săn cao hơn |
| Tiên Tức Cổ Khư | Anh Biến | khai khoáng là một hoạt động chính, 2 khoáng mỗi 10 phút | Khảo chứng Tiên Tức Cổ Khư: 1 trận chuẩn hóa theo realm, thưởng 4 tinh chất bậc 5 · chung 3 lượt công vụ/ngày, không cần đã mở khu săn cao hơn |
| Âm Dương Hắc Hà | Âm Hư | khai khoáng là một hoạt động chính, 2 khoáng mỗi 10 phút | Khảo chứng Âm Dương Hắc Hà: 1 trận chuẩn hóa theo realm, thưởng 4 tinh chất bậc 6 · chung 3 lượt công vụ/ngày, không cần đã mở khu săn cao hơn |
| Tịnh Niết Tinh Hà | Tịnh Niết | khai khoáng là một hoạt động chính, 2 khoáng mỗi 10 phút | Khảo chứng Tịnh Niết Tinh Hà: 1 trận chuẩn hóa theo realm, thưởng 4 tinh chất bậc 7 · chung 3 lượt công vụ/ngày, không cần đã mở khu săn cao hơn |
| Không Tâm Phế Thành | Không Niết | khai khoáng là một hoạt động chính, 2 khoáng mỗi 10 phút | Khảo chứng Không Tâm Phế Thành: 1 trận chuẩn hóa theo realm, thưởng 4 tinh chất bậc 8 · chung 3 lượt công vụ/ngày, không cần đã mở khu săn cao hơn |
| Không Linh Khuy Thiên Đài | Không Linh | khai khoáng là một hoạt động chính, 2 khoáng mỗi 10 phút | Khảo chứng Không Linh Khuy Thiên Đài: 1 trận chuẩn hóa theo realm, thưởng 4 tinh chất bậc 9 · chung 3 lượt công vụ/ngày, không cần đã mở khu săn cao hơn |
| Giới Nguyên Chứng Đài | Không Kiếp | khai khoáng là một hoạt động chính, 2 khoáng mỗi 10 phút | Khảo chứng Giới Nguyên Chứng Đài: 1 trận chuẩn hóa theo realm, thưởng 4 tinh chất bậc 10 · chung 3 lượt công vụ/ngày, không cần đã mở khu săn cao hơn |

#### Vật liệu nghề, tinh luyện và mảnh pháp bảo

| Tên | Bậc | Nguồn kiếm |
| --- | --- | --- |
| Thanh Thiết Tinh | 1 | Vân Thạch Sơn — Vân Thạch Sơn, mở Trúc Cơ: 2 mỗi chu kỳ 10 phút hoạt động chính · Bích Khê Thú Cốc là nguồn phụ khi đã đủ điều kiện khu săn |
| Hàn Văn Đồng | 2 | Hàn Vụ Cốc — Hàn Vụ Cốc, mở Kết Đan: 2 mỗi chu kỳ 10 phút hoạt động chính · Hàn Diệm Song Giản là nguồn phụ khi đã đủ điều kiện khu săn |
| Nguyên Tủy Ngọc | 3 | U Minh Ngọc Mạch — U Minh Ngọc Mạch, mở Nguyên Anh: 2 mỗi chu kỳ 10 phút hoạt động chính · Táng Tinh Thú Uyên là nguồn phụ khi đã đủ điều kiện khu săn |
| Hóa Linh Kim | 4 | Phàm Tâm Dược Khê — Phàm Tâm Dược Khê, mở Hóa Thần: 2 mỗi chu kỳ 10 phút hoạt động chính · Phàm Tâm Linh Trạch là nguồn phụ khi đã đủ điều kiện khu săn |
| Tiên Tức Sa | 5 | Tiên Tức Cổ Khư — Tiên Tức Cổ Khư, mở Anh Biến: 2 mỗi chu kỳ 10 phút hoạt động chính · Vạn Cấm Thú Sơn là nguồn phụ khi đã đủ điều kiện khu săn |
| Khuy Giới Thạch | 6 | Âm Dương Hắc Hà — Âm Dương Hắc Hà, mở Âm Hư: 2 mỗi chu kỳ 10 phút hoạt động chính · Lạc Tinh Hoang Giới là nguồn phụ khi đã đủ điều kiện khu săn |
| Toái Niết Tinh | 7 | Tịnh Niết Tinh Hà — Tịnh Niết Tinh Hà, mở Tịnh Niết: 2 mỗi chu kỳ 10 phút hoạt động chính · Nghịch Hải Cổ Đàm là nguồn phụ khi đã đủ điều kiện khu săn |
| Không Tâm Ngọc | 8 | Không Tâm Phế Thành — Không Tâm Phế Thành, mở Không Niết: 2 mỗi chu kỳ 10 phút hoạt động chính · Hư Không Dưỡng Linh Đài là nguồn phụ khi đã đủ điều kiện khu săn |
| Huyền Kiếp Kim | 9 | Không Linh Khuy Thiên Đài — Không Linh Khuy Thiên Đài, mở Không Linh: 2 mỗi chu kỳ 10 phút hoạt động chính · Luân Hồi Vạn Thú Đồ là nguồn phụ khi đã đủ điều kiện khu săn |
| Giới Nguyên Thạch | 10 | Giới Nguyên Chứng Đài — Giới Nguyên Chứng Đài, mở Không Kiếp: 2 mỗi chu kỳ 10 phút hoạt động chính · Thái Sơ Thú Vực là nguồn phụ khi đã đủ điều kiện khu săn |
| Tinh chất khu bậc 1 | 1 | công vụ Khảo chứng tại Vân Thạch Sơn: 4/lượt, chung 3 lượt/ngày · thủ lĩnh Bích Khê Thú Cốc: 3/lượt · bí cảnh cùng bậc: 5/lượt |
| Tinh luyện thạch bậc 1 | 1 | phân giải đồ bậc 1 · bí cảnh cùng bậc 8/lượt · cửa hàng nghề mở Trúc Cơ, 10 viên giá 1.000 linh thạch |
| Tinh chất khu bậc 2 | 2 | công vụ Khảo chứng tại Hàn Vụ Cốc: 4/lượt, chung 3 lượt/ngày · thủ lĩnh Hàn Diệm Song Giản: 3/lượt · bí cảnh cùng bậc: 5/lượt |
| Tinh luyện thạch bậc 2 | 2 | phân giải đồ bậc 2 · bí cảnh cùng bậc 8/lượt · cửa hàng nghề mở Kết Đan, 10 viên giá 3.000 linh thạch |
| Tinh chất khu bậc 3 | 3 | công vụ Khảo chứng tại U Minh Ngọc Mạch: 4/lượt, chung 3 lượt/ngày · thủ lĩnh Táng Tinh Thú Uyên: 3/lượt · bí cảnh cùng bậc: 5/lượt |
| Tinh luyện thạch bậc 3 | 3 | phân giải đồ bậc 3 · bí cảnh cùng bậc 8/lượt · cửa hàng nghề mở Nguyên Anh, 10 viên giá 8.000 linh thạch |
| Tinh chất khu bậc 4 | 4 | công vụ Khảo chứng tại Phàm Tâm Dược Khê: 4/lượt, chung 3 lượt/ngày · thủ lĩnh Phàm Tâm Linh Trạch: 3/lượt · bí cảnh cùng bậc: 5/lượt |
| Tinh luyện thạch bậc 4 | 4 | phân giải đồ bậc 4 · bí cảnh cùng bậc 8/lượt · cửa hàng nghề mở Hóa Thần, 10 viên giá 20.000 linh thạch |
| Tinh chất khu bậc 5 | 5 | công vụ Khảo chứng tại Tiên Tức Cổ Khư: 4/lượt, chung 3 lượt/ngày · thủ lĩnh Vạn Cấm Thú Sơn: 3/lượt · bí cảnh cùng bậc: 5/lượt |
| Tinh luyện thạch bậc 5 | 5 | phân giải đồ bậc 5 · bí cảnh cùng bậc 8/lượt · cửa hàng nghề mở Anh Biến, 10 viên giá 50.000 linh thạch |
| Tinh chất khu bậc 6 | 6 | công vụ Khảo chứng tại Âm Dương Hắc Hà: 4/lượt, chung 3 lượt/ngày · thủ lĩnh Lạc Tinh Hoang Giới: 3/lượt · bí cảnh cùng bậc: 5/lượt |
| Tinh luyện thạch bậc 6 | 6 | phân giải đồ bậc 6 · bí cảnh cùng bậc 8/lượt · cửa hàng nghề mở Âm Hư, 10 viên giá 120.000 linh thạch |
| Tinh chất khu bậc 7 | 7 | công vụ Khảo chứng tại Tịnh Niết Tinh Hà: 4/lượt, chung 3 lượt/ngày · thủ lĩnh Nghịch Hải Cổ Đàm: 3/lượt · bí cảnh cùng bậc: 5/lượt |
| Tinh luyện thạch bậc 7 | 7 | phân giải đồ bậc 7 · bí cảnh cùng bậc 8/lượt · cửa hàng nghề mở Tịnh Niết, 10 viên giá 300.000 linh thạch |
| Tinh chất khu bậc 8 | 8 | công vụ Khảo chứng tại Không Tâm Phế Thành: 4/lượt, chung 3 lượt/ngày · thủ lĩnh Hư Không Dưỡng Linh Đài: 3/lượt · bí cảnh cùng bậc: 5/lượt |
| Tinh luyện thạch bậc 8 | 8 | phân giải đồ bậc 8 · bí cảnh cùng bậc 8/lượt · cửa hàng nghề mở Không Niết, 10 viên giá 800.000 linh thạch |
| Tinh chất khu bậc 9 | 9 | công vụ Khảo chứng tại Không Linh Khuy Thiên Đài: 4/lượt, chung 3 lượt/ngày · thủ lĩnh Luân Hồi Vạn Thú Đồ: 3/lượt · bí cảnh cùng bậc: 5/lượt |
| Tinh luyện thạch bậc 9 | 9 | phân giải đồ bậc 9 · bí cảnh cùng bậc 8/lượt · cửa hàng nghề mở Không Linh, 10 viên giá 2.000.000 linh thạch |
| Tinh chất khu bậc 10 | 10 | công vụ Khảo chứng tại Giới Nguyên Chứng Đài: 4/lượt, chung 3 lượt/ngày · thủ lĩnh Thái Sơ Thú Vực: 3/lượt · bí cảnh cùng bậc: 5/lượt |
| Tinh luyện thạch bậc 10 | 10 | phân giải đồ bậc 10 · bí cảnh cùng bậc 8/lượt · cửa hàng nghề mở Không Kiếp, 10 viên giá 5.000.000 linh thạch |
| Linh chỉ | 1 | cửa hàng NPC 20 linh thạch/tờ · không bán ngược có lời |
| Cấm mặc | 1 | cửa hàng NPC 30 linh thạch/lọ |
| Linh nhưỡng | 1 | nhiệm vụ động phủ · cửa hàng 100 linh thạch/túi |
| Linh tuyền | 1 | giếng động phủ 100 đơn vị/ngày, không ảnh hưởng offline cap |
| Cổ huyết tinh | 3 | thử luyện Cổ Thần:2/vượt ải · luyện thể không Cổ Thần đổi 2 cống hiến luyện thể/viên |
| Mạch ngọc | 3 | nhiệm vụ kinh mạch:3/ngày · bí cảnh Mộ Đan Tàn Ảnh:2/lượt |
| Khế ngọc | 3 | nhiệm vụ đạo hữu:2/ngày · không yêu cầu kết hôn |
| Cảm ngộ kết tinh | 4 | Quy đổi từ cảm ngộ theo tỷ lệ 1:1. |
| Mảnh Tàng Hồn Cổ Phiên | 3 | Mộ Đan Tàn Ảnh, mảnh 20 · Đúc Tàng Hồn Cổ Phiên · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Thiên Cấm Khế Kỳ | 3 | Huyền Cốt Động, mảnh 25 · Đúc Thiên Cấm Khế Kỳ · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Trấn Nhạc Huyền Ấn | 4 | Lôi Trì Phong Ấn, mảnh 30 · Đúc Trấn Nhạc Huyền Ấn · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Định Hồn Đồng Kính | 4 | U Đăng Cổ Các, mảnh 30 · Đúc Định Hồn Đồng Kính · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Phá Vân Kiếm Hạp | 5 | Vạn Cấm Lưu Lang, mảnh 40 · Đúc Phá Vân Kiếm Hạp · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Lôi Nguyên Cổ Đỉnh | 5 | Vạn Cấm Lưu Lang, mảnh 40 · Đúc Lôi Nguyên Cổ Đỉnh · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Ngự Triều Huyền Bình | 5 | Đoạn Giới Kiếm Trủng, mảnh 45 · Đúc Ngự Triều Huyền Bình · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Cổ Mạch Linh Chung | 5 | Cổ Thần 4, mảnh 45 · Đúc Cổ Mạch Linh Chung · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Nghịch Hà Hồn Đăng | 6 | Táng Lôi Tinh Uyên, mảnh 50 · Đúc Nghịch Hà Hồn Đăng · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Thôn Pháp Tam Xoa | 7 | Cổ Thần 5, mảnh 60 · Đúc Thôn Pháp Tam Xoa · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Cổ Tinh Phá Pháp Thương | 7 | Cổ Thần 6,80 mảnh · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Cửu Cốt Hộ Giới Thuẫn | 8 | Cổ Thần 7,90 mảnh · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Tinh Hà Chấn Sơn Phủ | 8 | Cổ Thần 7,90 mảnh · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Vô Tự Cổ Cốt Bia | 9 | Cổ Thần 8,100 mảnh · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Cửu Tinh Hợp Đạo Luân | 10 | Cổ Thần 9,120 mảnh · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Sinh Tử Song Ngọc | 6 | Đoạn Giới Kiếm Trủng,60 mảnh · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Nhân Quả Kết Thằng | 7 | Táng Lôi Tinh Uyên,70 mảnh · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Chân Giả Lưỡng Nghi Kính | 7 | Cổ Diệu Phế Thành,75 mảnh · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Tịch Diệt Hồn Sa Lậu | 8 | Vô Sinh Mộng Vực,80 mảnh · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Khuy Thiên Đạo Bàn | 9 | Quy Tắc Thiên Cung,90 mảnh · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Tàn Dạ Nhật Luân | 9 | Quy Tắc Thiên Cung,100 mảnh · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Huyền Kiếp Phong Lôi Tỏa | 9 | Hắc Hà Khế Ngục,100 mảnh · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Vạn Giới Cấm Môn | 10 | Quy Nguyên Chứng Đài,120 mảnh · đổi ấn khảo chứng cá nhân, không đòi top |
| Mảnh Quy Nguyên Cổ Đạo Đỉnh | 10 | Quy Nguyên Chứng Đài+chứng cổ đạo,140 mảnh · đổi ấn khảo chứng cá nhân, không đòi top |

Linh điền bắt đầu bằng bốn ô Thổ dưỡng. Mỗi sinh cảnh có tối đa bốn ô, cả sáu khu đạt 24 ô khi mở đủ. Mỗi ô chỉ trồng một loại trong một vụ. Hạt có thể cất trước khi đủ cảnh giới trồng.

Cây chín ở trạng thái chờ thu hoạch. Tự trồng lại chạy tối đa hai vụ đã xếp sẵn và giữ đủ hạt trước. Mỗi vụ nhận lượng dược liệu ghi trong bảng cùng một hạt giống. Một vụ dùng tối đa một phân bón, tổng thưởng năng suất có trần 15%.

Nhiệm vụ mở linh điền và cửa hàng cống hiến cung cấp giống đầu. Giống cao cấp khóa giao dịch, các dược liệu thông thường có thể giao dịch theo thuộc tính của món. Sâu linh hoặc cộng hưởng là hoạt động tùy chọn để lấy thưởng thêm.

Mỗi mỏ cho hai khoáng mỗi mười phút của hoạt động chính. Công vụ Khảo chứng cho bốn tinh chất/lượt với ba lượt/ngày dùng chung. Khu săn là nguồn tinh chất bổ sung khi đạt điều kiện khu đó. Nhiệm vụ khảo chứng giúp kiếm vật liệu ở mốc cảnh giới mở mỏ.

Nguồn: [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 6.4. Nghề chế tạo và hàng đợi

Trạng thái nguồn: Đặc tả thiết kế.

Bốn nghề gồm luyện đan, luyện khí, chế phù và trận pháp. Cấp nghề, quyền học công thức và số lượng vật liệu phải đáp ứng trước khi đặt một công việc.

#### Các bước chế tạo

| Bước | Cách thực hiện |
| --- | --- |
| Học công thức | Nhận từ nhiệm vụ nghề, đổi công huân, nguồn bí cảnh hoặc nguồn ghi trong đồ giám. |
| Chuẩn bị | Kiểm tra phòng tương ứng, cấp nghề, cảnh giới, nguyên liệu và phí. |
| Đặt hàng | Chọn số lượng hoặc số lần lặp, xem tổng tiêu hao rồi đưa vào hàng đợi. |
| Chờ | Công việc tiến theo thời gian máy chủ và tiếp tục khi rời trình duyệt. |
| Nhận | Thành phẩm hiện theo công thức và số lượng đã đặt. Quyền học công thức được lưu riêng với sở hữu thành phẩm. |

#### Cấp và kinh nghiệm nghề

| Nội dung | Quy tắc thiết kế |
| --- | --- |
| Giới hạn cấp | 1–100 |
| Kinh nghiệm để lên cấp tiếp | 10 + 2 × cấp hiện tại |
| Công thức cao hơn hoặc thấp hơn cấp nghề tối đa 10 | Năm kinh nghiệm mỗi công việc hoàn tất |
| Công thức thấp hơn 11–20 cấp | Hai kinh nghiệm mỗi công việc |
| Công thức thấp hơn quá 20 cấp | Một kinh nghiệm mỗi công việc |
| Nhiệm vụ thực hành | Ở cấp 10, 20, …, 90, mỗi nhiệm vụ cho mười công huân nghề |
| Công vụ ngày | Ba công huân/lượt, tối đa hai lượt mỗi ngày |

Mở đủ Đan Phòng và Khí Phòng cho một vị trí luyện đan và một vị trí luyện khí. Chế phù và trận pháp dùng luân phiên vị trí chuyên môn cho đến khi mở thêm. Sau khi nâng đủ, tối đa bốn công việc chạy cùng lúc và 12 công việc chờ cho một nhân vật.

#### Hủy công việc

| Trạng thái | Hoàn trả |
| --- | --- |
| Đang chờ và chưa bắt đầu | 100% nguyên liệu và phí đã giữ. |
| Đã bắt đầu | 80% nguyên liệu, phí đã sử dụng được giữ lại. |
| Đã hoàn tất | Nhận thành phẩm. |

Công thức được hoàn thành theo chất lượng đã định nghĩa trong hồ sơ. Luyện nghề cần nguyên liệu thật, vì vậy nên tra cả nguồn nguyên liệu và nguồn mở công thức để chọn việc phù hợp.

Nguồn: [SRC-02](#src-02-đặc-tả-nền-của-game), [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 6.5. 100 công thức và nguyên liệu đầu vào

Trạng thái nguồn: Đặc tả thiết kế.

Danh mục tra cứu đủ 100 công thức, gồm 30 đan dược, 20 công thức trang bị, mười phôi pháp bảo, mười thức ăn khế linh, mười vật phẩm dưỡng thể–kinh mạch, mười phù–trận kỳ và mười vật phẩm linh điền–khế ước–động phủ. Nguyên liệu, phí, thời gian và hệ số ghi dưới đây là thông số thiết kế trong hồ sơ dự án, tính cho một lần chế.

#### Đan dược

| Công thức → thành phẩm | Điều kiện | Học công thức | Nguyên liệu | Phí · thời gian | Công dụng |
| --- | --- | --- | --- | --- | --- |
| Luyện Nguyên Tức Tụ Linh Đan → Nguyên Tức Tụ Linh Đan | Nguyên Anh · luyện đan cấp 30 | nhiệm vụ nghề tại Nguyên Anh ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 5 Hoàng Cốt Căn, 2 Hàn Phách Lan, 1 Tinh chất khu bậc 3 | 8.000 linh thạch · 15 phút | Tu vi bằng 2 giờ tu luyện nền chuẩn tại Nguyên Anh · dược tải+20 · không qua đại cảnh giới tự động |
| Luyện Hóa Linh Tăng Nguyên Đan → Hóa Linh Tăng Nguyên Đan | Hóa Thần · luyện đan cấp 40 | nhiệm vụ nghề tại Hóa Thần ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 6 Xích Dương Sâm, 2 Lôi Tuệ Hoa, 1 Tinh chất khu bậc 4 | 20.000 linh thạch · 20 phút | Tu vi bằng 4 giờ tu luyện nền chuẩn tại Hóa Thần · dược tải+20 · không qua đại cảnh giới tự động |
| Luyện Tiên Tủy Dưỡng Nguyên Đan → Tiên Tủy Dưỡng Nguyên Đan | Anh Biến · luyện đan cấp 50 | nhiệm vụ nghề tại Anh Biến ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 7 Tinh Hỏa Chi, 2 Tử Điện Diệp, 1 Tinh chất khu bậc 5 | 50.000 linh thạch · 25 phút | Tu vi bằng 6 giờ tu luyện nền chuẩn tại Anh Biến · dược tải+20 · không qua đại cảnh giới tự động |
| Luyện Vấn Tâm Tụ Đạo Đan → Vấn Tâm Tụ Đạo Đan | Vấn Đỉnh · luyện đan cấp 50 | nhiệm vụ nghề tại Vấn Đỉnh ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 7 Nguyệt Hoa Chi, 2 Vong Ưu Hoa, 1 Tinh chất khu bậc 5 | 50.000 linh thạch · 25 phút | Tu vi bằng 8 giờ tu luyện nền chuẩn tại Vấn Đỉnh · dược tải+20 · không qua đại cảnh giới tự động |
| Luyện Âm Dương Hòa Tức Đan → Âm Dương Hòa Tức Đan | Dương Thực · luyện đan cấp 60 | nhiệm vụ nghề tại Dương Thực ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 8 Băng Tâm Quả, 2 Tinh Hỏa Chi, 1 Tinh chất khu bậc 6 | 120.000 linh thạch · 30 phút | Tu vi bằng 10 giờ tu luyện nền chuẩn tại Dương Thực · dược tải+20 · không qua đại cảnh giới tự động |
| Luyện Khuy Giới Nguyên Đan → Khuy Giới Nguyên Đan | Khuy Niết · luyện đan cấp 60 | nhiệm vụ nghề tại Khuy Niết ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 8 Hư Linh Mộc, 2 Minh Lôi Quả, 1 Tinh chất khu bậc 6 | 120.000 linh thạch · 30 phút | Tu vi bằng 12 giờ tu luyện nền chuẩn tại Khuy Niết · dược tải+20 · không qua đại cảnh giới tự động |
| Luyện Tịnh Mạch Nguyên Đan → Tịnh Mạch Nguyên Đan | Tịnh Niết · luyện đan cấp 70 | nhiệm vụ nghề tại Tịnh Niết ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 9 Dạ Mộng Quả, 2 Nguyệt Hoa Chi, 1 Tinh chất khu bậc 7 | 300.000 linh thạch · 35 phút | Tu vi bằng 14 giờ tu luyện nền chuẩn tại Tịnh Niết · dược tải+20 · không qua đại cảnh giới tự động |
| Luyện Toái Niết Tinh Đan → Toái Niết Tinh Đan | Toái Niết · luyện đan cấp 70 | nhiệm vụ nghề tại Toái Niết ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 9 Toái Tinh Liên, 2 Cổ Dương Quả, 1 Tinh chất khu bậc 7 | 300.000 linh thạch · 35 phút | Tu vi bằng 16 giờ tu luyện nền chuẩn tại Toái Niết · dược tải+20 · không qua đại cảnh giới tự động |
| Luyện Không Linh Dưỡng Đạo Đan → Không Linh Dưỡng Đạo Đan | Không Linh · luyện đan cấp 80 | nhiệm vụ nghề tại Không Linh ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 10 Huyền Sương Liên, 2 Hư Linh Mộc, 1 Tinh chất khu bậc 8 | 800.000 linh thạch · 40 phút | Tu vi bằng 20 giờ tu luyện nền chuẩn tại Không Linh · dược tải+20 · không qua đại cảnh giới tự động |
| Luyện Huyền Kiếp Tụ Nguyên Đan → Huyền Kiếp Tụ Nguyên Đan | Không Huyền · luyện đan cấp 90 | nhiệm vụ nghề tại Không Huyền ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 11 Tịch Niệm Liên, 2 Nguyên Sơ Chi, 1 Tinh chất khu bậc 9 | 2.000.000 linh thạch · 45 phút | Tu vi bằng 24 giờ tu luyện nền chuẩn tại Không Huyền · dược tải+20 · không qua đại cảnh giới tự động |
| Luyện Bổ Khuyết Nguyên Đan → Bổ Khuyết Nguyên Đan | Nguyên Anh · luyện đan cấp 30 | nhiệm vụ nghề tại Nguyên Anh ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 5 Hoàng Cốt Căn, 2 Xích Dương Sâm, 1 Tinh chất khu bậc 3 | 8.000 linh thạch · 15 phút | Bù tối đa 15% T trong lần thử đúng bước · mỗi gói cung cấp lượng thiếu được tính trong màn dùng đan, không tạo phần tu vi dự trữ · tuân điều kiện q và chứng nhận |
| Luyện Bổ Khuyết Niết Đan → Bổ Khuyết Niết Đan | Khuy Niết · luyện đan cấp 60 | nhiệm vụ nghề tại Khuy Niết ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 8 Hư Linh Mộc, 2 Nguyệt Hoa Chi, 1 Tinh chất khu bậc 6 | 120.000 linh thạch · 30 phút | Bù tối đa 10% T trong lần thử đúng bước · mỗi gói cung cấp lượng thiếu được tính trong màn dùng đan, không tạo phần tu vi dự trữ · tuân điều kiện q và chứng nhận |
| Luyện Bổ Khuyết Không Đan → Bổ Khuyết Không Đan | Không Niết · luyện đan cấp 80 | nhiệm vụ nghề tại Không Niết ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 10 Tịch Lôi Liên, 2 Toái Tinh Liên, 1 Tinh chất khu bậc 8 | 800.000 linh thạch · 40 phút | Bù tối đa 5% T trong lần thử đúng bước · mỗi gói cung cấp lượng thiếu được tính trong màn dùng đan, không tạo phần tu vi dự trữ · tuân điều kiện q và chứng nhận |
| Luyện Hộ Anh Cố Bản Đan → Hộ Anh Cố Bản Đan | Nguyên Anh · luyện đan cấp 30 | nhiệm vụ nghề tại Nguyên Anh ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 5 Ngọc Tâm Chi, 2 Hàn Phách Lan, 1 Tinh chất khu bậc 3 | 8.000 linh thạch · 15 phút | Giảm 25% lượng tu vi mất khi thua, không cộng các đan bảo hộ · 1/lần thử |
| Luyện Tĩnh Đạo An Kiếp Đan → Tĩnh Đạo An Kiếp Đan | Khuy Niết · luyện đan cấp 60 | nhiệm vụ nghề tại Khuy Niết ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 8 Băng Tâm Quả, 2 Vong Ưu Hoa, 1 Tinh chất khu bậc 6 | 120.000 linh thạch · 30 phút | Giảm 50% lượng tu vi mất khi thua, không cộng các đan bảo hộ · 1/lần thử |
| Luyện Kháng Lôi Ngọc Đan → Kháng Lôi Ngọc Đan | Hóa Thần · luyện đan cấp 40 | nhiệm vụ nghề tại Hóa Thần ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 6 Lôi Tuệ Hoa, 2 Hàn Phách Lan, 1 Tinh chất khu bậc 4 | 20.000 linh thạch · 20 phút | kháng lôi 15% trong 45 s,1/lần thử |
| Luyện Dưỡng Hồn Thanh Minh Đan → Dưỡng Hồn Thanh Minh Đan | Anh Biến · luyện đan cấp 50 | nhiệm vụ nghề tại Anh Biến ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 7 U Hồn Thảo, 2 Băng Tâm Quả, 1 Tinh chất khu bậc 5 | 50.000 linh thạch · 25 phút | gỡ 2 suy hồn, hồi 60 s |
| Luyện Phục Nguyên Tục Tức Đan → Phục Nguyên Tục Tức Đan | Vấn Đỉnh · luyện đan cấp 50 | nhiệm vụ nghề tại Vấn Đỉnh ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 7 Xích Dương Sâm, 2 Nguyệt Hoa Chi, 1 Tinh chất khu bậc 5 | 50.000 linh thạch · 25 phút | hồi 20% HP trong 5 s, hồi 60 s |
| Luyện Cương Cốt Dưỡng Thể Đan → Cương Cốt Dưỡng Thể Đan | Nguyên Anh · luyện đan cấp 30 | nhiệm vụ nghề tại Nguyên Anh ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 5 Hoàng Cốt Căn, 2 Xích Dương Sâm, 1 Tinh chất khu bậc 3 | 8.000 linh thạch · 15 phút | thêm 20 điểm luyện thể luyện tập, không thêm sao tự động |
| Luyện Cổ Huyết Tinh Luyện Đan → Cổ Huyết Tinh Luyện Đan | Vấn Đỉnh · luyện đan cấp 50 | nhiệm vụ nghề tại Vấn Đỉnh ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 7 Thạch Huyết Đằng, 2 Tử Điện Diệp, 1 Tinh chất khu bậc 5 | 50.000 linh thạch · 25 phút | thêm 50 điểm Cổ huyết, không thay chứng khảo nghiệm |
| Luyện Ngự Ma Tĩnh Tâm Đan → Ngự Ma Tĩnh Tâm Đan | Nguyên Anh · luyện đan cấp 30 | nhiệm vụ nghề tại Nguyên Anh ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 5 Hàn Phách Lan, 2 Ngọc Tâm Chi, 1 Tinh chất khu bậc 3 | 8.000 linh thạch · 15 phút | Đan điều tiết Ma Chướng ngoài trận, hồi sử dụng 30 phút. Tác dụng liên quan Ma Chướng áp dụng theo mục Ma tu. |
| Luyện Sát Tâm Điều Tức Đan → Sát Tâm Điều Tức Đan | Hóa Thần · luyện đan cấp 40 | nhiệm vụ nghề tại Hóa Thần ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 6 Thạch Huyết Đằng, 2 Băng Tâm Quả, 1 Tinh chất khu bậc 4 | 20.000 linh thạch · 20 phút | Đan hỗ trợ chuẩn bị cho thử thách Ma tu. Tác dụng liên quan Ma Chướng áp dụng theo mục Ma tu. |
| Luyện Hồn Khế An Thần Đan → Hồn Khế An Thần Đan | Khuy Niết · luyện đan cấp 60 | nhiệm vụ nghề tại Khuy Niết ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 8 U Hồn Thảo, 2 Nguyệt Hoa Chi, 1 Tinh chất khu bậc 6 | 120.000 linh thạch · 30 phút | Hồi năm linh lực đầu trận, tối đa một viên cho một lần thử. Tác dụng liên quan Ma Chướng áp dụng theo mục Ma tu. |
| Luyện Nghịch Thể Hộ Tâm Đan → Nghịch Thể Hộ Tâm Đan | Toái Niết · luyện đan cấp 70 | nhiệm vụ nghề tại Toái Niết ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 9 Cổ Dương Quả, 2 Hoàng Cốt Căn, 1 Tinh chất khu bậc 7 | 300.000 linh thạch · 35 phút | đòn tự tiêu HP đầu giảm 50%,1/lần thử |
| Luyện Thông Mạch Dưỡng Ngọc Đan → Thông Mạch Dưỡng Ngọc Đan | Nguyên Anh · luyện đan cấp 30 | nhiệm vụ nghề tại Nguyên Anh ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 5 Hoàng Cốt Căn, 2 Hàn Phách Lan, 1 Tinh chất khu bậc 3 | 8.000 linh thạch · 15 phút | 1 đơn vị Thông Mạch Đan dùng cho nút mạch |
| Luyện Tục Mạch Hoàn Nguyên Đan → Tục Mạch Hoàn Nguyên Đan | Hóa Thần · luyện đan cấp 40 | nhiệm vụ nghề tại Hóa Thần ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 6 Băng Tâm Quả, 2 Ngọc Tâm Chi, 1 Tinh chất khu bậc 4 | 20.000 linh thạch · 20 phút | hoàn 20% phí đổi lõi, không reset nghiên cứu, hồi 24 h |
| Luyện Khế Linh Dưỡng Tâm Đan → Khế Linh Dưỡng Tâm Đan | Nguyên Anh · luyện đan cấp 30 | nhiệm vụ nghề tại Nguyên Anh ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 5 Ngọc Tâm Chi, 2 Xích Dương Sâm, 1 Tinh chất khu bậc 3 | 8.000 linh thạch · 15 phút | cộng 10 thân thiết pet, giới hạn 2/ngày |
| Luyện Đồng Tâm Thanh Tức Đan → Đồng Tâm Thanh Tức Đan | Hóa Thần · luyện đan cấp 40 | nhiệm vụ nghề tại Hóa Thần ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 6 Băng Tâm Quả, 2 Lôi Tuệ Hoa, 1 Tinh chất khu bậc 4 | 20.000 linh thạch · 20 phút | quà đúng sở thích+10 thiện cảm, giới hạn chung 30/ngày |
| Luyện Cố Đạo Dưỡng Thương Đan → Cố Đạo Dưỡng Thương Đan | Không Niết · luyện đan cấp 80 | nhiệm vụ nghề tại Không Niết ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 10 Tịch Lôi Liên, 2 Toái Tinh Liên, 1 Tinh chất khu bậc 8 | 800.000 linh thạch · 40 phút | Giảm 25% lượng tu vi mất khi thua, không cộng các đan bảo hộ · 1/lần thử |
| Luyện Chứng Tâm Giới Nguyên Đan → Chứng Tâm Giới Nguyên Đan | Không Kiếp · luyện đan cấp 100 | nhiệm vụ nghề tại Không Kiếp ·  đổi 5 công huân nghề cùng bậc nếu đã qua chương | 12 Chứng Đạo Hoa, 2 Giới Tâm Quả, 1 Tinh chất khu bậc 10 | 5.000.000 linh thạch · 50 phút | trước chứng đạo cho khiên 10% HP đầu mỗi pha, tối đa 3 pha |

#### Trang bị

| Công thức → thành phẩm | Điều kiện | Học công thức | Nguyên liệu | Phí · thời gian | Công dụng |
| --- | --- | --- | --- | --- | --- |
| Rèn Tàng Phong Kiếm → Tàng Phong Kiếm | Nguyên Anh · luyện khí cấp 30 | vượt Mộ Đan Tàn Ảnh lần đầu hoặc đổi 10 ấn bí cảnh | 20 Nguyên Tủy Ngọc, 5 Tinh chất khu bậc 3, 5 Tinh luyện thạch bậc 3 | 32.000 linh thạch · 60 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |
| Rèn Tàng Phong Bội → Tàng Phong Bội | Nguyên Anh · luyện khí cấp 30 | vượt Mộ Đan Tàn Ảnh lần đầu hoặc đổi 10 ấn bí cảnh | 20 Nguyên Tủy Ngọc, 5 Tinh chất khu bậc 3, 5 Tinh luyện thạch bậc 3 | 32.000 linh thạch · 60 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |
| Rèn Thừa Lôi Trượng → Thừa Lôi Trượng | Hóa Thần · luyện khí cấp 40 | vượt Lôi Trì Phong Ấn lần đầu hoặc đổi 10 ấn bí cảnh | 20 Hóa Linh Kim, 5 Tinh chất khu bậc 4, 5 Tinh luyện thạch bậc 4 | 80.000 linh thạch · 80 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |
| Rèn Thừa Lôi Bội → Thừa Lôi Bội | Hóa Thần · luyện khí cấp 40 | vượt Lôi Trì Phong Ấn lần đầu hoặc đổi 10 ấn bí cảnh | 20 Hóa Linh Kim, 5 Tinh chất khu bậc 4, 5 Tinh luyện thạch bậc 4 | 80.000 linh thạch · 80 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |
| Rèn Huyền Cốt Quyền Sáo → Huyền Cốt Quyền Sáo | Nguyên Anh · luyện khí cấp 30 | vượt Huyền Cốt Động lần đầu hoặc đổi 10 ấn bí cảnh | 20 Nguyên Tủy Ngọc, 5 Tinh chất khu bậc 3, 5 Tinh luyện thạch bậc 3 | 32.000 linh thạch · 60 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |
| Rèn Huyền Cốt Bội → Huyền Cốt Bội | Nguyên Anh · luyện khí cấp 30 | vượt Huyền Cốt Động lần đầu hoặc đổi 10 ấn bí cảnh | 20 Nguyên Tủy Ngọc, 5 Tinh chất khu bậc 3, 5 Tinh luyện thạch bậc 3 | 32.000 linh thạch · 60 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |
| Rèn Tịch Hồn Phiên → Tịch Hồn Phiên | Anh Biến · luyện khí cấp 50 | vượt U Đăng Cổ Các lần đầu hoặc đổi 10 ấn bí cảnh | 20 Tiên Tức Sa, 5 Tinh chất khu bậc 5, 5 Tinh luyện thạch bậc 5 | 200.000 linh thạch · 100 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |
| Rèn Tịch Hồn Bội → Tịch Hồn Bội | Anh Biến · luyện khí cấp 50 | vượt U Đăng Cổ Các lần đầu hoặc đổi 10 ấn bí cảnh | 20 Tiên Tức Sa, 5 Tinh chất khu bậc 5, 5 Tinh luyện thạch bậc 5 | 200.000 linh thạch · 100 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |
| Rèn Thiên Văn Trận Bàn → Thiên Văn Trận Bàn | Vấn Đỉnh · luyện khí cấp 50 | vượt Vạn Cấm Lưu Lang lần đầu hoặc đổi 10 ấn bí cảnh | 20 Tiên Tức Sa, 5 Tinh chất khu bậc 5, 5 Tinh luyện thạch bậc 5 | 200.000 linh thạch · 100 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |
| Rèn Thiên Văn Bội → Thiên Văn Bội | Vấn Đỉnh · luyện khí cấp 50 | vượt Vạn Cấm Lưu Lang lần đầu hoặc đổi 10 ấn bí cảnh | 20 Tiên Tức Sa, 5 Tinh chất khu bậc 5, 5 Tinh luyện thạch bậc 5 | 200.000 linh thạch · 100 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |
| Rèn Đoạn Giới Kiếm → Đoạn Giới Kiếm | Khuy Niết · luyện khí cấp 60 | vượt Đoạn Giới Kiếm Trủng lần đầu hoặc đổi 10 ấn bí cảnh | 20 Khuy Giới Thạch, 5 Tinh chất khu bậc 6, 5 Tinh luyện thạch bậc 6 | 480.000 linh thạch · 120 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |
| Rèn Đoạn Giới Bội → Đoạn Giới Bội | Khuy Niết · luyện khí cấp 60 | vượt Đoạn Giới Kiếm Trủng lần đầu hoặc đổi 10 ấn bí cảnh | 20 Khuy Giới Thạch, 5 Tinh chất khu bậc 6, 5 Tinh luyện thạch bậc 6 | 480.000 linh thạch · 120 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |
| Rèn Táng Lôi Chùy → Táng Lôi Chùy | Toái Niết · luyện khí cấp 70 | vượt Táng Lôi Tinh Uyên lần đầu hoặc đổi 10 ấn bí cảnh | 20 Toái Niết Tinh, 5 Tinh chất khu bậc 7, 5 Tinh luyện thạch bậc 7 | 1.200.000 linh thạch · 140 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |
| Rèn Táng Lôi Bội → Táng Lôi Bội | Toái Niết · luyện khí cấp 70 | vượt Táng Lôi Tinh Uyên lần đầu hoặc đổi 10 ấn bí cảnh | 20 Toái Niết Tinh, 5 Tinh chất khu bậc 7, 5 Tinh luyện thạch bậc 7 | 1.200.000 linh thạch · 140 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |
| Rèn Cổ Diệu Chiến Phủ → Cổ Diệu Chiến Phủ | Không Niết · luyện khí cấp 80 | vượt Cổ Diệu Phế Thành lần đầu hoặc đổi 10 ấn bí cảnh | 20 Không Tâm Ngọc, 5 Tinh chất khu bậc 8, 5 Tinh luyện thạch bậc 8 | 3.200.000 linh thạch · 160 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |
| Rèn Cổ Diệu Bội → Cổ Diệu Bội | Không Niết · luyện khí cấp 80 | vượt Cổ Diệu Phế Thành lần đầu hoặc đổi 10 ấn bí cảnh | 20 Không Tâm Ngọc, 5 Tinh chất khu bậc 8, 5 Tinh luyện thạch bậc 8 | 3.200.000 linh thạch · 160 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |
| Rèn Vô Sinh Hồn Linh → Vô Sinh Hồn Linh | Không Linh · luyện khí cấp 90 | vượt Vô Sinh Mộng Vực lần đầu hoặc đổi 10 ấn bí cảnh | 20 Huyền Kiếp Kim, 5 Tinh chất khu bậc 9, 5 Tinh luyện thạch bậc 9 | 8.000.000 linh thạch · 180 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |
| Rèn Vô Sinh Bội → Vô Sinh Bội | Không Linh · luyện khí cấp 90 | vượt Vô Sinh Mộng Vực lần đầu hoặc đổi 10 ấn bí cảnh | 20 Huyền Kiếp Kim, 5 Tinh chất khu bậc 9, 5 Tinh luyện thạch bậc 9 | 8.000.000 linh thạch · 180 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |
| Rèn Quy Tắc Cấm Xích → Quy Tắc Cấm Xích | Không Huyền · luyện khí cấp 90 | vượt Quy Tắc Thiên Cung lần đầu hoặc đổi 10 ấn bí cảnh | 20 Huyền Kiếp Kim, 5 Tinh chất khu bậc 9, 5 Tinh luyện thạch bậc 9 | 8.000.000 linh thạch · 180 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |
| Rèn Quy Tắc Bội → Quy Tắc Bội | Không Huyền · luyện khí cấp 90 | vượt Quy Tắc Thiên Cung lần đầu hoặc đổi 10 ấn bí cảnh | 20 Huyền Kiếp Kim, 5 Tinh chất khu bậc 9, 5 Tinh luyện thạch bậc 9 | 8.000.000 linh thạch · 180 phút | Trang bị mới +0, khóa giao dịch sau khi mặc |

#### Phôi pháp bảo

| Công thức → thành phẩm | Điều kiện | Học công thức | Nguyên liệu | Phí · thời gian | Công dụng |
| --- | --- | --- | --- | --- | --- |
| Đúc Tàng Hồn Cổ Phiên → Tàng Hồn Cổ Phiên | Nguyên Anh · luyện khí cấp 30 | cổ vật khảo chứng bậc 1 ·  chỉ số bậc theo đồ giám pháp bảo nếu cao hơn | 30 Nguyên Tủy Ngọc, 10 Tinh chất khu bậc 3, 20 Cảm ngộ kết tinh | 48.000 linh thạch · 90 phút | pháp bảo phôi, cần kích hoạt · không nhận thêm vị trí kích hoạt |
| Đúc Thiên Cấm Khế Kỳ → Thiên Cấm Khế Kỳ | Nguyên Anh · luyện khí cấp 30 | cổ vật khảo chứng bậc 2 ·  chỉ số bậc theo đồ giám pháp bảo nếu cao hơn | 30 Nguyên Tủy Ngọc, 10 Tinh chất khu bậc 3, 20 Cảm ngộ kết tinh | 48.000 linh thạch · 90 phút | pháp bảo phôi, cần kích hoạt · không nhận thêm vị trí kích hoạt |
| Đúc Trấn Nhạc Huyền Ấn → Trấn Nhạc Huyền Ấn | Hóa Thần · luyện khí cấp 40 | cổ vật khảo chứng bậc 3 ·  chỉ số bậc theo đồ giám pháp bảo nếu cao hơn | 30 Hóa Linh Kim, 10 Tinh chất khu bậc 4, 20 Cảm ngộ kết tinh | 120.000 linh thạch · 120 phút | pháp bảo phôi, cần kích hoạt · không nhận thêm vị trí kích hoạt |
| Đúc Định Hồn Đồng Kính → Định Hồn Đồng Kính | Hóa Thần · luyện khí cấp 40 | cổ vật khảo chứng bậc 4 ·  chỉ số bậc theo đồ giám pháp bảo nếu cao hơn | 30 Hóa Linh Kim, 10 Tinh chất khu bậc 4, 20 Cảm ngộ kết tinh | 120.000 linh thạch · 120 phút | pháp bảo phôi, cần kích hoạt · không nhận thêm vị trí kích hoạt |
| Đúc Phá Vân Kiếm Hạp → Phá Vân Kiếm Hạp | Anh Biến · luyện khí cấp 50 | cổ vật khảo chứng bậc 5 ·  chỉ số bậc theo đồ giám pháp bảo nếu cao hơn | 30 Tiên Tức Sa, 10 Tinh chất khu bậc 5, 20 Cảm ngộ kết tinh | 300.000 linh thạch · 150 phút | pháp bảo phôi, cần kích hoạt · không nhận thêm vị trí kích hoạt |
| Đúc Lôi Nguyên Cổ Đỉnh → Lôi Nguyên Cổ Đỉnh | Anh Biến · luyện khí cấp 50 | cổ vật khảo chứng bậc 6 ·  chỉ số bậc theo đồ giám pháp bảo nếu cao hơn | 30 Tiên Tức Sa, 10 Tinh chất khu bậc 5, 20 Cảm ngộ kết tinh | 300.000 linh thạch · 150 phút | pháp bảo phôi, cần kích hoạt · không nhận thêm vị trí kích hoạt |
| Đúc Ngự Triều Huyền Bình → Ngự Triều Huyền Bình | Vấn Đỉnh · luyện khí cấp 50 | cổ vật khảo chứng bậc 7 ·  chỉ số bậc theo đồ giám pháp bảo nếu cao hơn | 30 Tiên Tức Sa, 10 Tinh chất khu bậc 5, 20 Cảm ngộ kết tinh | 300.000 linh thạch · 150 phút | pháp bảo phôi, cần kích hoạt · không nhận thêm vị trí kích hoạt |
| Đúc Cổ Mạch Linh Chung → Cổ Mạch Linh Chung | Vấn Đỉnh · luyện khí cấp 50 | cổ vật khảo chứng bậc 8 ·  chỉ số bậc theo đồ giám pháp bảo nếu cao hơn | 30 Tiên Tức Sa, 10 Tinh chất khu bậc 5, 20 Cảm ngộ kết tinh | 300.000 linh thạch · 150 phút | pháp bảo phôi, cần kích hoạt · không nhận thêm vị trí kích hoạt |
| Đúc Nghịch Hà Hồn Đăng → Nghịch Hà Hồn Đăng | Khuy Niết · luyện khí cấp 60 | cổ vật khảo chứng bậc 9 ·  chỉ số bậc theo đồ giám pháp bảo nếu cao hơn | 30 Khuy Giới Thạch, 10 Tinh chất khu bậc 6, 20 Cảm ngộ kết tinh | 720.000 linh thạch · 180 phút | pháp bảo phôi, cần kích hoạt · không nhận thêm vị trí kích hoạt |
| Đúc Thôn Pháp Tam Xoa → Thôn Pháp Tam Xoa | Tịnh Niết · luyện khí cấp 70 | cổ vật khảo chứng bậc 10 ·  chỉ số bậc theo đồ giám pháp bảo nếu cao hơn | 30 Toái Niết Tinh, 10 Tinh chất khu bậc 7, 20 Cảm ngộ kết tinh | 1.800.000 linh thạch · 210 phút | pháp bảo phôi, cần kích hoạt · không nhận thêm vị trí kích hoạt |

#### Thức ăn khế linh

| Công thức → thành phẩm | Điều kiện | Học công thức | Nguyên liệu | Phí · thời gian | Công dụng |
| --- | --- | --- | --- | --- | --- |
| Khế Linh Thực bậc 1 → Khế Linh Thực bậc 1 ×5 | Trúc Cơ · luyện đan cấp 10 | khế thú học bậc 1 ·  lần đầu mở khu tặng công thức | 2 Tinh chất khu bậc 1, 3 Thanh Tủy Thảo | 500 linh thạch · 10 phút | nguyên liệu E2/E3 · không tăng số lượng actor |
| Khế Linh Thực bậc 2 → Khế Linh Thực bậc 2 ×5 | Kết Đan · luyện đan cấp 20 | khế thú học bậc 2 ·  lần đầu mở khu tặng công thức | 2 Tinh chất khu bậc 2, 3 Ngọc Tâm Chi | 1.500 linh thạch · 20 phút | nguyên liệu E2/E3 · không tăng số lượng actor |
| Khế Linh Thực bậc 3 → Khế Linh Thực bậc 3 ×5 | Nguyên Anh · luyện đan cấp 30 | khế thú học bậc 3 ·  lần đầu mở khu tặng công thức | 2 Tinh chất khu bậc 3, 3 Hoàng Cốt Căn | 4.000 linh thạch · 30 phút | nguyên liệu E2/E3 · không tăng số lượng actor |
| Khế Linh Thực bậc 4 → Khế Linh Thực bậc 4 ×5 | Hóa Thần · luyện đan cấp 40 | khế thú học bậc 4 ·  lần đầu mở khu tặng công thức | 2 Tinh chất khu bậc 4, 3 Lôi Tuệ Hoa | 10.000 linh thạch · 40 phút | nguyên liệu E2/E3 · không tăng số lượng actor |
| Khế Linh Thực bậc 5 → Khế Linh Thực bậc 5 ×5 | Vấn Đỉnh · luyện đan cấp 50 | khế thú học bậc 5 ·  lần đầu mở khu tặng công thức | 2 Tinh chất khu bậc 5, 3 Tử Điện Diệp | 25.000 linh thạch · 50 phút | nguyên liệu E2/E3 · không tăng số lượng actor |
| Khế Linh Thực bậc 6 → Khế Linh Thực bậc 6 ×5 | Khuy Niết · luyện đan cấp 60 | khế thú học bậc 6 ·  lần đầu mở khu tặng công thức | 2 Tinh chất khu bậc 6, 3 Minh Lôi Quả | 60.000 linh thạch · 60 phút | nguyên liệu E2/E3 · không tăng số lượng actor |
| Khế Linh Thực bậc 7 → Khế Linh Thực bậc 7 ×5 | Toái Niết · luyện đan cấp 70 | khế thú học bậc 7 ·  lần đầu mở khu tặng công thức | 2 Tinh chất khu bậc 7, 3 Cổ Dương Quả | 150.000 linh thạch · 70 phút | nguyên liệu E2/E3 · không tăng số lượng actor |
| Khế Linh Thực bậc 8 → Khế Linh Thực bậc 8 ×5 | Không Niết · luyện đan cấp 80 | khế thú học bậc 8 ·  lần đầu mở khu tặng công thức | 2 Tinh chất khu bậc 8, 3 Tịch Lôi Liên | 400.000 linh thạch · 80 phút | nguyên liệu E2/E3 · không tăng số lượng actor |
| Khế Linh Thực bậc 9 → Khế Linh Thực bậc 9 ×5 | Không Huyền · luyện đan cấp 90 | khế thú học bậc 9 ·  lần đầu mở khu tặng công thức | 2 Tinh chất khu bậc 9, 3 Nguyên Sơ Chi | 1.000.000 linh thạch · 90 phút | nguyên liệu E2/E3 · không tăng số lượng actor |
| Khế Linh Thực bậc 10 → Khế Linh Thực bậc 10 ×5 | Không Kiếp · luyện đan cấp 100 | khế thú học bậc 10 ·  lần đầu mở khu tặng công thức | 2 Tinh chất khu bậc 10, 3 Giới Tâm Quả | 2.500.000 linh thạch · 100 phút | nguyên liệu E2/E3 · không tăng số lượng actor |

#### Dưỡng thể và kinh mạch

| Công thức → thành phẩm | Điều kiện | Học công thức | Nguyên liệu | Phí · thời gian | Công dụng |
| --- | --- | --- | --- | --- | --- |
| Mạch Ngọc Kết Tinh → Mạch Ngọc Kết Tinh | Nguyên Anh · luyện khí cấp 30 | nhiệm vụ mạch bậc 3 | 5 Mạch ngọc, 4 Nguyên Tủy Ngọc, 2 Hoàng Cốt Căn | 16.000 linh thạch · 36 phút | 5 mạch ngọc nguyên liệu → 1 bó, mở khóa nút cần 5 · không tạo rút/nạp nhận thêm |
| Cổ Huyết Tinh Cao → Cổ Huyết Tinh Cao | Hóa Thần · luyện đan cấp 40 | nhiệm vụ cổ thể bậc 4 | 5 Cổ huyết tinh, 4 Hóa Linh Kim, 2 Thạch Huyết Đằng | 40.000 linh thạch · 48 phút | thêm 10 luyện tập huyết khí, không tự tăng sao |
| Tinh Văn Khắc Phiến → Tinh Văn Khắc Phiến | Anh Biến · luyện khí cấp 50 | nhiệm vụ cổ thể bậc 4 | 5 Cổ huyết tinh, 4 Tiên Tức Sa, 2 Tử Điện Diệp | 100.000 linh thạch · 60 phút | 1 chứng vật nuôi pháp bảo, không thay chứng chiến dịch |
| Cương Cốt Tủy Dịch → Cương Cốt Tủy Dịch | Nguyên Anh · luyện đan cấp 30 | nhiệm vụ cổ thể bậc 5 | 5 Cổ huyết tinh, 4 Nguyên Tủy Ngọc, 2 Xích Dương Sâm | 16.000 linh thạch · 36 phút | tăng 10 tiến độ tôi cốt trong cấp hiện tại |
| Dưỡng Thần Ngọc Tủy → Dưỡng Thần Ngọc Tủy | Hóa Thần · luyện khí cấp 40 | nhiệm vụ mạch bậc 5 | 5 Mạch ngọc, 4 Hóa Linh Kim, 2 Băng Tâm Quả | 40.000 linh thạch · 48 phút | dùng nâng lõi đan điền, quy đổi 1 đơn vị tinh chất |
| Nguyên Phủ Định Tâm Hương → Nguyên Phủ Định Tâm Hương | Hóa Thần · luyện đan cấp 40 | nhiệm vụ mạch bậc 6 | 5 Mạch ngọc, 4 Hóa Linh Kim, 2 Lôi Tuệ Hoa | 40.000 linh thạch · 48 phút | giảm chi phí linh thạch nâng lõi tiếp theo 5%,1 lần/ngày |
| Cổ Tâm Hộ Giáp Cao → Cổ Tâm Hộ Giáp Cao | Vấn Đỉnh · luyện khí cấp 50 | nhiệm vụ cổ thể bậc 6 | 5 Cổ huyết tinh, 4 Tiên Tức Sa, 2 Nguyệt Hoa Chi | 100.000 linh thạch · 60 phút | cho kháng phá thế 10% trong 1 trận thử, không dùng PvP |
| Tinh Huyết Quy Nguyên Tán → Tinh Huyết Quy Nguyên Tán | Tịnh Niết · luyện đan cấp 70 | nhiệm vụ cổ thể bậc 7 | 5 Cổ huyết tinh, 4 Toái Niết Tinh, 2 Dạ Mộng Quả | 600.000 linh thạch · 84 phút | hoàn 5% HP sau thử luyện, không hoàn tu vi thất bại |
| Đạo Cung Minh Thần Hương → Đạo Cung Minh Thần Hương | Vấn Đỉnh · luyện khí cấp 50 | nhiệm vụ mạch bậc 7 | 5 Mạch ngọc, 4 Tiên Tức Sa, 2 Vong Ưu Hoa | 100.000 linh thạch · 60 phút | thêm 10 cảm ngộ khóa giao dịch từ nghề, giới hạn 1/ngày |
| Hợp Mạch Chứng Tín → Hợp Mạch Chứng Tín | Nguyên Anh · luyện đan cấp 30 | nhiệm vụ mạch bậc 8 | 5 Mạch ngọc, 4 Nguyên Tủy Ngọc, 2 Hàn Phách Lan | 16.000 linh thạch · 36 phút | chứng craft cho nút Hợp, không tự mở node |

#### Phù và trận kỳ

| Công thức → thành phẩm | Điều kiện | Học công thức | Nguyên liệu | Phí · thời gian | Công dụng |
| --- | --- | --- | --- | --- | --- |
| Phong Lôi Phù → Phong Lôi Phù | Kết Đan · chế phù cấp 20 | nghề phù/trận cấp 20 | 3 Linh chỉ, 2 Cấm mặc, 2 Hàn Văn Đồng | 3.000 linh thạch · 16 phút | chặn 1 đòn lôi thường · không chặn thiên kiếp bắt buộc |
| Hộ Khế Phù → Hộ Khế Phù | Nguyên Anh · chế phù cấp 30 | nghề phù/trận cấp 30 | 3 Linh chỉ, 2 Cấm mặc, 2 Nguyên Tủy Ngọc | 8.000 linh thạch · 24 phút | khiên 8% HP đầu trận săn |
| Tịnh Sát Phù → Tịnh Sát Phù | Nguyên Anh · chế phù cấp 30 | nghề phù/trận cấp 30 | 3 Linh chỉ, 2 Cấm mặc, 2 Nguyên Tủy Ngọc | 8.000 linh thạch · 24 phút | Phù thanh tẩy trong thử luyện Ma tu. Tác dụng liên quan Ma Chướng áp dụng theo mục Ma tu. |
| Định Ảnh Phù → Định Ảnh Phù | Hóa Thần · chế phù cấp 40 | nghề phù/trận cấp 40 | 3 Linh chỉ, 2 Cấm mặc, 2 Hóa Linh Kim | 20.000 linh thạch · 32 phút | đòn đầu lên phân ảnh+100% hệ số, không áp lên hero PvP |
| Dẫn Linh Trận Kỳ → Dẫn Linh Trận Kỳ | Hóa Thần · trận pháp cấp 40 | nghề phù/trận cấp 40 | 3 Linh chỉ, 2 Cấm mặc, 2 Hóa Linh Kim | 20.000 linh thạch · 32 phút | tăng 5% tốc độ tu luyện nền trong 2 giờ, không chồng cùng hiệu ứng có lợi |
| Tỏa Triều Trận Kỳ → Tỏa Triều Trận Kỳ | Anh Biến · trận pháp cấp 50 | nghề phù/trận cấp 50 | 3 Linh chỉ, 2 Cấm mặc, 2 Tiên Tức Sa | 50.000 linh thạch · 40 phút | giảm áp suất map thủy 10 một lần |
| Hồi Tức Trận Bàn → Hồi Tức Trận Bàn | Anh Biến · trận pháp cấp 50 | nghề phù/trận cấp 50 | 3 Linh chỉ, 2 Cấm mặc, 2 Tiên Tức Sa | 50.000 linh thạch · 40 phút | hồi 3 linh lực mỗi 10 s trong 30 s,1/lần thử |
| Thú Khế An Tâm Phù → Thú Khế An Tâm Phù | Vấn Đỉnh · trận pháp cấp 50 | nghề phù/trận cấp 60 | 3 Linh chỉ, 2 Cấm mặc, 2 Tiên Tức Sa | 50.000 linh thạch · 48 phút | tăng 5 điểm ổn định khế trong encounter, không đổi tỷ lệ pet ngẫu nhiên |
| Kháng Huyền Kiếp Phù → Kháng Huyền Kiếp Phù | Không Huyền · trận pháp cấp 90 | nghề phù/trận cấp 60 | 3 Linh chỉ, 2 Cấm mặc, 2 Huyền Kiếp Kim | 2.000.000 linh thạch · 48 phút | giảm 8% sát thương một loại kiếp đã chọn trong 1 lần thử |
| Ổn Định Khí Văn Ấn → Ổn Định Khí Văn Ấn | Trúc Cơ · trận pháp cấp 10 | nhiệm vụ cường hóa Trúc Cơ ·  một công thức dùng các mốc với số lượng 1/2/3/4 | 3 Linh chỉ, 2 Cấm mặc, 2 Thanh Thiết Tinh | 1.000 linh thạch · 8 phút | nguyên liệu mốc+5/+10/+15/+20, không phải bảo hiểm RNG |

#### Linh điền, khế ước và động phủ

| Công thức → thành phẩm | Điều kiện | Học công thức | Nguyên liệu | Phí · thời gian | Công dụng |
| --- | --- | --- | --- | --- | --- |
| Linh Nhưỡng Dưỡng Căn → Linh Nhưỡng Dưỡng Căn | Trúc Cơ · trận pháp cấp 10 | nhiệm vụ động phủ/khế ước tại Trúc Cơ | 4 Linh nhưỡng, 10 Linh tuyền, 3 Thanh Thiết Tinh | 1.000 linh thạch · 15 phút | tăng 10% sản lượng 1 vụ, không cộng thuốc cùng nhóm |
| Hàn Tuyền Tưới Gốc → Hàn Tuyền Tưới Gốc | Nguyên Anh · trận pháp cấp 30 | nhiệm vụ động phủ/khế ước tại Nguyên Anh | 4 Linh nhưỡng, 10 Linh tuyền, 3 Nguyên Tủy Ngọc | 8.000 linh thạch · 45 phút | vật liệu mở ô Hàn tuyền |
| Lôi Trì Dẫn Mạch Thạch → Lôi Trì Dẫn Mạch Thạch | Hóa Thần · trận pháp cấp 40 | nhiệm vụ động phủ/khế ước tại Hóa Thần | 4 Linh nhưỡng, 10 Linh tuyền, 3 Hóa Linh Kim | 20.000 linh thạch · 60 phút | vật liệu mở ô Lôi trì |
| Âm Viên Tịnh Vụ Đăng → Âm Viên Tịnh Vụ Đăng | Anh Biến · trận pháp cấp 50 | nhiệm vụ động phủ/khế ước tại Anh Biến | 4 Linh nhưỡng, 10 Linh tuyền, 3 Tiên Tức Sa | 50.000 linh thạch · 75 phút | vật liệu mở ô Âm viên |
| Dương Viên Tụ Nhật Thạch → Dương Viên Tụ Nhật Thạch | Nguyên Anh · trận pháp cấp 30 | nhiệm vụ động phủ/khế ước tại Nguyên Anh | 4 Linh nhưỡng, 10 Linh tuyền, 3 Nguyên Tủy Ngọc | 8.000 linh thạch · 45 phút | vật liệu mở ô Dương viên |
| Hư Viên Định Giới Trụ → Hư Viên Định Giới Trụ | Khuy Niết · trận pháp cấp 60 | nhiệm vụ động phủ/khế ước tại Khuy Niết | 4 Linh nhưỡng, 10 Linh tuyền, 3 Khuy Giới Thạch | 120.000 linh thạch · 90 phút | vật liệu mở ô Hư viên |
| Hộ Điền Trận Kỳ → Hộ Điền Trận Kỳ | Trúc Cơ · trận pháp cấp 10 | nhiệm vụ động phủ/khế ước tại Trúc Cơ | 4 Linh nhưỡng, 10 Linh tuyền, 3 Thanh Thiết Tinh | 1.000 linh thạch · 15 phút | bỏ hiệu ứng bất lợi sự kiện sâu linh, không tăng vượt 15% bonus |
| Dưỡng Chủng Ngọc Hạp → Dưỡng Chủng Ngọc Hạp | Trúc Cơ · luyện khí cấp 10 | nhiệm vụ động phủ/khế ước tại Trúc Cơ | 4 Linh nhưỡng, 10 Linh tuyền, 3 Thanh Thiết Tinh | 1.000 linh thạch · 15 phút | chế hộp lưu 10 hạt giống, không tạo hạt miễn phí |
| Khế Ước Đồng Tâm Hạp → Khế Ước Đồng Tâm Hạp | Nguyên Anh · luyện khí cấp 30 | nhiệm vụ động phủ/khế ước tại Nguyên Anh | 4 Linh nhưỡng, 10 Linh tuyền, 3 Nguyên Tủy Ngọc | 8.000 linh thạch · 45 phút | đạo cụ lễ kết nghĩa/kết hôn, không cộng sức mạnh riêng |
| Tinh Mộc Trang Trí Kệ → Tinh Mộc Trang Trí Kệ | Hóa Thần · luyện khí cấp 40 | nhiệm vụ động phủ/khế ước tại Hóa Thần | 4 Linh nhưỡng, 10 Linh tuyền, 3 Hóa Linh Kim | 20.000 linh thạch · 60 phút | đồ trang trí động phủ, không tăng tốc độ offline |

Nguồn: [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

## 7. Pháp bảo

### 7.1. Năm pháp bảo có hồ sơ hình ảnh

Trạng thái nguồn: Đặc tả thiết kế.

Huyền Thiết Ấn, Thanh Phong Kiếm Hoàn, Tử Điện Lôi Châu, Cửu Cung Trận Bàn và U Minh Dẫn Hồn Đăng có tên, hình dáng và kỹ năng được ghi trong hồ sơ dự án. Trạng thái trong bảng phản ánh hồ sơ hình ảnh được đối chiếu ngày 21/10/2026.

| Pháp bảo | Kỹ năng trong đồ giám | Trạng thái hình ảnh theo hồ sơ | Nhận diện |
| --- | --- | --- | --- |
| Huyền Thiết Ấn | Trấn Ấn | Đã ghi nhận tích hợp | Ấn sắt đen vuông, núm hình rùa, cạnh khảm vàng cổ. |
| Thanh Phong Kiếm Hoàn | Kiếm Hoàn Trảm | Đã ghi nhận tích hợp | Quả cầu nhỏ bằng bạc lam, có ba lưỡi kiếm tí hon xoay quanh. Tên này và Thanh Phong Kiếm là hai mục riêng trong hồ sơ. |
| Tử Điện Lôi Châu | Lôi Châu Chấn | Đã ghi nhận tích hợp | Viên châu tím trong, lõi có một tia sét trắng tím. |
| Cửu Cung Trận Bàn | Trận Bàn Phong Cấm | Đã lập yêu cầu vẽ | Đĩa tròn bằng ngọc xanh mực khảm vàng cổ. Chín ô trên mặt đĩa, mỗi ô có một hạt ngọc. |
| U Minh Dẫn Hồn Đăng | Dẫn Hồn Chiếu | Đã lập yêu cầu vẽ | Đèn sáu mặt bằng đồng xanh gỉ, có lửa hồn lục lam, quai xích ngắn và tua lụa chàm. Tên Đăng Lung trong danh sách ứng viên cần đối chiếu riêng. |

Thanh Phong Kiếm Hoàn và Thanh Phong Kiếm có hồ sơ tên riêng. Đăng Lung cũng cần xác minh tên tương ứng trước khi gộp với U Minh Dẫn Hồn Đăng. Cơ chế gây sát thương, nguồn nhận, nguyên liệu nuôi dưỡng và điều kiện dùng năm món này cần đối chiếu dữ liệu gameplay của máy chủ.

Nguồn: [SRC-05](#src-05-hồ-sơ-pháp-bảo-tiên-nghịch-và-vòng-quay), [SRC-06](#src-06-hồ-sơ-hình-tượng-pháp-bảo).

[Về mục lục](#mục-lục)

### 7.2. Pháp bảo bản mệnh và tiến trình nuôi dưỡng

Trạng thái nguồn: Đặc tả thiết kế.

Pháp bảo bản mệnh mở từ Kết Đan theo thiết kế tu luyện. Nhân vật có một pháp bảo hoạt động và hai món lưu để đổi bộ thiết lập. Món đang hoạt động cung cấp thuộc tính và kỹ năng đặc trưng.

Pháp bảo được nuôi từ Tàn phôi lên Thức linh rồi Chân bảo. Mỗi nấc có hệ số kỹ năng tổng riêng. Các nhiệm vụ Khảo chứng và Khí linh nằm trong điều kiện phát triển pháp bảo.

#### Ba nấc nuôi dưỡng

| Nấc | Hệ số kỹ năng | Tài nguyên để lên nấc |
| --- | --- | --- |
| Tàn phôi | 70% hệ số gốc | Nhận hoặc chế tạo phôi, đáp ứng điều kiện mở của vật phẩm. |
| Thức linh | 100% hệ số gốc | 30 mảnh riêng, 10 tinh chất cùng bậc và phí 2 đơn vị chi phí của bậc. |
| Chân bảo | 115% hệ số gốc | 80 mảnh riêng, 30 tinh chất cùng bậc và phí 6 đơn vị chi phí của bậc. |

Ví dụ, kỹ năng có hệ số gốc 300% A sẽ đạt 210% A ở Tàn phôi, 300% A ở Thức linh và 345% A ở Chân bảo, trước khi áp dụng giảm trừ sát thương. A là sức công của chủ tương ứng với loại sát thương. H là HP tối đa của chủ.

#### Đơn vị chi phí linh thạch theo bậc tài nguyên

| Bậc tài nguyên | Một đơn vị chi phí |
| --- | --- |
| 1 | 1.000 linh thạch |
| 2 | 3.000 linh thạch |
| 3 | 8.000 linh thạch |
| 4 | 20.000 linh thạch |
| 5 | 50.000 linh thạch |
| 6 | 120.000 linh thạch |
| 7 | 300.000 linh thạch |
| 8 | 800.000 linh thạch |
| 9 | 2.000.000 linh thạch |
| 10 | 5.000.000 linh thạch |

Đơn vị chi phí trong bảng dùng để đọc công thức nuôi dưỡng. Chẳng hạn, pháp bảo bậc tài nguyên 3 có một đơn vị bằng 8.000 linh thạch. Phí lên Thức linh là 16.000, lên Chân bảo là 48.000 linh thạch. Các mức này là thông số cân bằng của hồ sơ thiết kế.

#### Kiếm phôi và mảnh pháp bảo

Mười pháp bảo đầu trong danh mục có công thức chế phôi. Mỗi phôi đều có đường tích mảnh chắc chắn. NPC khảo chứng đổi 5 ấn bí cảnh lấy 1 mảnh pháp bảo thuộc danh sách người chơi đã mở. Nhánh phần thưởng ngẫu nhiên của bí cảnh có tỷ lệ 5% nhận 2 mảnh, chọn đều một pháp bảo đủ điều kiện. Nếu chưa có loại phù hợp, phần thưởng thay bằng 10 khoáng cùng bậc.

Pháp bảo được ràng buộc với nhân vật khi hoàn tất nhận chủ. Phôi bậc cao chưa nhận chủ có thể thuộc diện đấu giá tùy nguồn, với điều kiện nguồn thưởng cho phép giao dịch. Vật phẩm nhiệm vụ độc bản giữ quy tắc khóa riêng.

#### Điều kiện Cổ Thần và giới hạn chiến đấu

Pháp bảo Cổ Thần yêu cầu cổ thể đủ số sao để kích hoạt cơ chế đặc trưng. Người luyện thể thuần có thể học Mô phỏng Cổ Ấn qua ba bài khôi mỗi bậc để tiếp cận cơ chế tương đương. Quy Nguyên Cổ Đạo Đỉnh còn cần chứng cuối hệ cổ đạo.

Thôn Pháp Tam Xoa hấp thu một đạn pháp thuật thông thường. Đòn diễn cảnh, thiên kiếp, đòn đã phản và tuyệt kỹ PvP nằm ngoài phạm vi hấp thu. Chủ hồn của Tàng Hồn Cổ Phiên hiện hữu như bóng hỗ trợ gắn với pháp bảo, còn quyền nhận thưởng vẫn thuộc chủ nhân.

Khi thi triển, pháp bảo xuất hiện từ điểm neo ở hông hoặc tay, lao đến mục tiêu rồi thu về. Khiên và kính có thể lơ lửng 3–6 giây. Kết quả kỹ năng được quyết định bởi luật chiến đấu của máy chủ.

Nguồn: [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 7.3. Danh mục 24 pháp bảo có thiết kế kỹ năng

Trạng thái nguồn: Đặc tả thiết kế.

Danh mục ghi rõ hướng tu, cảnh giới mở, phẩm, kỹ năng, thời gian hồi và nơi tích mảnh. Các trị số dưới đây là dữ liệu thiết kế dùng để triển khai và cân bằng.

A biểu thị sức công phù hợp loại sát thương, H biểu thị HP tối đa. Phá thế là tác động lên khả năng duy trì thế chiến đấu của đối thủ. Cột nguồn nêu số mảnh tạo phôi, còn chi phí nâng nấc nằm trong mục nuôi dưỡng. Các số Cổ Thần trong nguồn nhận chỉ mốc tiến trình của hệ Cổ Thần.

#### Mười pháp bảo có công thức chế phôi

| Pháp bảo | Lối tu | Mở ở · phẩm | Kỹ năng | Nguồn và số mảnh |
| --- | --- | --- | --- | --- |
| Tàng Hồn Cổ Phiên | Hồn | Nguyên Anh / Huyền | Chủ hồn xuất hiện 3 giây, đánh 3 đòn, mỗi đòn 90% A. Hồi 30 giây. | Mộ Đan Tàn Ảnh · 20 mảnh · Có công thức chế phôi |
| Thiên Cấm Khế Kỳ | Cấm trận | Nguyên Anh / Huyền | Đặt 2 cấm ấn. Khi người dùng trận pháp, ấn nổ gây 150% A. Hồi 28 giây. | Huyền Cốt Động · 25 mảnh · Có công thức chế phôi |
| Trấn Nhạc Huyền Ấn | Luyện thể | Hóa Thần / Địa | Nện 240% A và gây 20 điểm phá thế. Hồi 32 giây. | Lôi Trì Phong Ấn · 30 mảnh · Có công thức chế phôi |
| Định Hồn Đồng Kính | Hồn/đa dụng | Hóa Thần / Địa | Xóa một hiệu ứng có lợi thông thường của mục tiêu, gây 180% A. Hồi 30 giây. | U Đăng Cổ Các · 30 mảnh · Có công thức chế phôi |
| Phá Vân Kiếm Hạp | Kiếm | Anh Biến / Thiên | Phóng ba kiếm ảo, mỗi kiếm 110% A. Hồi 30 giây. | Vạn Cấm Lưu Lang · 40 mảnh · Có công thức chế phôi |
| Lôi Nguyên Cổ Đỉnh | Lôi | Anh Biến / Thiên | Hấp thu một đòn lôi thường rồi phản công 300% A. Hồi 34 giây. | Vạn Cấm Lưu Lang · 40 mảnh · Có công thức chế phôi |
| Ngự Triều Huyền Bình | Thủy/hỗ trợ | Vấn Đỉnh / Thiên | Hồi 12% H và giảm 8% công của địch trong 5 giây. Hồi 35 giây. | Đoạn Giới Kiếm Trủng · 45 mảnh · Có công thức chế phôi |
| Cổ Mạch Linh Chung | Luyện thể | Vấn Đỉnh / Thiên | Tạo khiên bằng 15% H, phản một đòn bằng 150% A. Hồi 36 giây. | Cổ Thần 4 · 45 mảnh · Có công thức chế phôi |
| Nghịch Hà Hồn Đăng | Ma tu | Khuy Niết / Thiên | Giảm 15 ma chướng và thiêu hồn trong 5 giây, mỗi giây 50% A. Hồi 36 giây. | Táng Lôi Tinh Uyên · 50 mảnh · Có công thức chế phôi |
| Thôn Pháp Tam Xoa | Cổ Thần | Tịnh Niết / Tiên | Hấp thu một đạn pháp thuật thông thường, sau đó phóng trả 350% A. Hồi 38 giây. | Cổ Thần 5 · 60 mảnh · Có công thức chế phôi |

#### Mười bốn pháp bảo còn lại

| Pháp bảo | Lối tu | Mở ở · phẩm | Kỹ năng | Nguồn và số mảnh |
| --- | --- | --- | --- | --- |
| Cổ Tinh Phá Pháp Thương | Cổ Thần | Toái Niết / Tiên | Đâm 400% A, bỏ qua 15% phòng ngự hiện hữu của mục tiêu. Hồi 40 giây. | Cổ Thần 6 · 80 mảnh |
| Cửu Cốt Hộ Giới Thuẫn | Cổ Thần | Không Niết / Tiên | Tạo khiên 20% H trong 6 giây, chặn một lần đẩy lùi. Hồi 42 giây. | Cổ Thần 7 · 90 mảnh |
| Tinh Hà Chấn Sơn Phủ | Cổ Thần | Không Linh / Tiên | Gây 430% A và 35 điểm phá thế. Hồi 42 giây. | Cổ Thần 7 · 90 mảnh |
| Vô Tự Cổ Cốt Bia | Cổ Thần | Không Huyền / Đạo | Chặn một lần suy giảm hiệu ứng có lợi thông thường, tạo khiên bằng 12% H. Hồi 40 giây. | Cổ Thần 8 · 100 mảnh |
| Cửu Tinh Hợp Đạo Luân | Cổ Thần | Không Kiếp / Đạo | Đòn quyền kế tiếp gây thêm 500% A, đồng thời tạo khiên bằng 10% H. Hồi 48 giây. | Cổ Thần 9 · 120 mảnh |
| Sinh Tử Song Ngọc | Sinh Tử | Khuy Niết / Thiên | Đổi 10% HP thành khiên, sau 4 giây hồi 12% H. Chi phí HP không gây tử vong. Hồi 36 giây. | Đoạn Giới Kiếm Trủng · 60 mảnh |
| Nhân Quả Kết Thằng | Nhân Quả | Tịnh Niết / Tiên | Ghi lại 20% sát thương trong 4 giây rồi hoàn trả, tối đa 450% A. Hồi 40 giây. | Táng Lôi Tinh Uyên · 70 mảnh |
| Chân Giả Lưỡng Nghi Kính | Chân Giả | Toái Niết / Tiên | Tạo một bóng đỡ một đòn thường, sau đó đánh 300% A. Hồi 38 giây. | Cổ Diệu Phế Thành · 75 mảnh |
| Tịch Diệt Hồn Sa Lậu | Ma tu/Hồn | Không Niết / Tiên | Gây 80% A mỗi giây trong 6 giây, giảm 20% hồi phục. Hồi 42 giây. | Vô Sinh Mộng Vực · 80 mảnh |
| Khuy Thiên Đạo Bàn | Cấm trận | Không Linh / Tiên | Đánh dấu điểm yếu 6 giây. Đòn đầu mỗi loại được thêm 60% A, tối đa bốn lần. Hồi 40 giây. | Quy Tắc Thiên Cung · 90 mảnh |
| Tàn Dạ Nhật Luân | Kiếm/ánh sáng | Không Huyền / Đạo | Gây 480% A lên ba mục tiêu bằng sóng chân trời. Hồi 46 giây. | Quy Tắc Thiên Cung · 100 mảnh |
| Huyền Kiếp Phong Lôi Tỏa | Lôi | Không Huyền / Đạo | Khóa một đòn thường của boss trong 1 giây và gây 40 điểm phá thế. Trong PvP, thời gian khóa là 0,4 giây. Hồi 46 giây. | Hắc Hà Khế Ngục · 100 mảnh |
| Vạn Giới Cấm Môn | Cấm trận | Không Kiếp / Đạo | Đặt hai cấm ấn, nổ sau 3 giây với hệ số 550% A. Hồi 50 giây. | Quy Nguyên Chứng Đài · 120 mảnh |
| Quy Nguyên Cổ Đạo Đỉnh | Đa dụng cuối game | Không Kiếp / Đạo | Chọn hồi 18% H hoặc gây 520% A. Khi chiến đấu tự động, quyết định dựa trên HP của chủ. Hồi 50 giây. | Quy Nguyên Chứng Đài, kèm chứng cổ đạo · 140 mảnh |

Nguồn: [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 7.4. Hình thái của 24 pháp bảo khi trưởng thành

Trạng thái nguồn: Đặc tả thiết kế.

Nuôi dưỡng thay đổi cấu trúc vật phẩm qua khớp, lớp vỏ, tua, vòng ngọc hoặc các tầng khung. Bảng ghi hình phôi và những điểm phát triển được mô tả trong hồ sơ.

#### Nhận diện và tiến hóa

| Pháp bảo | Bậc tài nguyên | Hình phôi | Đặc điểm phát triển |
| --- | --- | --- | --- |
| Tàng Hồn Cổ Phiên | 3 | Phiên mực cán gỗ trắng, 3 tua dài và một ngọc hồn. | 3 chốt hồn khắc. Vải thành 2 lớp. Khung phiên đủ 6 tua. |
| Thiên Cấm Khế Kỳ | 3 | Cờ ngà hình vuông cắt góc, cán đồng đen, ấn ngọc giữa. | Cán thêm khớp ngọc. Khung cờ vuông dày. Tua 4 góc thành vành. |
| Trấn Nhạc Huyền Ấn | 4 | Ấn đá xám chân vuông, mặt cổ sơn chạm nổi. | Thêm chân đế đá. Núi khắc 3 đỉnh. Vành ấn 2 tầng. |
| Định Hồn Đồng Kính | 4 | Gương đồng đen đĩa tròn, viền ngọc 6 khấc. | Mặt gương nứt tỏa. Viền ngọc 8 khấc. Tay sườn kép. |
| Phá Vân Kiếm Hạp | 5 | Hộp kiếm gỗ mực lớp bạc, khóa ngọc dài. | Hộp mở hai tầng. Thêm giá kiếm. Miệng hộp mở quạt cơ khí cổ. |
| Lôi Nguyên Cổ Đỉnh | 5 | Đỉnh đồng 3 chân, lòng ngọc tím, tai đỉnh vuông. | Chân dày có giáp. Lòng đỉnh 2 tầng. Tai đỉnh thành rồng trừu tượng. |
| Ngự Triều Huyền Bình | 5 | Bình ngọc đen cổ dài, một dây tua rủ. | Cổ bình vành kép. Quai sóng. Đế 4 chân ngọc. |
| Cổ Mạch Linh Chung | 5 | Chuông đồng cổ vân xương, chốt trên dạng đốt trúc. | Chuông thêm lớp vỏ. Mép khắc 5 nếp. Chốt giáp sao. |
| Nghịch Hà Hồn Đăng | 6 | Đèn dầu đen, bấc ngọc đỏ, trụ mảnh ba chạc. | Chân đèn ba nhánh. Vòng kính che. Khung hồn ngọc 3 tầng. |
| Thôn Pháp Tam Xoa | 7 | Tam xoa đồng đen ngạnh giữa lớn, chuôi đá vân ngọc. | Ngạnh ngoài uốn. Khớp giáp trên chuôi. Ba bản lưỡi giáp dày. |
| Cổ Tinh Phá Pháp Thương | 7 | Thương đá đen mũi bạc xẻ, khuy sao chìm. | Mũi hai mép. Chuôi cổ giáp. Vòng sao chốt cuối. |
| Cửu Cốt Hộ Giới Thuẫn | 8 | Khiên xương ngọc 9 phiến, đồng đen ở tâm. | Từ 3 lên 6 lên 9 phiến. Vành khiên khép kín. |
| Tinh Hà Chấn Sơn Phủ | 8 | Rìu đồng lưỡi bán nguyệt, đầu chùy đá cân đối. | Lưỡi thứ hai. Giá ấn ngọc. Giáp phủ to rõ, tạo thay đổi rõ về cấu trúc. |
| Vô Tự Cổ Cốt Bia | 9 | Bia đá ngà thấp thân ngang, không chữ, chỉ vân sao. | Chân đế tách 2. Khung bia 2 lớp. Vết vỡ khép thành vành. |
| Cửu Tinh Hợp Đạo Luân | 10 | Luân đá kim 9 hốc ngọc, chốt tâm lệch có chủ đích. | Vành 3→6→9 hốc sao. Trục xoay đặc. Răng vành 3 tầng. |
| Sinh Tử Song Ngọc | 6 | Hai mảnh ngọc đen ngà lồng trong một khung. | Khung một→hai vòng. Ngọc thái cực hợp. Lỗ tâm giữ nhận diện. |
| Nhân Quả Kết Thằng | 7 | Dây đỏ son thắt ba nút giữ lục giác ngọc. | Thêm nút phụ. Ngọc bọc viền. Dây tạo ba vòng lớn. |
| Chân Giả Lưỡng Nghi Kính | 7 | Gương ngà một mặt rỗng, một mặt mực, viền vàng cổ. | Mặt gương tách phiến. Khung quay kép. Mép thành răng ngọc. |
| Tịch Diệt Hồn Sa Lậu | 8 | Đồng hồ cát gỗ mực ngọc đen, cát ngà chậm. | Trục gỗ lớn. Chân đế khắc ngọc. Bầu cát hai buồng. |
| Khuy Thiên Đạo Bàn | 9 | La bàn đồng cổ 3 vòng kim ngọc dài. | Vòng 1→2→3. Tâm kim đôi. Chân đế vuông thấp. |
| Tàn Dạ Nhật Luân | 9 | Luân ngọc ngà bán nguyệt thân mực, chốt đỏ son. | Cánh luân nở hai đầu thành quạt mặt trời. Vành ngoài đặc. |
| Huyền Kiếp Phong Lôi Tỏa | 9 | Xích đen 6 mắt ngọc, sét khắc trên khóa vuông. | Xích từ 3→6→9 khúc. Khóa thêm giáp. Hai đầu có móc. |
| Vạn Giới Cấm Môn | 10 | Cửa ngọc nhỏ hai cánh, khung đồng xám, tâm rỗng. | Trụ đơn sang trụ kép. Đỉnh 3 tầng. Cánh cửa lưới ấn rõ. |
| Quy Nguyên Cổ Đạo Đỉnh | 10 | Đỉnh ngọc trắng 4 chân, miệng vuông viền mực, vân sao chìm. | Thân đỉnh thêm giáp. Chân trụ dày. Vành đỉnh 2 lớp cùng nhận diện. |

Nguồn: [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 7.5. Danh sách đề xuất cho vòng quay pháp bảo

Trạng thái nguồn: Danh mục đề xuất.

Ba mươi món sau được đề xuất làm phần thưởng siêu hiếm của vòng quay Tiên Nghịch. Danh sách gồm 15 Bản nguyên chi bảo và 15 Chí tôn pháp bảo, thuộc bậc thiết kế 11 và 12. Việc đưa từng món vào phần thưởng cần xác minh dữ liệu vật phẩm và trạng thái triển khai.

Mỗi phần thưởng cần liên kết với một vật phẩm có hồ sơ hoàn chỉnh, gồm kỹ năng, chỉ số, điều kiện dùng và hình ảnh. Trường hợp món đã tồn tại, hệ thống sử dụng mã nội dung của món đó. Mỗi món vẫn có thể giữ các nguồn nhận khác theo thiết kế.

Tài liệu pháp bảo chưa quy định giá vé, xác suất từng món, tổng tỷ lệ nhóm siêu hiếm, quy tắc nhận trùng hay mốc bảo đảm. Bảng này ghi danh mục đề xuất. Thiên Cơ Bảo Luân dùng bảng phần thưởng trang phục và cơ chế Bảo Ấn của sự kiện tương ứng.

| Bậc 11 · Bản nguyên chi bảo | Bậc 12 · Chí tôn pháp bảo |
| --- | --- |
| Lôi Đình Bản Nguyên Kiếm | Thiên Ngưu Hồn Khải |
| Hỏa Bản Nguyên Kiếm | Thiên Nghịch Châu |
| Nhân Quả Kiếm | Định Giới La Bàn |
| Sinh Tử Kiếm | Thiên Đạo Chi Luân |
| Chân Giả Kiếm | Thái Sơ Hỗn Độn Kiếm |
| Sát Lục Kiếm | Vạn Giới Trấn Thiên Đỉnh |
| Thời Gian Bản Nguyên Chung | Cửu Thiên Diệt Thế Chung |
| Không Gian Bản Nguyên Kính | Hỗn Nguyên Phá Giới Phủ |
| Luân Hồi Bản Nguyên Luân | Thiên Mệnh Thần Ấn |
| Hủy Diệt Bản Nguyên Thương | Thái Cổ Luân Hồi Kính |
| Hư Vô Bản Nguyên Ấn | Vạn Đạo Quy Nhất Kiếm |
| Âm Dương Bản Nguyên Đỉnh | Hỗn Độn Khai Thiên Thương |
| Ngũ Hành Bản Nguyên Châu | Thiên Địa Vô Cực Đồ |
| Thiên Địa Bản Nguyên Đồ | Chư Thiên Phong Giới Tháp |
| Vạn Đạo Bản Nguyên Kiếm | Thái Hư Diệt Đạo Luân |

Kết quả quay do máy chủ xác định. Giao dịch hoàn tất việc trừ vé, cấp thưởng và cập nhật tiến độ cùng nhau. Khi người chơi gửi lại yêu cầu do mất mạng hoặc mở nhiều tab, hệ thống trả lại kết quả đã ghi nhận của lượt đó. Bỏ qua hoạt cảnh vẫn nhận đúng phần thưởng đã chốt.

Túi đầy được xử lý qua kho tạm hoặc thư theo quy tắc nhận vật phẩm. Thông tin xác suất công bố phải lấy từ cấu hình phần thưởng thực tế. Khi danh mục chưa được xác minh đầy đủ, các món chưa sẵn sàng giữ ở trạng thái đề xuất.

Nguồn: [SRC-05](#src-05-hồ-sơ-pháp-bảo-tiên-nghịch-và-vòng-quay), [SRC-06](#src-06-hồ-sơ-hình-tượng-pháp-bảo).

[Về mục lục](#mục-lục)

### 7.6. Danh mục pháp bảo đề xuất bậc 1–3

Trạng thái nguồn: Danh mục đề xuất.

Bốn mươi lăm tên thuộc bậc 1–3 của danh mục đề xuất 180 pháp bảo. Tất cả các món trong phần này đang chờ đối chiếu tình trạng triển khai. Danh sách gồm tên tham chiếu từ tác phẩm và tên sáng tạo phục vụ game. Cảnh giới sử dụng, chỉ số, nguồn nhận và độ xác thực theo nguyên tác của từng món cần hồ sơ riêng.

Game có bảy phẩm từ thấp đến cao gồm Phàm, Linh, Huyền, Địa, Thiên, Tiên và Đạo. Mười hai bậc dưới đây tổ chức danh mục đề xuất theo hướng thiết kế. Phẩm, cảnh giới yêu cầu và cấp cường hóa là các thuộc tính riêng của một vật phẩm.

#### Ánh xạ phẩm được đề xuất

| Bậc thiết kế | Phẩm gợi ý cho món mới |
| --- | --- |
| 1 | Phàm |
| 2 | Linh |
| 3 | Huyền |
| 4 | Địa |
| 5 | Thiên |
| 6 | Tiên |
| 7–10 | Tiên hoặc Đạo theo cơ chế |
| 11–12 | Đạo |

#### Bậc 1 · Phàm khí

| STT trong danh mục | Tên pháp bảo |
| --- | --- |
| 1 | Thanh Cương Kiếm |
| 2 | Huyền Thiết Kiếm |
| 3 | Hàn Thiết Đao |
| 4 | Thanh Phong Kiếm |
| 5 | Tử Đồng Kiếm |
| 6 | Hắc Thiết Thương |
| 7 | Bạch Ngọc Kiếm |
| 8 | Huyền Thiết Thuẫn |
| 9 | Thanh Đồng Kính |
| 10 | Hắc Mộc Trượng |
| 11 | Bạch Cốt Đao |
| 12 | Huyết Thiết Kiếm |
| 13 | Linh Mộc Cung |
| 14 | Huyền Đồng Chung |
| 15 | Thiết Tỏa Liên |

#### Bậc 2 · Pháp khí

| STT trong danh mục | Tên pháp bảo |
| --- | --- |
| 16 | Phi Vân Kiếm |
| 17 | Thanh Linh Kiếm |
| 18 | Hỏa Vân Đao |
| 19 | Hàn Băng Kiếm |
| 20 | Tử Lôi Kiếm |
| 21 | Phong Linh Phiến |
| 22 | Huyền Quang Kính |
| 23 | Tụ Linh Châu |
| 24 | Thanh Mộc Đỉnh |
| 25 | Hỏa Linh Hồ Lô |
| 26 | Kim Quang Thuẫn |
| 27 | Huyết Sát Phiên |
| 28 | Trấn Hồn Linh |
| 29 | Phong Hành Ngoa |
| 30 | Bách Kiếm Hạp |

#### Bậc 3 · Linh khí

| STT trong danh mục | Tên pháp bảo |
| --- | --- |
| 31 | Tử Điện Phi Kiếm |
| 32 | Huyền Băng Kiếm |
| 33 | Liệt Diễm Đao |
| 34 | Cửu Phong Phiến |
| 35 | Thanh Hồn Kính |
| 36 | Tụ Hồn Bình |
| 37 | Huyết Linh Phiên |
| 38 | Huyền Thiên Chung |
| 39 | Ngũ Hành Hoàn |
| 40 | Thất Tinh Kiếm |
| 41 | Trấn Sơn Ấn |
| 42 | Phược Linh Tác |
| 43 | Kim Cương Thuẫn |
| 44 | Huyền Linh Đỉnh |
| 45 | Tử Vân Toa |

Nguồn: [SRC-05](#src-05-hồ-sơ-pháp-bảo-tiên-nghịch-và-vòng-quay), [SRC-06](#src-06-hồ-sơ-hình-tượng-pháp-bảo).

[Về mục lục](#mục-lục)

### 7.7. Danh mục pháp bảo đề xuất bậc 4–6

Trạng thái nguồn: Danh mục đề xuất.

Bốn mươi lăm tên thuộc bậc 4–6 của danh mục đề xuất 180 pháp bảo. Tất cả các món trong phần này đang chờ đối chiếu tình trạng triển khai. Danh sách gồm tên tham chiếu từ tác phẩm và tên sáng tạo phục vụ game. Cảnh giới sử dụng, chỉ số, nguồn nhận và độ xác thực theo nguyên tác của từng món cần hồ sơ riêng.

#### Bậc 4 · Bảo khí

| STT trong danh mục | Tên pháp bảo |
| --- | --- |
| 46 | Cửu U Kiếm |
| 47 | Thiên Lôi Chùy |
| 48 | Huyết Ma Đao |
| 49 | Thất Sát Kiếm |
| 50 | Huyền Minh Kính |
| 51 | Thiên Hồn Phiên |
| 52 | Trấn Yêu Tháp |
| 53 | Tỏa Hồn Liên |
| 54 | Huyết Ngọc Hồ Lô |
| 55 | Bát Hoang Đỉnh |
| 56 | Cửu Long Ấn |
| 57 | Thiên Phong Phiến |
| 58 | Huyền Quy Thuẫn |
| 59 | Thất Bảo Linh Lung Tháp |
| 60 | Diệt Hồn Châm |

#### Bậc 5 · Ngụy Tiên bảo

| STT trong danh mục | Tên pháp bảo |
| --- | --- |
| 61 | Ngụy Tiên Kiếm |
| 62 | Tàn Tiên Đao |
| 63 | Huyền Tiên Kính |
| 64 | Vân Tiên Phiến |
| 65 | Tỏa Tiên Liên |
| 66 | Phá Tiên Chùy |
| 67 | Ngụy Tiên Ấn |
| 68 | Tàn Tiên Chung |
| 69 | Trảm Linh Kiếm |
| 70 | Phược Tiên Võng |
| 71 | Tụ Tiên Đỉnh |
| 72 | Huyền Tiên Hồ Lô |
| 73 | Trấn Tiên Tháp |
| 74 | Ngụy Tiên Hồn Phiên |
| 75 | Vô Ảnh Tiên Châm |

#### Bậc 6 · Tiên bảo

| STT trong danh mục | Tên pháp bảo |
| --- | --- |
| 76 | Vũ Chi Tiên Kiếm |
| 77 | Điểm Tiên Bút |
| 78 | Khốn Tiên Võng |
| 79 | Sơn Hà Đồ |
| 80 | Tàng Tiên Các |
| 81 | Xạ Thần Xa |
| 82 | Phong Tiên Ấn |
| 83 | Thiên Tiên Kiếm |
| 84 | Huyền Thiên Tiên Chung |
| 85 | Cửu Thiên Tiên Đỉnh |
| 86 | Trấn Thiên Tiên Ấn |
| 87 | Vạn Kiếm Tiên Hạp |
| 88 | Thiên Hà Tiên Kính |
| 89 | Huyền Vũ Tiên Thuẫn |
| 90 | Tử Tiêu Tiên Hồ Lô |

Nguồn: [SRC-05](#src-05-hồ-sơ-pháp-bảo-tiên-nghịch-và-vòng-quay), [SRC-06](#src-06-hồ-sơ-hình-tượng-pháp-bảo).

[Về mục lục](#mục-lục)

### 7.8. Danh mục pháp bảo đề xuất bậc 7–9

Trạng thái nguồn: Danh mục đề xuất.

Bốn mươi lăm tên thuộc bậc 7–9 của danh mục đề xuất 180 pháp bảo. Tất cả các món trong phần này đang chờ đối chiếu tình trạng triển khai. Danh sách gồm tên tham chiếu từ tác phẩm và tên sáng tạo phục vụ game. Cảnh giới sử dụng, chỉ số, nguồn nhận và độ xác thực theo nguyên tác của từng món cần hồ sơ riêng.

#### Bậc 7 · Thượng cổ pháp bảo

| STT trong danh mục | Tên pháp bảo |
| --- | --- |
| 91 | Thập Ức Tôn Hồn Phiên |
| 92 | Độc Vương Đỉnh |
| 93 | Thiết Kiếm |
| 94 | Kiếm Sao |
| 95 | Huyết Sắc Phiên |
| 96 | Đồng Linh |
| 97 | Lam Tán |
| 98 | Đăng Lung |
| 99 | Tử Mẫu Đạo Khô |
| 100 | Cổ Tức Diệp |
| 101 | Thiên Minh Thạch |
| 102 | Tị Thiên Quan |
| 103 | Tinh La Bàn |
| 104 | Không Gian Thạch |
| 105 | Thiên Ma Cổ Chung |

#### Bậc 8 · Cổ tộc pháp khí

| STT trong danh mục | Tên pháp bảo |
| --- | --- |
| 106 | Cổ Thần Tam Xoa Kích |
| 107 | Cổ Thần Khai Thiên Phủ |
| 108 | Thiên Hoàng Lô |
| 109 | Cổ Thần Hộ Uyển |
| 110 | Hộ Cốt Cửu Bi |
| 111 | Thanh Quang Thuẫn |
| 112 | Cổ Thần Bì Giáp |
| 113 | Vụ Ma Thương |
| 114 | Ma Hồn Bình |
| 115 | Táng Thổ |
| 116 | Phù Kinh Cửu Thập Cửu Kiếm |
| 117 | Cổ Ma Chiến Giáp |
| 118 | Cổ Yêu Huyết Đao |
| 119 | Cổ Thần Trấn Thiên Ấn |
| 120 | Cổ Ma Diệt Hồn Phiên |

#### Bậc 9 · Cấm bảo

| STT trong danh mục | Tên pháp bảo |
| --- | --- |
| 121 | Quỷ Diện Phàm |
| 122 | Hồn Ma Chu |
| 123 | Bạch Sắc Quỷ Phàm |
| 124 | Đoạn Không Cấm La Bàn |
| 125 | Phong Thiên Cấm Ấn |
| 126 | Diệt Linh Cấm Kiếm |
| 127 | Huyền Không Cấm Chung |
| 128 | Vạn Hồn Cấm Phiên |
| 129 | Trấn Giới Cấm Đỉnh |
| 130 | Thiên Địa Cấm Võng |
| 131 | Cửu U Cấm Tháp |
| 132 | Huyết Sát Cấm Đao |
| 133 | Tỏa Không Cấm Hoàn |
| 134 | Vạn Pháp Cấm Kính |
| 135 | Tuyệt Thiên Cấm Phù |

Nguồn: [SRC-05](#src-05-hồ-sơ-pháp-bảo-tiên-nghịch-và-vòng-quay), [SRC-06](#src-06-hồ-sơ-hình-tượng-pháp-bảo).

[Về mục lục](#mục-lục)

### 7.9. Danh mục pháp bảo đề xuất bậc 10–12

Trạng thái nguồn: Danh mục đề xuất.

Bốn mươi lăm tên thuộc bậc 10–12 của danh mục đề xuất 180 pháp bảo. Tất cả các món trong phần này đang chờ đối chiếu tình trạng triển khai. Danh sách gồm tên tham chiếu từ tác phẩm và tên sáng tạo phục vụ game. Cảnh giới sử dụng, chỉ số, nguồn nhận và độ xác thực theo nguyên tác của từng món cần hồ sơ riêng.

#### Bậc 10 · Không Niết pháp bảo

| STT trong danh mục | Tên pháp bảo |
| --- | --- |
| 136 | Ngụy Không Niết Tiễn |
| 137 | Không Niết Kiếm |
| 138 | Phá Giới Đao |
| 139 | Hư Không Chung |
| 140 | Trấn Không Đỉnh |
| 141 | Diệt Giới Thương |
| 142 | Không Linh Cổ Kính |
| 143 | Phong Giới Ấn |
| 144 | Toái Không Phiên |
| 145 | Thiên Địa Phá Diệt Kiếm |
| 146 | Vô Cực Không Luân |
| 147 | Cửu Thiên Trấn Giới Tháp |
| 148 | Không Diệt Hồn Đăng |
| 149 | Thái Hư Thần Võng |
| 150 | Hư Không Trảm Tiên Đao |

#### Bậc 11 · Bản nguyên chi bảo

| STT trong danh mục | Tên pháp bảo |
| --- | --- |
| 151 | Lôi Đình Bản Nguyên Kiếm |
| 152 | Hỏa Bản Nguyên Kiếm |
| 153 | Nhân Quả Kiếm |
| 154 | Sinh Tử Kiếm |
| 155 | Chân Giả Kiếm |
| 156 | Sát Lục Kiếm |
| 157 | Thời Gian Bản Nguyên Chung |
| 158 | Không Gian Bản Nguyên Kính |
| 159 | Luân Hồi Bản Nguyên Luân |
| 160 | Hủy Diệt Bản Nguyên Thương |
| 161 | Hư Vô Bản Nguyên Ấn |
| 162 | Âm Dương Bản Nguyên Đỉnh |
| 163 | Ngũ Hành Bản Nguyên Châu |
| 164 | Thiên Địa Bản Nguyên Đồ |
| 165 | Vạn Đạo Bản Nguyên Kiếm |

#### Bậc 12 · Chí tôn pháp bảo

| STT trong danh mục | Tên pháp bảo |
| --- | --- |
| 166 | Thiên Ngưu Hồn Khải |
| 167 | Thiên Nghịch Châu |
| 168 | Định Giới La Bàn |
| 169 | Thiên Đạo Chi Luân |
| 170 | Thái Sơ Hỗn Độn Kiếm |
| 171 | Vạn Giới Trấn Thiên Đỉnh |
| 172 | Cửu Thiên Diệt Thế Chung |
| 173 | Hỗn Nguyên Phá Giới Phủ |
| 174 | Thiên Mệnh Thần Ấn |
| 175 | Thái Cổ Luân Hồi Kính |
| 176 | Vạn Đạo Quy Nhất Kiếm |
| 177 | Hỗn Độn Khai Thiên Thương |
| 178 | Thiên Địa Vô Cực Đồ |
| 179 | Chư Thiên Phong Giới Tháp |
| 180 | Thái Hư Diệt Đạo Luân |

Nguồn: [SRC-05](#src-05-hồ-sơ-pháp-bảo-tiên-nghịch-và-vòng-quay), [SRC-06](#src-06-hồ-sơ-hình-tượng-pháp-bảo).

[Về mục lục](#mục-lục)

### 7.10. Nhận diện 30 pháp bảo siêu hiếm

Trạng thái nguồn: Danh mục đề xuất.

Phương án mỹ thuật của 30 pháp bảo được đề xuất cho vòng quay Tiên Nghịch nhấn vào kết cấu và chất liệu riêng. Các mô tả dưới đây hỗ trợ nhận diện ý tưởng thiết kế. Tình trạng có thể sở hữu trong game phụ thuộc danh mục đã triển khai.

#### Bản nguyên chi bảo

| Pháp bảo | Đặc điểm đề xuất |
| --- | --- |
| Lôi Đình Bản Nguyên Kiếm | Sống kiếm bạc xanh phân nhánh như sét, hộ thủ khảm ngọc lam. |
| Hỏa Bản Nguyên Kiếm | Lưỡi thẳng lõi men đỏ son, hộ thủ đồng uốn thành hai cánh lửa. |
| Nhân Quả Kiếm | Kiếm ngọc trắng ngà, hai vòng đan ở hộ thủ và sợi chỉ đỏ trên chuôi. |
| Sinh Tử Kiếm | Lưỡi kiếm gồm nửa ngọc trắng và nửa sắt mực, nơi tiếp giáp có mầm ngọc xanh. |
| Chân Giả Kiếm | Lõi kiếm kim loại rõ, một dải phản chiếu trong suốt chạy lệch cạnh lưỡi. |
| Sát Lục Kiếm | Kiếm đen hẹp có rãnh son, hộ thủ hai móc và chuôi quấn vải chàm. |
| Thời Gian Bản Nguyên Chung | Chuông đồng cổ dáng cao, ba gờ đồng tâm, núm treo bán nguyệt. |
| Không Gian Bản Nguyên Kính | Gương bát giác ngọc xanh đen, các tầng khung lệch nhau, lòng gương có nếp sáng. |
| Luân Hồi Bản Nguyên Luân | Pháp luân ngọc ngà và đồng cổ có sáu khoang rỗng uốn như cánh lá. |
| Hủy Diệt Bản Nguyên Thương | Thương mực, mũi tam giác có một vết rạn ngà, cổ thương khóa đồng. |
| Hư Vô Bản Nguyên Ấn | Ấn vuông ngọc đen, có lỗ xuyên như cửa hẹp, viền vàng và núm thấp. |
| Âm Dương Bản Nguyên Đỉnh | Đỉnh ba chân thấp, hai tai ngọc ngà và mực, ngọc xanh ở tâm. |
| Ngũ Hành Bản Nguyên Châu | Một hạt châu chứa năm dải khoáng, vành đỡ vàng có năm điểm khảm. |
| Thiên Địa Bản Nguyên Đồ | Cuộn lụa ngà mở ngang, trục đồng, họa tiết núi sông trời bằng mực ngọc. |
| Vạn Đạo Bản Nguyên Kiếm | Kiếm có năm đoạn vật liệu trên sống lưỡi, các đường khảm hội tụ về mũi. |

#### Chí tôn pháp bảo

| Pháp bảo | Đặc điểm đề xuất |
| --- | --- |
| Thiên Ngưu Hồn Khải | Giáp ngực kim loại mực, hai gờ vai như sừng, lõi ngọc xanh ở tâm. |
| Thiên Nghịch Châu | Một hạt châu xám ngà nhẵn với vài hõm khảm nhỏ và lõi sáng dịu. |
| Định Giới La Bàn | La bàn bằng đồng và ngọc mực, gồm ba vành lồng nhau và kim thanh ở tâm. |
| Thiên Đạo Chi Luân | Pháp luân bảy nan vàng cổ, tâm ngọc trắng, vành phong hóa. |
| Thái Sơ Hỗn Độn Kiếm | Kiếm ngọc mờ chứa mây khoáng tối, hộ thủ kim loại cổ nằm ngang. |
| Vạn Giới Trấn Thiên Đỉnh | Đỉnh ba chân trụ và hai quai cao, thành vuông bo góc khảm những lớp địa hình. |
| Cửu Thiên Diệt Thế Chung | Chuông vai rộng có chín phiến khảm, miệng dày và vết rạn đỏ kín trên thân. |
| Hỗn Nguyên Phá Giới Phủ | Rìu gồm hai mảng lưỡi lệch, sống đá ngọc mực, cán ngắn quấn vải chàm. |
| Thiên Mệnh Thần Ấn | Ấn vuông ngọc ngà, núm thắt ba tầng bằng kim loại cổ, rãnh son chạy dọc mặt bên. |
| Thái Cổ Luân Hồi Kính | Gương tròn khung đồng rêu, vòng trong uốn như cánh cuộn, vệt xoắn trên mặt ngọc. |
| Vạn Đạo Quy Nhất Kiếm | Kiếm ngọc trắng dài, nhiều đường khảm hội tụ thành một sống kiếm. |
| Hỗn Độn Khai Thiên Thương | Thương mũi nêm, hai cạnh ngọc ngà và kim loại mực ôm lõi xanh, cán có ba đai đồng. |
| Thiên Địa Vô Cực Đồ | Cuộn lụa mực mở gần vuông, trục ngọc ngà, một đường uốn giữa hai mảng sáng tối. |
| Chư Thiên Phong Giới Tháp | Tháp nhỏ chín tầng, mái đồng thấp, thân ngọc mực xen cửa ngà. |
| Thái Hư Diệt Đạo Luân | Luân mỏng dạng vòng khuyết, ba lưỡi cong lồng trong, tâm rỗng và ba điểm ngọc lam. |

Vật phẩm được thể hiện bằng phong cách vẽ tay cổ phong bán hiện thực, ánh sáng mềm từ trên trái. Màu chủ đạo là mực xanh đen, ngọc xanh, vàng cổ, trắng ngà và đỏ son tiết chế. Hình dáng phải rõ khi thu nhỏ thành biểu tượng. Hiệu ứng bay, hào quang và dấu phẩm do giao diện chiến đấu thể hiện.

Nguồn: [SRC-05](#src-05-hồ-sơ-pháp-bảo-tiên-nghịch-và-vòng-quay), [SRC-06](#src-06-hồ-sơ-hình-tượng-pháp-bảo).

[Về mục lục](#mục-lục)

## 8. Linh thú, đạo hữu và đồng hành

### 8.1. Linh thú, tiến hóa và khu săn

Trạng thái nguồn: Đặc tả thiết kế.

Một linh thú cùng tu sĩ xuất chiến. Đồ giám có 40 huyết hệ chia vào mười khu săn. Chọn ổ tương ứng để nhận khế ấn đúng huyết hệ. Đủ ấn, đủ cảnh giới và hoàn thành nhiệm vụ riêng thì hợp khế chắc chắn.

Các hệ số, chi phí, số lượt và điều kiện định lượng trong mục này là số liệu thiết kế được lưu trong hồ sơ dự án.

Mỗi ngày có sáu lượt săn thưởng dùng chung, trữ tối đa 12. Vượt thủ lĩnh nhận số ấn cố định và có 5% nhận thêm một ấn. Ấu linh tiến lên Giác tỉnh ở mức thân thiết 20 và Chân hình ở mức 40, sau khi chuẩn bị thức ăn, tinh chất và hoàn bài thử.

#### Bốn linh thú ban đầu

| Linh thú | Giác tỉnh | Chân hình |
| --- | --- | --- |
| Linh Hồ Vân Vĩ | Đuôi chẻ ba, cổ lông cuộn | Năm đuôi hình mây và giáp ngọc vai |
| Xích Vũ Hạc | Cánh thêm lông cứng dài, mào ba nhánh | Hai tầng cánh, đuôi quạt, cổ áo lông ngọc |
| Huyền Giáp Quy | Mai có gờ núi ba tầng, chân bọc giáp | Tháp mai tự nhiên, giáp trán và đuôi đá |
| Lôi Ảnh Báo | Bờm điện đặc, móng dài, đuôi chẻ chóp | Giáp sừng ở vai, bờm hai dải, chân trước khỏe |

#### Mười khu săn

| Khu · cảnh giới | Thủ lĩnh | Cơ chế | Ấn mỗi lần thắng / giá hợp khế |
| --- | --- | --- | --- |
| Bích Khê Thú Cốc · Trúc Cơ | Cốc Chủ Thiết Bối | Dây leo khóa chân, dùng giải chậm hoặc khiên để tiếp cận ổ | 4 / 20 |
| Hàn Diệm Song Giản · Kết Đan | Song Giản Nham Quân | Luân phiên Hàn/Diệm mỗi 12 giây ·  đổi ưu tiên hồi phục khi đổi pha | 4 / 40 |
| Táng Tinh Thú Uyên · Nguyên Anh | Tinh Uyên Hộ Thú | Ổ chỉ mở sau khi phá 3 trụ tinh áp trong một trận | 5 / 60 |
| Phàm Tâm Linh Trạch · Hóa Thần | Trạch Ảnh Khôi | Giữ linh thú bị thương sống 45 giây thay vì chỉ gây sát thương | 5 / 90 |
| Vạn Cấm Thú Sơn · Vấn Đỉnh | Tam Chung Sơn Quân | Ba chuông tạo phản phép ·  ưu tiên ngắt chuông đúng thứ tự | 6 / 120 |
| Lạc Tinh Hoang Giới · Khuy Niết | Lạc Tinh Mẫu Thú | Mỗi đợt thiên thạch đổi điểm yếu vật lý/pháp thuật | 8 / 160 |
| Nghịch Hải Cổ Đàm · Toái Niết | Cổ Đàm Hải Vương | Áp suất 0–100 ·  phá mạch triều tại 70 để không mất lượt khế ước | 10 / 220 |
| Hư Không Dưỡng Linh Đài · Không Niết | Dưỡng Linh Thủ Vệ | Neo bốn khoảng rỗng ·  không để pet tự đánh bia phản thương | 12 / 280 |
| Luân Hồi Vạn Thú Đồ · Không Huyền | Họa Giới Thú Sư | Kẻ địch lặp đòn cuối ·  đổi thứ tự kỹ năng chứ không tăng tốc replay | 15 / 360 |
| Thái Sơ Thú Vực · Không Kiếp | Thái Sơ Chấp Khế | Phá 3 neo bản nguyên và vượt 9 nhịp áp lực, không cần sát thương vô hạn | 20 / 480 |

#### Đồ giám 40 huyết hệ

| Linh thú · vai trò | Khu săn | Kỹ năng · nội tại | Thử thách riêng |
| --- | --- | --- | --- |
| Bích Nhĩ Linh Thỏ · hồi phục | Bích Khê Thú Cốc | Hồi xuân: hồi 5% HP chủ, hồi 16 s · Sau giải độc, chủ nhận 6% kháng độc 6 s | cứu 3 thỏ mắc dây leo |
| Thiết Trảo Sơn Ly · phá khiên | Bích Khê Thú Cốc | Liệp trảo: 180% P lên địch có khiên, hồi 12 s · Mỗi 3 đòn thường phá thêm 4% khiên, hồi nội 8 s | phá khiên thủ vệ 3 lần |
| Thanh Đằng Mộc Miêu · khống chế | Bích Khê Thú Cốc | Mộc phược: 100% P, chậm 25% trong 4 s, hồi 14 s · Đánh mục tiêu bị chậm hồi 2% HP chủ, hồi nội 8 s | giữ cây mẹ còn trên 50% HP |
| Kim Giáp Trùng · hộ vệ | Bích Khê Thú Cốc | Giáp hộ: khiên 8% HP chủ trong 5 s, hồi 18 s · Khi khiên vỡ, 120% P phản kích một lần, không tự kích phản đòn | chặn 5 đợt đá rơi |
| Băng Nha Linh Xà · khắc chế hồi phục | Hàn Diệm Song Giản | Hàn tức: 140% P, giảm hồi phục địch 20% trong 5 s, hồi 16 s · Chậm nhận vào chủ giảm thời lượng 15% | vượt ổ băng không dùng đan chống băng trả tiền |
| Hỏa Vĩ Điêu · đốt nhóm | Hàn Diệm Song Giản | Hỏa vũ: 70% P mỗi giây x 3 lên tối đa 3 địch, hồi 15 s · Sau đốt đủ 3 tick, chủ hồi 4 linh lực, hồi nội 10 s | dập 4 ổ cháy và cứu trứng |
| Mặc Văn Linh Lộc · thanh tẩy | Hàn Diệm Song Giản | Tịnh tức: gỡ 1 hiệu ứng bất lợi, hồi 4% HP chủ, hồi 20 s · Buff hồi phục trên chủ kéo dài thêm 1 s, tối đa 1 lần mỗi cast | chọn bảo vệ đàn thay vì lấy sừng |
| Huyết Giác Tê · luyện thể | Hàn Diệm Song Giản | Xung tê: 200% P và 15 điểm phá thế, hồi 18 s · Khi chủ dưới 40% HP, giảm sát thương nhận 6% trong 6 s, hồi nội 30 s | ngắt 3 lần húc cầu đá |
| Hàn Phách Ngọc Thiềm · hộ vệ nguyên tố | Táng Tinh Thú Uyên | Ngọc tức: khiên 10% HP và kháng băng 10% 6 s, hồi 22 s · Hồi 3% HP khi chủ chịu đòn nguyên tố, hồi nội 12 s | thu 5 mảnh ngọc không phá tổ |
| Tử Điện Ưng · ngắt phép | Táng Tinh Thú Uyên | Lôi kích: 220% P, ngắt niệm đòn thường, hồi 18 s · Địch bị ngắt nhận dấu dẫn điện 4 s: đòn lôi kế thêm 10% P, hồi nội 8 s | ngắt cột lôi trước 2 giây cuối |
| Dạ Mục Hồn Bức · suy hồn | Táng Tinh Thú Uyên | Hồn âm: 140% P, giảm chính xác địch 12% trong 5 s, hồi 17 s · Địch đánh hụt cho chủ 1 hồn ấn, hồi nội 6 s, tối đa 3 ấn | hoàn thành tuyến hang không dập đèn dẫn |
| Thạch Tích Xuyên Sơn · phá giáp | Táng Tinh Thú Uyên | Xuyên giáp: 170% P, giảm giáp 12% 6 s, hồi 16 s · Chủ nhận 8 điểm phá thế khi đánh địch đã giảm giáp, hồi nội 12 s | phá mạch tinh áp theo thứ tự 2-1-3 |
| Liệt Diễm Toan Nghê · đốt nhóm | Phàm Tâm Linh Trạch | Hống diệm: 170% P lên 3 địch, thiêu 30% P mỗi giây x 4, hồi 20 s · Khi mục tiêu có 3 tầng cháy, chủ thêm 5% bạo kích 5 s | tắt lửa phàm trạch mà không giết thú bị thương |
| Tịnh Liên Bạch Lộ · hồi phục | Phàm Tâm Linh Trạch | Liên độ: hồi 10% HP chủ và 6% HP pet, hồi 24 s · Hồi vượt ngưỡng chuyển tối đa 4% HP thành khiên 4 s, hồi nội 12 s | chữa 3 NPC trong đầm |
| Song Sinh Ảnh Miêu · né phản | Phàm Tâm Linh Trạch | Ảnh tráo: né một đòn thường và phản 150% P, hồi 24 s · Phân ảnh chỉ là VFX · đòn phản cho 1 điểm Chân Giả, hồi nội 12 s | nhận ra thú thật trong ba bóng |
| Huyền Âm Minh Điệp · tước hiệu ứng có lợi | Phàm Tâm Linh Trạch | Tĩnh âm: xóa 1 hiệu ứng có lợi thường của địch, gây 130% P, hồi 22 s · Giải hiệu ứng có lợi thành công hồi 5 linh lực cho chủ, hồi nội 12 s | giữ 3 hồi chuông im bằng luật auto ngắt |
| Kim Cương Ma Viên · phá tư thế | Vạn Cấm Thú Sơn | Toái nham: 250% P và 25 phá thế, hồi 22 s · Mỗi lần chủ chặn đòn tích 1 cương ấn · 3 ấn tăng 15% sát thương pet đòn kế | đỡ đủ 3 nhịp chấn sơn |
| Lưu Sa Huyễn Hạt · độc | Vạn Cấm Thú Sơn | Sa độc: 80% P mỗi giây x 5, hồi 19 s · Độc không chồng quá 1 · tick thứ 5 làm chậm 20% 3 s | dẫn thú khỏi vùng phản độc |
| Cấm Văn Thiên Chu · cấm trận | Vạn Cấm Thú Sơn | Kết võng: đánh dấu 3 địch 6 s, nổ 160% P khi chủ dùng trận, hồi 22 s · Nổ võng không tự đặt lại ấn · một lần/cast | giải 4 cấm ấn thay vì phá bằng lực |
| Thương Vũ Lôi Bằng · dồn sát thương | Vạn Cấm Thú Sơn | Bằng kích: 290% P mục tiêu xa nhất, hồi 24 s · Đòn pet vào boss đang niệm thêm 15 phá thế | vượt cầu gió với tối đa 2 lần gián đoạn |
| Tinh Hỏa Kỳ Lân · hỏa hộ | Lạc Tinh Hoang Giới | Tinh hỏa: 240% P, vùng cháy 40% P mỗi giây x 4, hồi 24 s · Mỗi 3 đòn hỏa cho khiên 5% HP chủ, hồi nội 15 s | bảo vệ lò tinh hỏa qua 4 đợt |
| U Thủy Giác Giao · thủy suy | Lạc Tinh Hoang Giới | U triều: 210% P lên 3 địch và giảm công 10% 6 s, hồi 23 s · Sát thương lên địch giảm công hồi 2% HP chủ, hồi nội 8 s | đóng 3 khe nước mà không rút cạn tổ |
| Toái Tinh Cốt Lang · phá tư thế | Lạc Tinh Hoang Giới | Toái tinh: 320% P lên địch có phá thế, hồi 25 s · Sau phá thế chủ tăng xuyên giáp 8% 6 s, không cộng dồn | phá tư thế thủ vệ 2 lần cùng trận |
| La Sát Hồn Sư · hồn | Lạc Tinh Hoang Giới | Trấn hồn: 200% P, suy hồn 15% 6 s, hồi 22 s · Khi địch mất hiệu ứng có lợi cho chủ 1 hồn lực, hồi nội 8 s | thu phục bằng khế ước sau khi giải oan linh |
| Thôn Khoáng Cổ Ngạc · phá khiên | Nghịch Hải Cổ Đàm | Nghiền khoáng: 350% P và bóc 18% khiên, hồi 26 s · Bóc khiên hồi 6% HP pet, hồi nội 14 s | cho ăn 3 loại khoáng đúng thứ tự |
| Nghịch Triều Hải Mã · linh lực | Nghịch Hải Cổ Đàm | Nghịch triều: làm chậm tốc độ địch 15% 5 s, hồi 8 linh lực chủ, hồi 26 s · Giảm lần đầu mất linh lực 50%, hồi nội 30 s | giữ áp suất 40–70 trong 30 giây |
| Cửu Nhĩ Linh Hầu · phản ứng | Nghịch Hải Cổ Đàm | Thính pháp: chép một đòn thường thành 260% P, hồi 24 s · Không chép ultimate · biết đòn kế cho chủ giảm 8% sát thương lần tới | đọc đúng 4 tín hiệu âm thanh có phụ đề |
| Táng Nguyệt Minh Nga · khắc chế hồi phục | Nghịch Hải Cổ Đàm | Nguyệt táng: 250% P, giảm hồi phục 30% 6 s, hồi 24 s · Địch nhận hồi phục bị giảm làm pet hồi 3% HP chủ, hồi nội 10 s | khóa 3 gương nguyệt thực đúng pha |
| Hư Không Du Ngư · né projectile | Hư Không Dưỡng Linh Đài | Du không: chủ tránh 1 đòn projectile thường, trả 280% P, hồi 28 s · Không né thiên kiếp bắt buộc · sau né cho 6 linh lực | giữ bốn neo không gian còn nguyên |
| Tinh Giáp Bàn Long · hộ vệ | Hư Không Dưỡng Linh Đài | Bàn hộ: khiên 14% HP chủ, phản 180% P một lần, hồi 30 s · Chủ còn khiên nhận thêm 6% kháng phép | vượt 3 đợt trọng lực không để neo vỡ |
| Chấp Niệm Mộng Lộc · thanh tẩy | Hư Không Dưỡng Linh Đài | Giữ niệm: kháng 1 lần câm lặng, hồi 10% HP chủ, hồi 30 s · Dehiệu ứng có lợi đầu tiên mỗi 20 s giảm thời lượng 25% | hoàn thành lời hứa đã chọn trong hóa phàm |
| Tịch Lôi Thần Thiềm · lôi phá | Hư Không Dưỡng Linh Đài | Tịch lôi: 360% P và 30 phá thế, hồi 28 s · Khi dùng trên địch câm lặng, trả 20% hồi pet nhưng tối đa 1 lần/cast | hấp thu 3 lôi không dùng phản sát thương vòng lặp |
| Thiên Cấm Huyền Xà · cấm trận | Luân Hồi Vạn Thú Đồ | Thiên cấm: 280% P, khóa hiệu ứng có lợi thường 4 s, hồi 30 s · Trận chủ nổ khi khóa hiệu ứng có lợi thêm 80% P, hồi nội 12 s | tháo cấm thay vì cưỡng đoạt linh khế |
| Nhân Quả Huyền Ô · nhân quả | Luân Hồi Vạn Thú Đồ | Trả quả: ghi 15% sát thương nhận trong 4 s rồi trả tối đa 400% P, hồi 30 s · Sát thương ghi không được tự ghi lại phần phản hồi | đưa lại tín vật đúng NPC đã cứu |
| Luân Hồi Kim Thiền · thanh tẩy | Luân Hồi Vạn Thú Đồ | Thoát xác: hồi 12% HP và xóa 2 hiệu ứng bất lợi chủ, hồi 32 s · Một lần/trận sau lần chết pet có thể trở lại 25% HP sau 8 s, không hồi sinh chủ | vượt 3 kiếp cảnh với 3 cấu hình khác nhau |
| Phệ Ảnh Ma Bằng · phá ảnh | Luân Hồi Vạn Thú Đồ | Phệ ảnh: 420% P, tiêu 1 bóng giả/hiệu ứng có lợi ảnh của địch, hồi 30 s · Không ăn actor người chơi · xóa ảnh tăng hồi linh lực 10% 6 s | phá mộng ảnh mà không đánh nhầm đồng minh |
| Cổ Đạo Thạch Hống · cổ thể | Thái Sơ Thú Vực | Cổ hống: 380% P, phá thế 40, hồi 32 s · Sau phá thế chủ giảm 10% sát thương nhận 6 s | chứng nhận Cổ Thần 7 sao hoặc tuyến thử luyện thể thuê khôi tương đương |
| Quy Khư Hư Bạng · hộ vệ | Thái Sơ Thú Vực | Quy khư: khiên 18% HP chủ, hấp thu 1 hiệu ứng bất lợi, hồi 34 s · Khiên hết tự nhiên trả 8 linh lực, vỡ thì không | đóng 4 vết rách hư không trước lúc hạ thủ lĩnh |
| Văn Thú Tinh Vực · hồn phệ | Thái Sơ Thú Vực | Văn phệ: 460% P, hồi pet 8% HP, hồi 34 s · Mỗi mục tiêu đánh dấu hồn bị chạm tăng 1 phệ ấn · 3 ấn thêm 120% P, hồi nội 15 s | thu 8 cổ huyết ấn từ nhiệm vụ tuần, không đòi đứng top boss |
| Hỗn Nguyên Giới Kình · đa dụng cuối game | Thái Sơ Thú Vực | Giới triều: 500% P chia tối đa 3 mục tiêu, khiên 8% HP chủ, hồi 36 s · Mỗi lần trận đổi pha cho 8 linh lực và 5% HP, tối đa 3 lần/trận | hoàn thành 9 Huyền Kiếp và thu 12 giới ấn từ thử thách tuần |

Trong các bảng kỹ năng, A là công phù hợp của tu sĩ, P là công của linh thú, H là sinh lực tối đa của chủ. Hệ số sát thương được tính trước giảm trừ của mục tiêu.

#### Điều kiện tiến hóa

| Mốc | Thân thiết | Vật liệu theo bậc linh thú | Bài thử | Chỉ số so với Ấu linh |
| --- | --- | --- | --- | --- |
| Giác tỉnh | 20 | 40 × bậc thức ăn khế linh và 10 × bậc tinh chất khu | Hộ chủ | ×1,18 |
| Chân hình | 40 | 100 × bậc thức ăn, 30 × bậc tinh chất và 5 × bậc khế ấn dư | Chân hình | ×1,40 |

Giác tỉnh tăng 10% hệ số gốc của kỹ năng chủ động. Chân hình thêm một đặc tính theo vai trò. Thú sát thương thêm 10 phá thế mỗi lần thi triển, thú hỗ trợ kéo hiệu ứng có lợi thêm một giây, thú hồi phục có thể thanh tẩy một hiệu ứng bất lợi mỗi lần thi triển với hồi nội tại 30 giây. Thân thiết tối đa 50 và được giữ trong thời gian nghỉ game.

Các hệ số tiến hóa tính trực tiếp so với Ấu linh. Yêu cầu cảnh giới của khu săn đồng thời là điều kiện trang bị linh thú. Trong PvP, hệ số huyết hệ được chuẩn hóa với trần 1,25 theo thiết kế. Các lợi thế cơ chế và thời gian hồi vẫn phụ thuộc từng loài.

#### Dáng tiến hóa trong đồ giám

| Linh thú | Ấu linh | Giác tỉnh | Chân hình |
| --- | --- | --- | --- |
| Bích Nhĩ Linh Thỏ | trắng ngà, tai ngọc mỏng, chân dài | tai dựng có nhánh gân ngọc, lông vai thành bờm ngắn | hai tai tạo cặp vành ngọc phân đoạn, chân sau có giáp lá |
| Thiết Trảo Sơn Ly | mèo rừng xám, bàn chân đen lớn | cẳng trước dày, móng bạc cong, vai có dải lông cứng | giáp vai thành phiến sắt tự nhiên, móng đôi và đuôi đối trọng |
| Thanh Đằng Mộc Miêu | mèo thân nâu vân gỗ, đuôi mầm cây | bờm lá cuộn, hai nhánh đuôi tết chung một gốc | vòm cành sau vai và bốn chân rễ bọc lông, vẫn một thân mèo |
| Kim Giáp Trùng | bọ cánh cứng vàng cũ, sừng đơn ngắn | ngực rộng và sừng chia đôi, cánh nắp khắc gân dày | ba tầng giáp chồng, sừng chữ V dài và chân neo khỏe |
| Băng Nha Linh Xà | rắn bạc xanh, đầu tam giác và nanh nhỏ | mào băng thấp, vòng vảy lưng nhô sắc | hai sừng băng uốn, vảy bụng tạo giáp và đuôi chùy pha lê |
| Hỏa Vĩ Điêu | chim săn mồi nâu đỏ, đuôi ba lông | cánh rộng lông bản lớn, mào nhọn đỏ son | hai tầng lông lá kiếm ở cánh, đuôi quạt 7 lông đầu vàng |
| Mặc Văn Linh Lộc | hươu lông xám trắng, gạc hai nhánh mảnh | gạc bốn nhánh nét mực, lông cổ dài rủ | gạc như cổng vòm tám nhánh, vó ngọc và yếm lông lớn |
| Huyết Giác Tê | tê giác xám tím với sừng đỏ ngắn | vai cao, sừng cong dài, da tạo mảng giáp | sừng đôi trước trán, giáp sống lưng bậc lớn, bàn chân thành trụ |
| Hàn Phách Ngọc Thiềm | cóc ngọc nhạt, túi họng xanh, lưng tròn | vòm lưng mọc tinh thể dẹt, chân sau vạm vỡ | mào tinh thể bán nguyệt, túi họng có giáp viền và bốn chân móng ngắn |
| Tử Điện Ưng | ưng đen tím, mỏ cong và vệt lông điện | mào hai chỏm, lông cánh phân tầng, móng bọc sừng | cặp cánh thứ cấp nhỏ bằng lông cứng, đuôi chẻ ba, ngực giáp lông |
| Dạ Mục Hồn Bức | dơi xám khói, tai lớn, màng cánh tím mực | tai gấp thành vành, màng cánh có gân mắt giả | vai xương thành cầu cánh, đuôi móc và hai vạt màng phụ dài |
| Thạch Tích Xuyên Sơn | tê tê xám đá, vảy nhỏ và đuôi tròn | vảy bậc lớn, móng khoan dày, mõm bọc giáp | sống lưng thành sống núi ba chóp, đuôi nêm và giáp mặt chữ V |
| Liệt Diễm Toan Nghê | thú dạng sư tử vàng nâu, mũi bẹt, bờm ngắn | bờm vòng xoắn, móng sẫm, đuôi có chùm lửa vật chất đỏ | hai sừng uốn theo bờm, vai áo giáp vảy, đuôi ba dải lông |
| Tịnh Liên Bạch Lộ | cò trắng chân ngọc, mỏ dài, gáy hai lông | cánh vảy lông như cánh sen, cổ có vòng lông rủ | mào sen mở, đuôi quạt thấp 5 bản và dải lông vai dài |
| Song Sinh Ảnh Miêu | mèo đen bạc, một đuôi, hai dấu mắt bên trán | đuôi chẻ hai, bờm lưng lượn và tai gấp | hai dải bờm dài đối xứng, mặt nạ lông trắng, bốn chân viền bạc |
| Huyền Âm Minh Điệp | bướm cánh mực với hai đốm ngọc, thân dài | cánh sau kéo thành hai dải, râu vòng, gân bạc | bốn cánh lớn chia lớp như quạt, đuôi tơ thành hai vòng đối xứng |
| Kim Cương Ma Viên | vượn lông đen nâu, ngực đá xám | cẳng tay lớn, giáp sừng trên khuỷu, răng nanh lộ | vai bờm dựng, giáp ngực ba phiến và vòng sừng gáy |
| Lưu Sa Huyễn Hạt | bọ cạp cát đen, đuôi một gai, càng dài | giáp bụng xếp nêm, càng răng cưa, đuôi cong cao | ba phiến giáp gáy, hai càng kích thước khác, gai đuôi rỗng như sáo |
| Cấm Văn Thiên Chu | nhện xám lam tám chân, bụng có ấn ngọc | hai chân trước dày thành bút, bụng có vòng xương | giáp bụng hình ấn vuông, tám chân khớp ngọc và hai dải tơ cuộn |
| Thương Vũ Lôi Bằng | chim bằng xanh xám, đầu hẹp, cánh dài | vai có cánh lông thứ cấp, mỏ vàng và đuôi dài | cánh ba tầng, mào bản rộng, vuốt đôi đen vàng |
| Tinh Hỏa Kỳ Lân | thú móng guốc đỏ sẫm, gạc nhỏ, vảy ngực | gạc tách 4 nhánh, bờm xoắn, vảy vai dày | gạc vòm sao, sống lưng vảy nêm và đuôi sư tử quạt rộng |
| U Thủy Giác Giao | giao long thân rắn xanh đen, hai chân trước nhỏ | mọc đủ bốn chân, sừng nhánh và râu ngắn | vây lưng lá ngọc, gạc uốn, râu dài và giáp bụng từng đốt |
| Toái Tinh Cốt Lang | lang lông xám bạc, giáp xương tự nhiên dọc sống | vai giáp lồi, hàm dài, đuôi giáp khoanh | bờm mảnh sao đặc, giáp hông cong và bốn móng đôi |
| La Sát Hồn Sư | sư tử xám tím, mặt nghiêm, bờm sẫm | bờm tạo 6 lọn lớn, sừng trán ngắn, đuôi có vòng | hai sừng kéo ngang, giáp xương mặt và bờm thành quạt lớn |
| Thôn Khoáng Cổ Ngạc | cá sấu nâu đen, lưng gồ đá, mõm dài | hàm có giáp răng xen kẽ, chân cao và gai lưng thành khối | vòm giáp đá sau đầu, đuôi bản lớn như búa, mắt ngọc chìm |
| Nghịch Triều Hải Mã | hải mã lam bạc, đuôi cuộn và vây nhỏ | mào san hô, vây lưng quạt lớn, giáp bụng gân ngọc | hai vây ngực dài như cánh, đầu vương miện san hô và đuôi giáp đốt |
| Cửu Nhĩ Linh Hầu | khỉ nhỏ nâu bạc, tai có ba vành mỗi bên | vai rậm lông, sáu vành tai rõ và bàn tay dài | chín nếp vành hợp thành quạt tai, bờm trắng và đuôi vòng lớn |
| Táng Nguyệt Minh Nga | ngài đêm xám, cánh tròn như trăng khuyết | cánh sau kéo dải, thân có giáp mềm, râu lược | cánh vòng kép như nguyệt thực, lưng ngọc đen và đuôi tơ dài |
| Hư Không Du Ngư | cá bạc thân dài, vây trong suốt mỏng | vây lưng chẻ đôi, đuôi quạt và giáp đầu ngọc | bốn vây dài như dải lụa, vảy nổi từng mảng có khoảng rỗng |
| Tinh Giáp Bàn Long | thằn long cuộn thân, bốn chân và vảy màu đồng | sừng đôi, giáp vai hình sao và đuôi búa | long thân lớn, giáp cổ ba tầng, sừng vòng và vây lưng ngọc |
| Chấp Niệm Mộng Lộc | hươu đen trắng, gạc gỗ khuyết một nhánh | gạc kết nút dây ước, bờm cổ dài và vó đá | gạc thành hai cổng khác hình, yếm ngọc và lông vai xếp lá |
| Tịch Lôi Thần Thiềm | cóc tím sẫm, bụng vàng cũ và mào thấp | hai vai giáp sấm, túi họng lớn, chân sau mạnh | mào ba đỉnh, đĩa giáp lưng và sừng ngắn bên má |
| Thiên Cấm Huyền Xà | rắn đen vàng, đầu góc cạnh, vảy có ô vuông | sừng ngang, giáp cổ như cổ áo, đuôi chia vảy bản | hai dải vây sườn, mào ấn vuông và giáp bụng vàng xếp tầng |
| Nhân Quả Huyền Ô | quạ xám bạc, một lông ngực đỏ, chân dài | mào nghiêng, đuôi tam giác và cánh hoa văn đối xứng | cánh có hai vòng lông lớn, mỏ ngọc và đuôi bảy lông |
| Luân Hồi Kim Thiền | ve màu ngọc vàng, cánh bốn lá mỏng | giáp ngực chia ba tầng, cánh dài có gân vòng | vỏ lưng mở như vương miện, hai cánh chính bản lớn và đuôi kim |
| Phệ Ảnh Ma Bằng | chim bằng mực đen, mào thấp, cánh răng lược | vai vảy đen, cánh rộng thêm hàng lông và đuôi chẻ | mào sừng cong sau, giáp ngực ôm và cánh ba tầng lớn |
| Cổ Đạo Thạch Hống | thú đá dáng sư tử thấp, miệng rộng, tai cuộn | sống vai dựng, hàm giáp đôi và chân trụ bốn ngón | gạc đá hình vòng đứt, giáp lưng như điện nhỏ và đuôi cột |
| Quy Khư Hư Bạng | trai khổng lồ vỏ lam đen có bốn chân ngọc ngắn | vỏ có gờ xoắn, mép ngọc lớn, chân giáp khớp | hai lớp vỏ mở thành thành lũy, ngọc lõi treo giữa và chân đá vững |
| Văn Thú Tinh Vực | văn thú xám tím, vòi dài, sáu chân và cánh hẹp | giáp tím dày, chân trước móc, cánh nở lớn và mắt vàng | giáp vàng đen phân lớp, vòi ngọc dài hơn, cánh đôi có gân đỏ và chân móc trụ |
| Hỗn Nguyên Giới Kình | kình non xanh mực bay thấp, hai vây lớn và ngọc trán | mào giáp, vây ngực dài và sống lưng cột tinh thể | thân giáp vòm rộng, bốn vây tầng, râu ngọc và đuôi nguyệt khuyết |

Lượt săn chỉ tiêu khi vượt và nhận thưởng thành công. Thua hoặc bỏ cuộc trả lượt, các phần thưởng chưa chốt của chuyến đó được bỏ. Chỉ một chuyến săn có thưởng hoạt động tại một thời điểm. Bốn ổ trong mỗi khu xác định rõ huyết hệ nhận ấn.

Nguồn: [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 8.2. Mười hai đạo hữu và 36 nhiệm vụ riêng

Trạng thái nguồn: Đặc tả thiết kế.

Quan hệ phát triển qua sáu bậc Sơ ngộ (0), Tương thức (100), Tin cậy (250), Tri kỷ (450), Đồng hành (700) và Đồng tâm (1.000). Mỗi NPC có ba nhiệm vụ, lần đầu lần lượt cho 100, 150 và 200 điểm.

Các hệ số, chi phí, số lượt và điều kiện định lượng trong mục này là số liệu thiết kế được lưu trong hồ sơ dự án.

Từ 450 điểm và hoàn nhiệm vụ thứ ba, người chơi có thể mở trợ chiến hoặc kết nghĩa. 700 điểm mở tuyến tình cảm cho NPC đủ điều kiện. 1.000 điểm cùng tuyến lời hứa mở khả năng hôn phối. Kết nghĩa và tình bạn cũng cho hiệu quả chiến đấu tương đương.

#### Hồ sơ và chiêu trợ chiến

| Đạo hữu | Vai trò · mốc gặp | Trợ chiến | Tuyến tình cảm |
| --- | --- | --- | --- |
| Bạch Tố | đan sư · Nguyên Anh | Tịnh Mạch: hồi 8% H và gỡ 1 độc · hồi 45 s | Có |
| Mặc Nghiên | hồn tu giữ khế · Nguyên Anh | Dẫn Đăng: xóa 1 hiệu ứng có lợi thường của địch và gây 120% A · hồi 45 s | Có |
| Lạc Tinh Dao | quan tinh sư · Hóa Thần | Tinh Châm: 150% A và thêm 15 điểm phá tư thế · hồi 45 s | Có |
| Yên Từ | cấm trận sư · Vấn Đỉnh | Tĩnh Trận: khiên 10% H trong 5 s và giảm 15% sát thương đòn niệm kế · hồi 45 s | Có |
| Sở Kình | luyện thể · Nguyên Anh | Trấn Bộ: chặn tối đa 8% H sát thương trong 3 s rồi đánh 130% A · hồi 45 s | Có |
| Tô Hành | kiếm tu du hành · Nguyên Anh | Hồi Phong Trảm: 190% A lên mục tiêu bị phá giáp, nếu chưa có thì 140% A · hồi 45 s | Có |
| Nguyệt Chi | thủy pháp và huyễn thuật · Anh Biến | Thủy Kính: gỡ 1 chậm và giảm chính xác địch 10% trong 5 s · hồi 45 s | Có |
| Trầm Uyên | người giữ ký ức · Khuy Niết | Hồi Ảnh: hoàn 5% linh lực tối đa và hồi 5% H · không tua lại kết quả máy chủ · hồi 45 s | Có |
| Tề Nham | người giữ di tích · Nguyên Anh | Cốt Trận: khiên 8% H và kháng phản phép 10% trong 5 s · hồi 45 s | Chỉ đồng hành hoặc kết nghĩa |
| Linh Quân | giáo tập tông môn · Hóa Thần | Chỉnh Tức: xóa một suy yếu và tăng hồi phục nhận 10% trong 6 s · hồi 45 s | Chỉ đồng hành hoặc kết nghĩa |
| Hạ Vân | thư lại nghiên cứu ý cảnh · Vấn Đỉnh | Khảo Chứng: đánh dấu mục tiêu 6 s để đòn kế gây thêm 100% A · hồi 45 s | Chỉ đồng hành hoặc kết nghĩa |
| Từ Hạc | thợ mộc phàm nhân · Hóa Thần | Mộc Tâm: tượng gỗ ký ức tạo khiên 7% H và hồi 3% H · không đưa phàm nhân thật vào chiến trường · hồi 45 s | Chỉ đồng hành hoặc kết nghĩa |

#### Nhiệm vụ và hệ quả

| Đạo hữu | Nhiệm vụ | Lựa chọn | Hệ quả |
| --- | --- | --- | --- |
| Bạch Tố | Dược Khê Không Còn Nước | Tìm mạch nước bị cấm trận chặn · ưu tiên cứu ruộng thuốc hoặc dẫn nước về trạm bệnh | cứu ruộng: nhận giống quý · cứu trạm: nhận ghi chép trị thương · cùng +100 thiện cảm |
| Bạch Tố | Một Thang Thuốc Hai Người | Có đủ thuốc thường cứu cả hai · chọn tự đi lấy thuốc hoặc nhờ tông môn và nhận món nợ nhiệm vụ | tự đi: mở cảnh đi đêm · nhờ giúp: mở nhiệm vụ trả ân · cùng +150 thiện cảm |
| Bạch Tố | Tên Người Trong Dược Điển | Tìm tác giả công thức thất truyền · công khai đồng tác giả hoặc lưu bản riêng để bảo vệ nhân chứng | công khai: danh thiếp học giả · giữ kín: thư tri kỷ · cùng +200 thiện cảm |
| Mặc Nghiên | Đèn Không Có Chủ | Một đèn hồn giữ tiếng nói người mất · chọn giải lời nhắn hoặc tìm thân nhân còn sống | giải lời nhắn: ngọc giản ký ức · tìm thân nhân: chân dung kỷ niệm · cùng +100 |
| Mặc Nghiên | Người Mang Tiếng Ác | Truy dấu hồn ấn giả trong chợ · công bố ngay hoặc đặt bẫy người làm giả | công bố: nhiệm vụ bảo vệ nhân chứng · đặt bẫy: trận truy kích · cùng +150 |
| Mặc Nghiên | Khế Ước Không Xiềng Xích | Đối mặt cám dỗ lấy sức mạnh từ hồn bị giam · chọn giải khế hoặc chuyển sang khế tự nguyện | giải khế: đèn mở cửa · tự nguyện: dải văn khế · cùng +200 |
| Lạc Tinh Dao | Sao Rơi Không Có Tên | Khảo sát ba mảnh sao tại đài · chọn cứu hộ trước hoặc dựng lớp neo chống sập | cứu hộ: thẻ đội cứu nạn · dựng neo: bản thiết kế đài · cùng +100 |
| Lạc Tinh Dao | Bản Đồ Bị Xóa | Khôi phục nhật ký người quan tinh · công bố tọa độ tài nguyên hoặc giữ vùng trú ẩn khỏi tranh chấp | công bố có kiểm soát: hợp đồng giám sát · giữ kín: lối đi riêng · cùng +150 |
| Lạc Tinh Dao | Cùng Nhìn Một Vì Sao | Vượt cơn mưa sao, đặt tên đài theo người thầy hoặc người mất trong cứu hộ | hai lựa chọn đổi bảng tên trang trí, không đổi chỉ số · cùng +200 |
| Yên Từ | Cổng Làng Khóa Ngược | Sửa trận bảo vệ đang giam dân · chọn tháo lõi hoặc dựng cầu tạm rồi sửa | tháo lõi: trận đuổi quái · cầu tạm: nhiệm vụ hộ tống · cùng +100 |
| Yên Từ | Nét Bút Sai Một Ly | Điều tra một bản vẽ do chính Yên Từ từng ký · góp ý riêng hoặc cùng giải thích trước dân | riêng: thư thú nhận · công khai: biên bản minh bạch · cùng +150 |
| Yên Từ | Một Cửa Luôn Để Mở | Xây trận mới có lối thoát dân sự · chọn cổng hoa hoặc cầu đá cho ngoại hình động phủ | hai nhánh chỉ khác trang trí và đoạn thoại · cùng +200 |
| Sở Kình | Bàn Tay Không Nâng Nổi Kiếm | Giúp thợ rèn hồi phục sau tai nạn bằng tìm nẹp và nguyên liệu, không phép chữa mọi bệnh | tự rèn nẹp: đồ trang trí bàn nghề · mời thợ: chân dung tập thể · cùng +100 |
| Sở Kình | Vết Nứt Trên Thiên Trụ | Đỡ ba nhịp địa chấn · chọn bảo vệ kho lương hoặc cứu người mắc kẹt bằng tuyến khác | mỗi lựa chọn có một trận khác, cả hai cứu người thành công · cùng +150 |
| Sở Kình | Sức Mạnh Đặt Xuống | Luận võ không sát thương với học trò · chọn chỉ dẫn thủ hoặc chỉ dẫn phản kích | hai nhánh mở hoạt cảnh dạy võ, cùng quyền trợ chiến · cùng +200 |
| Tô Hành | Thanh Kiếm Chưa Trả | Tìm chủ cũ của kiếm · chọn gặp người thừa kế hoặc người thợ sửa lần cuối | mở hai cuộc đối thoại khác nhau, cùng +100 |
| Tô Hành | Một Trận Không Có Người Thắng | Giải tranh chấp hai kiếm phái · luận bàn cả hai hoặc tìm bằng chứng giao ước cũ | luận bàn: phù hiệu trung lập · bằng chứng: ngọc giản lịch sử · cùng +150 |
| Tô Hành | Đường Về Không Hẹn | Giúp Tô Hành hoàn tất lời hứa, chọn cùng đi một đoạn hoặc chờ ở cầu cũ | đều mở lời mời tri kỷ và cảnh đoàn tụ, cùng +200 |
| Nguyệt Chi | Bóng Trăng Dưới Giếng | Một làng thấy ký ức khác nhau · hỏi từng người hoặc kiểm tra gương cấm dưới nước | hai nhánh cho góc nhìn khác nhau của cùng sự kiện · +100 |
| Nguyệt Chi | Nụ Cười Của Ảo Ảnh | Phát hiện người thân trong huyễn cảnh · chọn nói thật ngay hoặc dẫn họ tự nhận ra | không có đáp án duy nhất · đều giải thoát, +150 |
| Nguyệt Chi | Mặt Nước Không Giữ Người | Hủy gương cưỡng giữ linh thức · giữ mảnh làm kỷ niệm hoặc trả chúng về sông | ngoại hình quạt hoặc chuông nước khác nhau · +200 |
| Trầm Uyên | Ngày Không Trôi | Điều tra một thị trấn lặp ngày · tìm người nhớ hoặc vật không bị lặp | hai tuyến dẫn tới cùng lõi ký ức · +100 |
| Trầm Uyên | Lời Hứa Đã Quá Hạn | Đưa thư muộn cho người nhận · kể toàn bộ hoặc mời họ đọc nhật ký người gửi | giữ quyền lựa chọn của người nhận, +150 |
| Trầm Uyên | Viết Tiếp Trang Trống | Thoát vòng lặp mà không xóa đời đã sống · chọn mang hạt giống hoặc cuốn sổ đi tiếp | một vật trang trí động phủ khác nhau, +200 |
| Tề Nham | Bia Đá Không Chủ | Ghi lại mười dấu khắc · chọn dập bản hoặc dựng bản sao bằng đất | cùng +100 và một bản đồ |
| Tề Nham | Mộ Không Có Tên | Bảo vệ khu mộ khỏi khai thác · chọn đàm phán hoặc thử thách người chiếm giữ | cùng +150, phần thưởng ngang giá |
| Tề Nham | Người Trông Cửa Cuối | Nhận trách nhiệm giữ thư viện · chọn số hóa bằng ngọc giản hoặc truyền nghề người mới | cùng +200 và quyền kết nghĩa |
| Linh Quân | Buổi Học Bỏ Dở | Tìm ba học trò nghỉ học · hỏi nguyên nhân hoặc đến giúp việc gia đình | cùng +100, không phạt học trò |
| Linh Quân | Đề Thi Không Đáp Án | Thiết kế bài thi cho ba hướng tu khác nhau | chọn thiên thủ hoặc thiên công, cùng +150 |
| Linh Quân | Người Thầy Được Nghỉ | Tổ chức lớp tự quản · chọn học trò điều phối hoặc nhóm luân phiên | cùng +200, mở trợ chiến kết nghĩa |
| Hạ Vân | Bản Ghi Mâu Thuẫn | Đối chiếu lời kể hai nhân chứng · chọn hỏi tiếp hoặc tìm vật chứng | cùng +100, mở ghi chú nhật ký |
| Hạ Vân | Tên Bị Gạch | Khôi phục tên người có công bị lãng quên | chọn bia chung hoặc thư riêng, cùng +150 |
| Hạ Vân | Quyển Sách Chưa Khép | Biên tập bản thảo đa góc nhìn | chọn thứ tự nhân vật khác nhau, cùng +200 |
| Từ Hạc | Con Chim Chưa Bay | Hoàn thành đồ chơi gỗ · chọn dáng chim hoặc thuyền | cùng +100, vật trang trí khác nhau |
| Từ Hạc | Mùa Mưa Cuối Xưởng | Sửa mái và đưa học trò đến nhận nghề | chọn giữ xưởng cũ hoặc dựng xưởng chung, cùng +150 |
| Từ Hạc | Người Ở Lại Trong Gỗ | Hoàn tất lời gửi gắm · kết cục NPC theo chương đã chọn, không hồi sinh tùy tiện | +200 · trợ chiến dùng vật kỷ niệm, không NPC bất tử |

Đội thường trực gồm tu sĩ và một linh thú. Trong hoạt động có trợ chiến, chọn một nguồn trợ chiến từ NPC, bạn kết nghĩa hoặc đạo lữ cho mượn. Người hỗ trợ xuất hiện 2,5–4 giây, hồi 45 giây và tối đa ba lần trong trận 180 giây.

Để hôn phối giữa người chơi, cả hai cần đạt Nguyên Anh, tài khoản đủ bảy ngày, đã kết bạn ba ngày và cùng xác nhận. Lời mời có hiệu lực 72 giờ. Mỗi nhân vật có tối đa một liên kết đạo lữ hoặc hôn phối chính. Mỗi bên có quyền kết thúc, giữ tài sản cá nhân và chờ 24 giờ trước liên kết mới.

#### Tính cách đạo hữu

| Nhân vật | Điều coi trọng |
| --- | --- |
| Bạch Tố | tôn trọng người bệnh, giữ lời, không khoe công |
| Mặc Nghiên | tự chủ trước chướng niệm, điều tra chứng cứ, không cưỡng đoạt hồn |
| Lạc Tinh Dao | ghi nhận sự thật, giữ bầu trời chung, không bán tọa độ dân cư |
| Yên Từ | giải pháp ít tổn thất, kỷ luật, thừa nhận sai lầm |
| Sở Kình | bảo hộ người yếu, công bằng, không đồng nhất sức mạnh với quyền lực |
| Tô Hành | không bỏ bạn giữa đường, giữ lời, chấp nhận thất bại |
| Nguyệt Chi | không dùng ảo ảnh ép buộc, tôn trọng ký ức, cứu người trước bảo vật |
| Trầm Uyên | sống với lựa chọn hiện tại, không sửa ký ức người khác, giữ chứng cứ |
| Tề Nham | tôn trọng di tích và người đã mất |
| Linh Quân | dạy người mới, không làm nhục người thua |
| Hạ Vân | dẫn nguồn rõ, sửa nhận định sai, chia sẻ hiểu biết |
| Từ Hạc | giữ lời hứa và trân trọng đời thường |

#### Kiếm thiện cảm

| Nguồn | Điểm và giới hạn thiết kế |
| --- | --- |
| Ba nhiệm vụ riêng | 100, 150, 200 điểm lần đầu. |
| Nhiệm vụ ngày | Mười điểm/lượt, tối đa hai nhiệm vụ cho mỗi NPC/ngày. |
| Tặng quà | Năm hoặc mười điểm tùy sở thích. |
| Trần quà mỗi NPC | 30 điểm/ngày. |
| Trần quà cả tài khoản | 60 điểm/ngày. |
| Ghim theo dõi | Tối đa ba NPC cùng lúc. |

Thân thiết được giữ khi người chơi nghỉ. Các lựa chọn khác sở thích dẫn đến lời thoại hoặc nhiệm vụ tương ứng. Một nhân vật có thể có nhiều đạo hữu quen biết, đồng thời chỉ chọn một nguồn trợ chiến trong hoạt động cho phép.

Trợ chiến người chơi cần sự đồng ý chia sẻ. Quyền mượn có thời hạn bảy ngày. Sức hỗ trợ được chuẩn hóa theo cảnh giới của người gọi, hệ số giới hạn 0,85–1,15 so với mức chuẩn. Trợ chiến dùng một kỹ năng được chọn trước, có thể gọi theo điều kiện máu dưới 40%, boss đang niệm, cần giải trạng thái hoặc có ấn phù hợp.

Lễ cơ bản dùng Khế Ước Đồng Tâm Hạp, tức đạo cụ Khế Đồng Hành, cùng 16.000 linh thạch mỗi bên theo bảng phí thiết kế. Hai bên tự xác nhận phần đóng góp. Kết nghĩa dùng chi phí và phần hỗ trợ chiến đấu tương đương.

#### Tổ chức liên kết

| Bước | Điều kiện và kết quả |
| --- | --- |
| Lời mời | Cả hai đủ Nguyên Anh, tài khoản bảy ngày, kết bạn ba ngày, cùng đồng ý và đang có quyền tương tác. Lời mời 72 giờ. |
| Ký khế | Hai bên xem chi phí và tự chấp thuận. |
| Tổ chức | Chọn lễ thường hoặc trang trí, hoạt cảnh khoảng 90 giây có thể bỏ qua. Hai bên đã ký có thể hoàn tất theo lịch đã đặt. |
| Nhận kỷ niệm | Tên quan hệ trên hồ sơ, trang trí động phủ, hoạt cảnh chào và quyền trợ chiến được đồng ý. |
| Kết thúc | Một trong hai bên có thể chấm dứt. Quyền gọi trợ chiến mới bị thu hồi, các món cá nhân và ký ức đã có tiếp tục thuộc chủ. |
| Hủy lễ trước khi tổ chức | Hoàn phần đóng góp chưa tiêu cho từng người. |
| Liên kết tiếp theo | Chờ 24 giờ. |

Nguồn: [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

## 9. Bí cảnh, boss bản đồ và boss chung

### 9.1. Mười hai bí cảnh và 72 phòng

Trạng thái nguồn: Đặc tả thiết kế.

Mỗi bí cảnh gồm sáu phòng. Chọn hướng đi, cứu người, nghỉ hoặc nhận vật liệu trước khi gặp boss. Mỗi ngày có ba lượt thưởng dùng chung, trữ tối đa sáu. Luyện tập không tiêu lượt và không phát thưởng.

Các hệ số, chi phí, số lượt và điều kiện định lượng trong mục này là số liệu thiết kế được lưu trong hồ sơ dự án.

Vượt bí cảnh nhận 10 ấn, 8 tinh luyện và 5 tinh chất. Lần đầu cộng 30 ấn, 50 cảm ngộ và mở công thức hoặc chứng nhận. Bảng thưởng lặp có khoáng 60%, trang bị 25%, trang công thức 10%, mảnh pháp bảo 5%. Sau tám lần liên tiếp thiếu trang bị, lần thứ chín bảo đảm có trang bị nếu đủ điều kiện. Có thể dùng 60 ấn chọn một món bộ hoặc 120 ấn chọn món đặc trưng.

#### Cửa vào và dấu hiệu boss

| Bí cảnh | Cảnh giới | Boss | Cơ chế và tín hiệu báo trước |
| --- | --- | --- | --- |
| Mộ Đan Tàn Ảnh | Nguyên Anh | Đan Cốt Thủ Mộ | ba ấn đan đổi vai trò khiên/hồi/DOT mỗi 12 s · ưu tiên phá ấn hồi trước · sàn đá nâng ba bậc và khói mảnh hướng về ấn đang hoạt động |
| Lôi Trì Phong Ấn | Hóa Thần | Lôi Trì Pháp Khôi | tích điện 0–100 · khi 70 cần dùng ngắt, khiên hấp thu quá 3 đòn phát phản điện · cọc đồng sáng theo ba nhịp, có số phụ đề |
| Huyền Cốt Động | Nguyên Anh | Cốt Ngục Cự Khôi | ba lớp tư thế 30/40/50 phá thế · đỡ đúng nhịp làm mất tư thế, thuần sát thương kém hiệu quả · vai nặng hạ xuống trước 2.5 s, vệt đất báo đường nện |
| U Đăng Cổ Các | Anh Biến | U Đăng Khế Chủ | đèn thật mang dấu khế, đánh bóng sai tăng suy hồn · xóa hiệu ứng có lợi mở cửa sát thương · ngọn đèn thật không rung, vòng khế hiện 2 s trước triệu ảnh |
| Vạn Cấm Lưu Lang | Vấn Đỉnh | Lưu Lang Cấm Sư | ấn A→B→C đúng trình tự phá khóa · xóa mọi ấn cùng lúc khiến cửa đổi · ba biểu tượng có tên và màu khác nhau, không dựa riêng màu |
| Đoạn Giới Kiếm Trủng | Khuy Niết | Kiếm Trủng Chấp Niệm | boss chặn spam cùng kỹ năng · dùng ba nhóm kỹ năng khác nhau mở giáp 6 s · kiếm trước ngực đổi góc báo thế phòng, nhật ký báo nhóm kỹ năng bị khắc |
| Táng Lôi Tinh Uyên | Toái Niết | Tinh Uyên Lôi Chủ | lôi chết không gây DOT mà khóa hồi · dùng thanh tẩy trước đợt đánh lớn · vòng sét tụ ở cổ chân 3 s và trụ hồi chuyển trắng |
| Cổ Diệu Phế Thành | Không Niết | Cổ Thành Mạch Vệ | chuyển công trái/phải: một bên hấp phép, bên kia hấp vật lý · đánh đúng mặt không cần điều khiển đi bộ · mảng vai mở sáng trước 2 s, mục tiêu selector chọn điểm yếu |
| Vô Sinh Mộng Vực | Không Linh | Mộng Giới Vô Danh | boss ghi đòn cuối của chủ · lặp kỹ năng bị phản 40%, đòn khác nhóm kỹ năng xóa ghi · biểu tượng kỹ năng bị ghi hiện trên khung boss, không cần nhớ hiệu ứng |
| Quy Tắc Thiên Cung | Không Huyền | Thiên Cung Chấp Luật | mỗi pha đặt 1 luật: không hồi quá 15% H/10 s, không hơn 3 DOT, không chồng khiên · vi phạm tăng phòng boss 10% tối đa 30% · ba bảng luật rõ trước trận, timer đổi pha cố định |
| Hắc Hà Khế Ngục | Nguyên Anh | Hắc Hà Khế Phán | Dùng khế đối trọng để tạo cửa đánh. Tác dụng Ma Chướng áp dụng theo mục Ma tu. thanh khế đối trọng 0–100 có chú thích, boss chạm 90 mở điểm yếu |
| Quy Nguyên Chứng Đài | Không Kiếp | Quy Nguyên Giám Đạo | ba bài sát thương/bảo hộ/giải cấm cùng lượt, chọn hai để qua · không có một hướng tu vô hiệu hoàn toàn · đài chia ba ký hiệu có tên, có xem trước yêu cầu trước lượt |

#### Mộ Đan Tàn Ảnh

| Phòng | Thử thách và lựa chọn |
| --- | --- |
| Cửa Mộ | đánh hai đợt cốt binh, giữ pet khỏi bia phản thương |
| Ba Lò Cũ | chọn lò nguyên vẹn: +1 lọ hồi, boss có khiên · chọn lò nứt: +5 mạch ngọc sau vượt ải, boss có DOT |
| Thư Khế Thợ Đan | trả thư cho người giữ mộ: +20 thiện cảm Bạch Tố · giữ để khảo chứng: +20 cảm ngộ, có nhiệm vụ trả thư sau |
| Giếng Nguyên Tức | nghỉ hồi 20% H hoặc lấy 5 tinh chất và bỏ hồi |
| Đan Cốt Thủ Mộ | boss 180 s, giải luân phiên ấn · thua giữ mở phòng, không giữ phần thưởng |
| Kho Ngọc Mạch | sau vượt ải chọn 1:2 Thông Mạch Đan hoặc 5 mạch ngọc · ngoài gói roll chung |

#### Lôi Trì Phong Ấn

| Phòng | Thử thách và lựa chọn |
| --- | --- |
| Bờ Hồ | đánh lôi tinh · đòn đất hoặc ngắt giúp giảm tải |
| Cọc Dẫn Điện | nối cọc ngắn: phòng sau ít địch · nối cọc dài: +8 khoáng sau vượt ải, nhận chậm 10% |
| Người Canh Mưa | sửa áo mưa cho NPC: gỡ chậm · hỏi ký ức cũ: +25 cảm ngộ và trận phụ |
| Đài Tĩnh Lôi | chọn kháng lôi 10% hoặc thêm 1 lần ngắt tự động |
| Lôi Trì Pháp Khôi | phá hai cọc trước 60 s · boss dưới 35% dùng một đòn lôi lớn cần phòng hộ |
| Kho Đồng Cổ | chọn 5 tinh chất hoặc 1 Kháng Lôi Ngọc Đan |

#### Huyền Cốt Động

| Phòng | Thử thách và lựa chọn |
| --- | --- |
| Xương Cổ Ngoại Động | đánh khôi nhỏ, mỗi khiên vỡ phải chọn hồi hay tiếp |
| Trụ Áp Cốt | nhận thử sức: +10 tôi cốt và HP tối đa tạm-10% · đường vòng: không giảm HP, ít tài nguyên |
| Bia Người Luyện Thể | giữ tên người thất bại: +20 Thủ Hộ · mài lại để tập: +20 Bất Khuất |
| Suối Ngọc | hồi 20% H hoặc tăng 20 phá thế lần đầu |
| Cốt Ngục Cự Khôi | vượt ba tư thế trong 180 s, không cần Cổ Thần để vào |
| Hòm Tôi Cốt | chọn 10 tôi cốt hoặc 2 Cương Cốt Dưỡng Thể Đan |

#### U Đăng Cổ Các

| Phòng | Thử thách và lựa chọn |
| --- | --- |
| Bậc Thang Hồn | đánh ba bóng giữ cửa · không cộng actor chiến đấu ngoài giới hạn |
| Bảy Ngọn Đèn | thắp đèn vô danh: +1 thanh tẩy, giảm phần thưởng khoáng 5 · dập: +10 khoáng, boss có thêm bóng |
| Lời Nhắn Trong Khung | đem về người gửi: +25 tin cậy Mặc Nghiên · đọc tại chỗ: +25 Nhân Quả |
| Ban Công Tĩnh Tức | chọn kháng hồn 10% hoặc hồi linh lực 20 |
| U Đăng Khế Chủ | đánh đúng chủ hồn hai lần, tránh nổ khi đèn mất |
| Khế Ấn Cổ | chọn 3 mảnh Tàng Hồn Cổ Phiên hoặc 6 tinh chất |

#### Vạn Cấm Lưu Lang

| Phòng | Thử thách và lựa chọn |
| --- | --- |
| Khẩu Lang | đánh cấm khôi để nhận chìa tượng trưng |
| Cửa Ba Ấn | giải tuần tự: boss yếu khiên · cưỡng phá: thêm 10 nguyên liệu, boss mạnh khiên 20% |
| Bản Vẽ Sai | sửa giúp người giữ cửa: +20 thiện cảm Yên Từ · giữ lỗi làm mồi: thêm 1 lượt giải cấm |
| Tĩnh Thất Hẹp | chọn kéo dài hiệu ứng có lợi 1 s hoặc giảm tiêu linh lực 5% trong lượt |
| Lưu Lang Cấm Sư | boss đổi chuỗi ở 70/35% HP, không đổi ngẫu nhiên sau khi cấu hình chốt đầu trận |
| Ngọc Đồ | chọn 1 trang bản vẽ chưa có trong Rèn Thiên Văn Trận Bàn–Rèn Thiên Văn Bội hoặc 10 cảm ngộ |

#### Đoạn Giới Kiếm Trủng

| Phòng | Thử thách và lựa chọn |
| --- | --- |
| Kiếm Khí Ngoại Vi | đánh kiếm ảnh không có phần thưởng actor riêng |
| Cầu Đoạn Giới | qua cầu ngắn: nhận nứt giáp 5% · ghép cầu: tiêu 5 khoáng, giảm 1 đợt địch |
| Di Thư Kiếm Chủ | gửi kiếm về người chờ: +25 Hữu Tình · đặt tại mộ: +25 Vô Thường |
| Thềm Vô Phong | chọn hồi 20% H hoặc miễn phản kiếm một lần |
| Kiếm Trủng Chấp Niệm | đổi rotation theo thế phòng, phá thế khi boss giữ kiếm ngang |
| Tàn Kiếm Đồ | chọn 5 mảnh Sinh Tử Song Ngọc hoặc 8 tinh chất |

#### Táng Lôi Tinh Uyên

| Phòng | Thử thách và lựa chọn |
| --- | --- |
| Vành Uyên | ba đợt tinh thú, giữ nguyên hướng tu cấu hình chốt đầu trận mỗi trận |
| Hai Mảnh Sao | gắn mảnh hồi: +1 hồi phục, boss thêm 15% HP · gắn mảnh công: +10% phá thế, không hồi |
| Người Chở Tro | hộ tống: +30 thiện cảm Lạc Tinh Dao · đi trước mở đường: +30 Bất Khuất |
| Đài Tĩnh Điện | chọn giải 1 hiệu ứng bất lợi hoặc phòng hộ 10% trong 10 s đầu boss |
| Tinh Uyên Lôi Chủ | ngắt khóa hồi ở 30/90 s, bỏ khống chế không hiệu lực chuyển thành phá thế |
| Tinh Vật Tàn | chọn 5 mảnh Nhân Quả Kết Thằng hoặc 12 tinh luyện |

#### Cổ Diệu Phế Thành

| Phòng | Thử thách và lựa chọn |
| --- | --- |
| Cổng Đá | phá khôi canh, không tính là Cổ Thần thật |
| Ngã Ba Tinh Mạch | dẫn mạch vào tường: thêm khiên, mất 5 phần thưởng · vào lò: thêm 10 phần thưởng, nhận vết chậm |
| Tên Trên Đá | ghi lại tên dân: +30 Thủ Hộ · truy nguyên chiến sự: +30 Nhân Quả |
| Kho Nghỉ | chọn bỏ hiệu ứng bất lợi hoặc giữ để cộng 5 ấn sauvượt ải |
| Cổ Thành Mạch Vệ | đổi mục tiêu selector theo vai, không mở cùng hai điểm yếu |
| Kho Cổ Diệu | chọn 5 mảnh Chân Giả Kính hoặc 15 tôi cốt |

#### Vô Sinh Mộng Vực

| Phòng | Thử thách và lựa chọn |
| --- | --- |
| Giấc Mộng Đầu | đánh phiên bản khôi của hướng tu hiện tại hệ số 0.8 |
| Nhà Không Chủ | đi vào: nhận 1 ký ức và thêm trận · bỏ qua: hồi 10% HP |
| Người Chờ Cửa | giữ lời hứa: +35 Hữu Tình · nói sự thật: +35 Chân Giả, không gắn một lựa chọn là sai đạo đức |
| Giếng Tỉnh Mộng | chọn đổi một luật auto cho trận sau hoặc nhận 15 linh lực |
| Mộng Giới Vô Danh | không dùng lặp cùng kỹ năng liên tiếp, nguồn kích hoạt hiệu ứng không đếm kỹ năng mới |
| Mảnh Tỉnh | chọn 6 mảnh Tịch Diệt Sa Lậu hoặc 20 cảm ngộ |

#### Quy Tắc Thiên Cung

| Phòng | Thử thách và lựa chọn |
| --- | --- |
| Bậc Luật | đánh khôi theo luật đơn để học |
| Phòng Cân Bằng | chọn xóa luật hồi nhưng thêm khống chế · hoặc giữ đủ luật nhận 10 phần thưởng |
| Văn Bản Không Tên | đọc hộ người giữ: +40 Tín Niệm · chất vấn quyền lập luật: +40 Tự Tại |
| Giếng Định Tâm | chọn phục 20% HP hoặc thêm 1 lần bỏ qua vi phạm |
| Thiên Cung Chấp Luật | ba pha 70/35%, chốt luật trước lượt không tạo lại kết quả vì thua |
| Đạo Văn | chọn 6 mảnh Khuy Thiên Đạo Bàn hoặc 5 mảnh Tàn Dạ Nhật Luân |

#### Hắc Hà Khế Ngục

| Phòng | Thử thách và lựa chọn |
| --- | --- |
| Bến Khế | chọn độ sâu theo cảnh giới · không cho thấp tầng roll đồ cao |
| Ba Tờ Giao Ước | nhận rủi roHP-10% đổi 10 ấn · hoặc chọn khế ổn định không phạt |
| Oan Hồn Xin Rời | giải khế: +25 tin cậy Mặc Nghiên · hỏi sự thật trước rồi giải: thêm trận, +25 cảm ngộ |
| Trạm Vô Thanh | chọn điều tiết Ma Chướng/khế áp hoặc hồi 20% H. Tác dụng Ma Chướng áp dụng theo mục Ma tu. |
| Hắc Hà Khế Phán | ngắt lúc boss tiêu khế, không dùng ma tu cũng có chiến thuật |
| Khế Hạp | chọn 8 mảnh pháp bảo trongdanh sách rơi đã mở hoặc 10 ấn gear phụ |

#### Quy Nguyên Chứng Đài

| Phòng | Thử thách và lựa chọn |
| --- | --- |
| Chân Đài | đánh 3 thủ vệ để nhận ba chứng môn |
| Chọn Hai Đạo | chọn 2/3 bài: công, thủ, ngộ · phần còn lại là đường phụ không bắt buộc |
| Người Ở Bờ Bên Kia | mang ký ức người cũ: +50 Hữu Tình · gửi lại làm nền thế giới: +50 Thủ Hộ |
| Khoảng Nghỉ Cuối | đổi trợ chiến hoặc nhận 1 thanh tẩy · không đổi đồ giữa trận boss |
| Quy Nguyên Giám Đạo | ba pha kiểm chứng hai đạo đã chọn, xem tiêu chí trước lần thử |
| Hòm Quy Nguyên | chọn 8 mảnh Vạn Giới Cấm Môn hoặc 8 mảnh Quy Nguyên Cổ Đạo Đỉnh |

Ấn được tích theo từng bí cảnh và độ sâu đã mở. Người chơi chọn đúng món trong cửa đổi của bí cảnh đó. Gói rơi trang bị chỉ chứa món đủ cảnh giới. Mỗi lần hoàn tất mới chốt phần thưởng của toàn chuyến, đồng thời chọn một phần quà cuối phòng sáu.

Lượt được giữ khi bắt đầu và tiêu khi hoàn tất. Thua hoặc bỏ trả lượt, còn đồ chưa chốt của chuyến được xóa. Checkpoint giữa phòng giúp theo dõi tiến độ và lựa chọn. Tải lại một lượt đã vào tiếp tục dùng cùng kết quả và đường đi đã ghi.

Lựa chọn truyện cho thiện cảm, cảm ngộ hoặc chứng nhánh chỉ phát một lần cho mỗi nhân vật và nhánh. Phần thưởng vật liệu ghi trong gói lặp có thể nhận ở các chuyến hợp lệ tiếp theo. Quyền bảo đảm trang bị lần thứ chín được theo dõi theo bí cảnh, chế độ và bậc.

#### Thưởng lặp ngẫu nhiên

| Kết quả | Tỷ lệ | Lượng theo bảng thiết kế |
| --- | --- | --- |
| Khoáng | 60% | 10 |
| Trang bị | 25% | 1 |
| Trang công thức | 10% | 1 |
| Mảnh pháp bảo | 5% | 2 |

Khi đã đủ điều kiện pháp bảo, nhóm 5% chọn đều một loại trong danh sách pháp bảo của bí cảnh. Cửa khảo chứng cho đổi năm ấn bí cảnh lấy một mảnh. Nguồn đổi mảnh cho phép chủ động tích một món cụ thể.

Nguồn: [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 9.2. Boss bản đồ và boss chung

Trạng thái nguồn: Đặc tả thiết kế.

Hồ sơ thiết kế có 55 boss thuộc năm nhóm. Mười thủ lĩnh khu săn, chín boss Cổ Thần và mười hai boss bí cảnh có hồ sơ ở các mục tương ứng. Hai bảng dưới đây tra riêng 24 boss còn lại.

Các hệ số, chi phí, số lượt và điều kiện định lượng trong mục này là số liệu thiết kế được lưu trong hồ sơ dự án.

#### Mười hai boss bản đồ

| Boss | Vị trí · cảnh giới | Cơ chế | Dấu hiệu |
| --- | --- | --- | --- |
| Mạch Ngọc Tà Khôi | Bạch Cốt ven Thanh Khê · Nguyên Anh | hút linh lực · phá hai mạch tay trước khi đánh tim | mạch tay kéo sáng 2 s |
| Lôi Môn Cổ Vệ | phụ vùng Hàn Vụ · Hóa Thần | cửa hấp 3 đòn phép rồi phản · dùng ngắt hoặc đòn vật lý | cửa lưng mở 3 khấc trước phản |
| Mộng Trạch Họa Yêu | đầm hóa phàm · Hóa Thần | đánh vật giả hồi boss · chọn vật thật dựa shadow marker | bóng thật có vòng neo ngọc dưới chân |
| Tiên Tủy Hoang Khôi | mỏ tiên linh · Anh Biến | ba mạch tiên tủy thaysát thương type mỗi 15 s | vân ngực đổi biểu tượng nguyên tố |
| Đoạn Cấm Kiếm Sứ | vành ngoài Vạn Cấm · Vấn Đỉnh | xóa một hiệu ứng có lợi cao nhất · dùng hiệu ứng có lợi mồi trước hộ thể | kiếm chỉ tên hiệu ứng có lợi trong combatlog |
| Âm Hà Chấp Đăng | nhánh U Minh · Âm Hư | hút hồi phục thành khiên · thanh tẩy dấu trước hồi phục lớn | đèn chứa biểu tượng hồi đảo chiều |
| Dương Cực Thạch Quân | bờ linh dương · Dương Thực | nóng lên theo số kỹ năng spam · đánh thường hạ nhiệt | đường vân đỏ đầy dần và timer 12 s |
| Khuy Giới Tinh Chu | Vạn Tinh nhánh khe · Khuy Niết | neo mục tiêu bằng cấm chế · đổi kỹ năng giải trước burst | sợi neo vẽ rõ đích và thời gian |
| Tịnh Nguyên Huyền Điểu | thác tinh vực · Tịnh Niết | tịnh hóa mọi DOT mỗi 18 s, burst sau thời điểm này | cánh gập và hai lớp vòng tịnh 2 s |
| Toái Giới Thiết Ngưu | bãi xương sao · Toái Niết | phá thế cao · đòn phản kích đúng mở yếu nhanh hơn sát thương | chân phải càođất 3 nhịp |
| Không Phách Cấm Tượng | Hư Không Liệt Vực nhánh · Không Linh | hóa vô thể 6 s · cần tạo cấm ấn trước khi vô thể | vòng chân đứt từng mảng trong 3 s |
| Huyền Tâm Giới Hầu | Vô Thanh Đạo Giới nhánh · Không Huyền | chép một kỹ năng mạnh nhất trận sau 45 s · lưu kỹ năng ngắt | mắt hiện icon kỹ năng sắp chép |

#### Mười hai boss chung

| Boss | Cảnh giới | Cơ chế · hướng khắc chế | Nhóm thưởng |
| --- | --- | --- | --- |
| Tinh Hà Cự Khuyển | Nguyên Anh | sủa đẩy thế, đánh vào sau sủa mở điểm yếu 6 s · Hồn/kiếm | cống hiến linh thú và tinh luyện |
| Hàn Thiên Mẫu Giao | Hóa Thần | băng đóng hồi theo mốc 75/40% · thanh tẩy có giá trị · Lôi/thanh tẩy | dược liệu cao và mảnh pháp bảo |
| Vạn Đăng Hồn Khuyết | Anh Biến | nhiều đèn chia sẻ HP · ưu tiên đèn chữa boss · Cấm trận/Hồn | mảnh Tàng Hồn/Thiên Cấm |
| Thiên Trụ Cổ Ngưu | Vấn Đỉnh | tư thế ba đợt · phá đúng nhịp chặn nện toàn trận · Luyện thể | cổ huyết và tinh văn thường |
| Âm Dương Song Khế | Dương Thực | đổiâm/dương · dùng hai nguồn đòn khác nhóm kỹ năng · Đa dụng | mảnh ý cảnh nghiên cứu |
| Khuy Tinh Đạo Điểu | Khuy Niết | tránh spam cùng nhóm kỹ năng, nhận điểm phá luật chứ không chỉ sát thương · Kiếm/Cấm | mảnh bản nguyên |
| Tịnh Hải Cổ Bạng | Tịnh Niết | vỏ đóng giảm 90% · tích lực bộc phát đúng cửa mở · Lôi/đơn mục tiêu | mảnh Nhân Quả/Thôn Pháp |
| Toái Nhật Nham Long | Toái Niết | lửa ăn khiên, đỡ theo ngưỡng chứ không chồng toàn trận · Luyện thể/hồi | khoáng cao và cổ huyết |
| Không Niết Táng Linh | Không Niết | mỗi 30 s bắt giữ một hiệu ứng có lợi · cần chọn hiệu ứng có lợi mồi · Hồn/ý cảnh | tinh chất thức linh pháp bảo |
| Không Linh Kình Chủ | Không Linh | gió hư không cắt sát thương vượt ngưỡng time · kỹ năng chuyển pha có lợi · Lôi/kiếm | khế ấn pet có hạn mức |
| Huyền Kiếp Lôi Mẫu | Không Huyền | chín nhịp sét chia 3 nhóm, ngắt đúng nhịp nhận điểm bảo hộ · Cấm/luyện thể | mảnh chống kiếp và cổ pháp |
| Quy Khư Chấp Giới | Không Kiếp | chọn vai đánh/giữ/giải cấm trước mỗi lần thử · đều có điểm đóng góp · Mọi hướng tu | mảnh pháp bảo cuối, ngoại hình không độc quyền top |

Boss chung có máu dùng chung, ba giai đoạn và cửa sổ mẫu 24 giờ. Các mốc thưởng cá nhân là 100, 300 và 600 điểm. Phần thưởng lần đầu, tiến trình bản đồ và phần thưởng cá nhân được xét riêng.

#### Lượt và phần thưởng boss bản đồ

| Nội dung | Quy tắc thiết kế |
| --- | --- |
| Vượt lần đầu | Một chứng mở nhánh. |
| Thưởng phong phú | Một lần/ngày/boss. |
| Gói lặp | Năm tinh chất cùng bậc và sáu tinh luyện. |
| Mảnh món đặc trưng | 10% nhận thêm một mảnh. Mười mảnh đổi một món đã mở. |

#### Boss chung và điểm đóng góp

| Nội dung | Quy tắc thiết kế |
| --- | --- |
| Lịch | Tối đa ba boss chung đang mở trong một ngày trên world, cửa sổ 24 giờ. |
| Lượt | Ba lượt đóng góp/ngày dùng chung, một lần đánh tối đa 180 giây. |
| Điểm | Sát thương chuẩn hóa và hoàn cơ chế, trần 600 điểm/ngày. |
| Mốc 100 | Mười tinh chất. |
| Mốc 300 | Thêm mười tinh luyện và ba mảnh pháp bảo. |
| Mốc 600 | Thêm năm mảnh pháp bảo và một huy hiệu. |
| Hạ boss | Người có ít nhất 100 điểm nhận một gói phụ. |
| Xếp hạng | Khung, danh hiệu và tối đa 20% nguyên liệu phụ. |
| Tham gia sau khi boss đã hạ | Đánh ảnh chiến để lấy mốc cá nhân còn thiếu. |

Các mốc cá nhân chỉ nhận một lần cho mỗi boss của đợt đó. Một lượt đã bắt đầu trước giờ đóng có tối đa 180 giây để hoàn tất. Điểm đóng góp phụ thuộc vai trò và cơ chế, cho phép cấu hình đánh, giữ hoặc giải cấm có phần việc tương ứng.

Nguồn: [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

## 10. Tông môn, bang hội, PvP, giao dịch và cộng đồng

### 10.1. Tông môn, bang hội, PvP và Chợ

Trạng thái nguồn: Quy định và thông báo dự án.

Tông môn NPC là nơi học truyền thừa; bang hội là tổ chức của người chơi. Hoạt động Đấu Trường, Tông Môn Tỉ Võ và Chiến Tuyến có quy tắc trợ chiến, tham gia và xếp hạng riêng.

#### Hoạt động và quy tắc

| Hoạt động | Điều cần biết |
| --- | --- |
| Đấu Trường | Hướng dẫn người chơi nêu mở PvP từ Trúc Cơ. Quy định ngày 13/11/2026 không cho dùng Đạo Lữ trong Đấu Trường. |
| Tông Môn Tỉ Võ | Quy định ngày 13/11/2026 cho dùng Đạo Lữ. Kiểm tra chế độ đang tham gia trước khi xếp trợ chiến. |
| Tông môn NPC | Học công pháp, nhận nhiệm vụ, tích danh vọng và đổi vật phẩm bằng cống hiến. Năm môn có hồ sơ: Thanh Vân Kiếm Các, Lôi Đình Cốc, Thiết Sơn Môn, Hồn Đăng Các và Cấm Văn Sơn Trang. |
| Bang hội người chơi | Có quản lý thành viên, đóng góp, hoạt động tập thể và xếp hạng. Nội dung cập nhật 05/11 đề cập thời gian online thành viên, bảng xếp hạng bang, đổi Ấn và bang chiến. |
| World boss | Thiết kế dùng sinh lực chung và ghi đóng góp từ lượt chiến đấu riêng. Điều kiện nhận thưởng phụ thuộc từng boss/hoạt động. |
| Chợ giao dịch | Cho mua hoặc niêm yết các món được phép giao dịch. Thông báo 12/11/2026 nêu thuế Chợ là 30%. |
| Đấu giá | Có thời hạn lô, bước nâng giá, giữ và hoàn tiền đặt giá; xem bảng đấu giá trong phần Chiến Tuyến và kinh tế. Không suy rộng mức thuế của Chợ sang các cơ chế chưa có xác nhận. |

#### Giá trang bị được đề cập ngày 16/11

Chủ dự án yêu cầu phân giá linh thạch theo phẩm Phàm đến Đạo, với mức cao nhất của phẩm Đạo là 55.000.000 linh thạch. Nguồn hiện có chưa xác nhận bảng giá chốt cho từng phẩm và cách áp dụng mức giá này. Wiki không coi bảng phân bổ giá do trợ lý đề xuất là giá niêm yết bắt buộc.

#### Khống chế và cân bằng PvP

Các trao đổi ngày 15/11 có nội dung xem xét hồi chiêu và xác suất khống chế. Chưa có bộ thông số cân bằng đã được xác nhận áp dụng, vì vậy phần quy tắc PvP không gán tỷ lệ choáng hoặc đóng băng thử nghiệm.

Nguồn: [SRC-01](#src-01-cẩm-nang-người-chơi), [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch), [CTX-11A](#ctx-11a-giới-thiệu-tông-môn-bảo-trì-và-cộng-đồng), [CTX-11B](#ctx-11b-ma-tu-chợ-và-trợ-chiến-pvp), [CTX-11C](#ctx-11c-thiên-đạo-kết-thúc-sự-kiện-giá-và-chuẩn-bị-noel).

[Về mục lục](#mục-lục)

### 10.2. Vấn Đạo Chiến Tuyến

Trạng thái nguồn: Đặc tả thiết kế.

Chiến tông môn diễn ra theo mùa trên bản đồ 13 điểm. Các đội bố trí phòng thủ, dùng lượt đánh để chiếm đường tiếp tế và tích điểm giữ đất.

Các hệ số, chi phí, số lượt và điều kiện định lượng trong mục này là số liệu thiết kế được lưu trong hồ sơ dự án.

Chiến Tuyến kéo dài 14 ngày. Ngày 1 đăng ký, ngày 2–13 có sáu vòng 48 giờ, ngày 14 tổng kết. Mỗi vòng gồm 6 giờ chuẩn bị, 36 giờ tranh điểm và 6 giờ đóng sổ. Tông môn cần ít nhất năm thành viên hợp lệ, tối đa 20 chính thức và 10 dự bị. Người tham gia từ Nguyên Anh, tài khoản bảy ngày, đã ở tông môn ít nhất 48 giờ.

Mỗi người chính thức có ba lượt tấn công và một lượt trinh sát mỗi vòng. Mỗi điểm thủ có tối đa ba vị trí. Hạ hết đội thủ để đổi chủ. Điểm giữ đất cần đường tiếp tế về doanh trại, chiếm lần đầu trong vòng thêm 5 điểm. Thắng vòng được 3 điểm mùa, hòa 1, thua 0.

#### Mười ba vị trí và đường nối

| Điểm | Địa danh | Điểm/giờ khi có tiếp tế | Kề với |
| --- | --- | --- | --- |
| A | Doanh A | Doanh trại | Dược Lâm Tây, Cổ Đạo Tây, Khoáng Trấn Tây |
| A1 | Dược Lâm Tây | 1 | Doanh A, Thiên Quan Tây Bắc |
| A2 | Cổ Đạo Tây | 1 | Doanh A, Thiên Quan Tây Bắc, Địa Quan Tây Nam |
| A3 | Khoáng Trấn Tây | 1 | Doanh A, Địa Quan Tây Nam |
| L1 | Thiên Quan Tây Bắc | 2 | Dược Lâm Tây, Cổ Đạo Tây, Vấn Đạo Đài |
| L2 | Địa Quan Tây Nam | 2 | Cổ Đạo Tây, Khoáng Trấn Tây, Vấn Đạo Đài |
| C | Vấn Đạo Đài | 5 | Thiên Quan Tây Bắc, Địa Quan Tây Nam, Thiên Quan Đông Bắc, Địa Quan Đông Nam |
| R1 | Thiên Quan Đông Bắc | 2 | Vấn Đạo Đài, Dược Lâm Đông, Cổ Đạo Đông |
| R2 | Địa Quan Đông Nam | 2 | Vấn Đạo Đài, Cổ Đạo Đông, Khoáng Trấn Đông |
| B1 | Dược Lâm Đông | 1 | Thiên Quan Đông Bắc, Doanh B |
| B2 | Cổ Đạo Đông | 1 | Thiên Quan Đông Bắc, Địa Quan Đông Nam, Doanh B |
| B3 | Khoáng Trấn Đông | 1 | Địa Quan Đông Nam, Doanh B |
| B | Doanh B | Doanh trại | Dược Lâm Đông, Cổ Đạo Đông, Khoáng Trấn Đông |

Trưởng hoặc phó tông môn đăng ký và bố trí phòng thủ. Phí đăng ký theo thiết kế là 160.000 linh thạch từ quỹ đóng góp tự nguyện, với một mùa hướng dẫn miễn phí cho tông môn mới. Mỗi tài khoản đại diện một tông môn trong mùa. Thay dự bị được thực hiện trong sáu giờ chuẩn bị vòng tiếp theo.

Một thành viên bảo vệ tối đa một vị trí trên mỗi điểm và tối đa ba vị trí trên toàn bản đồ. Mỗi trận kéo dài tối đa 180 giây. Thắng hạ một vị trí thủ. Sau khi hạ hết các vị trí, điểm đổi chủ. Tông môn có mười phút sắp lại đội thủ trong lúc thủ vệ tiêu chuẩn giữ điểm.

Điểm ngoài tạo một điểm/giờ, quan ải giữa hai điểm/giờ và Vấn Đạo Đài năm điểm/giờ khi có tiếp tế. Điểm được tích theo thời gian thực giữ đất. Chiếm lần đầu một điểm trong vòng nhận thêm năm điểm. Khi bằng điểm, xét thời gian kiểm soát Vấn Đạo Đài có tiếp tế, sau đó xét số mục tiêu chiến thuật khác nhau. Nếu vẫn bằng, vòng kết thúc hòa.

#### Đóng góp cá nhân trong một vòng

| Hành động | Điểm |
| --- | --- |
| Trận tấn công hợp lệ | 5 |
| Thắng trận tấn công | Thêm 3 |
| Trinh sát có mục tiêu | 2 |
| Giữ vị trí thủ đã chịu tấn công | 2, tối đa hai lần |
| Mỗi bài hậu cần chuẩn hóa | 3, tối đa hai bài |
| Trần mỗi vòng | 30 |

#### Huy hiệu mùa

| Điều kiện | Huy hiệu |
| --- | --- |
| Đạt 5 đóng góp | 10 |
| Đạt 15 đóng góp | Thêm 20 |
| Đạt 25 đóng góp | Thêm 30 |
| Thắng vòng và có ít nhất 5 đóng góp | Thêm 20 |
| Hòa vòng và có ít nhất 5 đóng góp | Thêm 15 |
| Thua vòng và có ít nhất 5 đóng góp | Thêm 10 |
| Đủ tham gia ba vòng | 60 cuối mùa |
| Hạng 1–10 | Thêm 60 cuối mùa |
| Hạng 11–30 | Thêm 40 cuối mùa |
| Nhóm còn lại | Thêm 20 cuối mùa |

Huy hiệu đổi ngoại hình, khung, trang trí và một lượng vật liệu phổ thông giới hạn. Thưởng cá nhân được ghi theo phần tham gia, người rời tông môn vẫn có quyền nhận phần đã chốt. Kết thúc mùa tính lại thành tích mùa theo lịch hoạt động.

Nguồn: [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 10.3. Chợ, niêm yết và đấu giá

Trạng thái nguồn: Đặc tả thiết kế.

Chợ cho người chơi tìm vật phẩm đủ điều kiện giao dịch, xem giá, phẩm, cảnh giới, cường hóa và nguồn nhận trước khi mua. Các giao dịch dùng linh thạch trong game.

#### Vật phẩm tham gia giao dịch

| Nhóm | Quy tắc |
| --- | --- |
| Trang bị | Món có thể giao dịch, đủ điều kiện bán và đang ở trong túi. |
| Nguyên liệu | Nguyên liệu có thuộc tính giao dịch. |
| Pháp bảo | Phôi đủ điều kiện giao dịch theo nguồn của món. |
| Công thức | Bản công thức có quyền giao dịch. |
| Đồ đang sử dụng | Tháo khỏi vị trí dùng và xử lý trạng thái có liên quan trước khi đưa lên chợ. |
| Món tiến trình hoặc phần thưởng giới hạn | Xem trạng thái khóa giao dịch và điều kiện nguồn nhận trong mô tả món. |

Chợ giá cố định có tìm kiếm, bộ lọc, thời hạn và lịch sử giao dịch. Đăng bán chuyển món sang trạng thái chờ giao dịch. Khi bán xong, món tới người mua và người bán nhận linh thạch sau phần thuế hoặc phí được công bố. Lô hết hạn hoặc hủy hợp lệ trả đồ về chủ.

Đấu giá mở giao dịch từ Kết Đan với tài khoản từ bảy ngày. Lô chạy 12 hoặc 24 giờ. Giá mở tối thiểu 20 linh thạch, phí đăng 1% làm tròn lên, tối thiểu một linh thạch.

Bước nâng giá ít nhất 5% của giá hiện tại, làm tròn lên và tối thiểu một linh thạch. Đặt giá trong 120 giây cuối có thể gia hạn đến 120 giây từ lần đặt, tổng cộng tối đa 10 phút. Có thể hủy trước khi có người đặt. Tiền của người bị vượt giá được trả, vật phẩm hết hạn không bán được trả chủ. Linh thú đã khế, chứng nhận truyện, vật phẩm khóa và phần thưởng độc quyền sự kiện bị loại khỏi các lô.

Đặt đấu giá giữ đủ mức tiền đang dẫn. Người đang dẫn tự nâng chỉ giữ thêm phần chênh. Khi có giá vượt, tiền đã giữ của người trước được trả. Màn đặt giá hiện mức tối thiểu tiếp theo và số dư còn dùng được cho các hoạt động khác.

Người mua xem chỉ số thật, cấp cường hóa, nhánh pháp bảo và điều kiện trang bị trước khi đặt. Mỗi món chỉ có một giao dịch đang hoạt động. Khi túi nhận đầy, quyền nhận được chuyển theo cơ chế thư của hệ thống. Giá trên lô là giá do người bán và người tham gia đấu quyết định.

Nguồn: [SRC-02](#src-02-đặc-tả-nền-của-game), [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 10.4. Phân vùng tương tác theo đại cảnh giới

Trạng thái nguồn: Yêu cầu cập nhật đã nêu.

Ngày 25/11/2026, chủ dự án yêu cầu tổ chức người chơi theo vùng gồm ba đại cảnh giới và giới hạn các tương tác chính theo vùng. Đây là quy tắc được yêu cầu cập nhật; nguồn chưa có ngày kích hoạt trên máy chủ.

#### Quy tắc phân vùng

| Nội dung | Quy định |
| --- | --- |
| Quy mô vùng | Mỗi 3 đại cảnh giới tạo thành một vùng tương tác. |
| Giao dịch | Người chơi ở cùng vùng mới giao dịch với nhau trong điều kiện thường. |
| Luận bàn | Ghép tương tác trong cùng vùng. |
| Chiến trường | Tham gia tương tác theo cùng vùng. |
| Tông môn chiến | Áp dụng giới hạn vùng cho tương tác chiến đấu. |
| Cửa xuống vùng thấp | Mỗi tuần có 1 lần cho cảnh giới cao xuống vùng thấp để giao dịch, luận bàn, chiến trường và tông môn chiến. |

Chưa có danh sách chia vùng cụ thể, cách tính các mốc chuyển tiếp, ngày/giờ mở cửa tuần, thời lượng, cách đăng ký hoặc hệ số điều chỉnh chiến đấu. Do đó wiki giữ đúng nguyên tắc mỗi ba đại cảnh giới và một lần mỗi tuần, không tự đặt tên vùng hay lịch hạ phàm.

Quy tắc này là điều kiện tương tác của người chơi. Nó không tự đổi thứ tự cảnh giới, điều kiện mở bản đồ hoặc cơ chế chuyển quyền điều khiển bản thể và phân thân.

Nguồn: [CTX-11F](#ctx-11f-tinh-túy-và-phân-vùng-cảnh-giới).

[Về mục lục](#mục-lục)

### 10.5. Bạn bè, tông môn, thư và nhiệm vụ

Trạng thái nguồn: Đặc tả thiết kế.

Các tính năng xã hội nối người chơi với nhau và với tông môn NPC. Nhiệm vụ, thư và nhật ký giúp theo dõi việc đã làm và phần thưởng còn được nhận.

#### Tương tác xã hội

| Tính năng | Nội dung |
| --- | --- |
| Tài khoản | Đăng nhập, đăng xuất, phục hồi truy cập và xem phiên. Cấu hình ban đầu có một nhân vật trên mỗi world. |
| Hồ sơ công khai | Xem thông tin nhân vật được phép công khai. |
| Bạn bè | Gửi lời mời, kết bạn, chặn và báo cáo. |
| Chat | Kênh thế giới và kênh tông môn với quyền tham gia tương ứng. |
| Thư | Thông báo và phần thưởng từ hoạt động hợp lệ. Mỗi quyền quà được nhận một lần. |
| Tông môn NPC | Học công pháp, nhận nhiệm vụ, tăng danh vọng, chức vị và đổi đồ. |
| Tông môn người chơi | Tạo hoặc gia nhập, xét đơn, phân quyền, nhiệm vụ chung, nghiên cứu, quỹ và boss. |
| Xếp hạng | Cảnh giới, thành tích, boss, PvP và tông môn. |

Quỹ tông môn nhận phần đóng góp mà thành viên tự xác nhận. Thưởng hoạt động cá nhân được trả theo quyền đã ghi nhận của từng người. Khi đổi tông môn NPC hoặc rời tông môn người chơi, màn thao tác cho biết chi phí, quyền và tiến độ liên quan.

#### Các nhóm mục tiêu

| Nhóm | Cách theo dõi |
| --- | --- |
| Chính tuyến | Đi theo chuỗi chương và các điều kiện mở cảnh giới. |
| Hướng dẫn | Có thể đọc lại hoặc bỏ qua phần trình bày khi đã biết thao tác. |
| Ngày và tuần | Chọn hoạt động trong các lựa chọn được cung cấp. Theo giờ làm mới của world. |
| Thành tựu | Theo thành tích chiến đấu, tu hành và sưu tầm. |
| Đồ giám | Tra quái, boss, vật liệu, địa danh và nơi kiếm món cần. |
| Nhật ký kỳ ngộ | Lưu điều kiện, lựa chọn và kết quả của sự kiện gặp được. |
| Trở lại sau khi nghỉ | Xem thay đổi, mục tiêu tiếp theo và hỗ trợ dành cho lần trở lại khi đủ điều kiện. |

Luận bàn phục vụ thử cách đánh. Đấu xếp hạng ghép theo nhóm cảnh giới hoặc điểm đấu và lưu lại trận để xem. Quy tắc đội hình, trợ chiến và thưởng của từng chế độ PvP nằm ở mục hoạt động tương ứng.

Nguồn: [SRC-02](#src-02-đặc-tả-nền-của-game), [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch).

[Về mục lục](#mục-lục)

### 10.6. Discord, mã quà và quy định cộng đồng

Trạng thái nguồn: Quy định và thông báo dự án.

Discord được dùng để hướng dẫn tân thủ, trao đổi, công bố sự kiện, thông báo bảo trì và tập hợp mã quà.

#### Thông tin cộng đồng

| Mục | Nội dung |
| --- | --- |
| Xác thực Discord | Nội dung bảo trì 06/11/2026 nêu bước xác thực Discord trước khi nhập code. Chưa có đặc tả đủ cho từng bước liên kết tài khoản. |
| Bot cộng đồng | Thông báo 12/11/2026 nhắc tới Event Thiên Nghịch và Bot Thiên Đạo Hạ Cấp. Nguồn chưa có sổ lệnh đầy đủ. |
| Miễn phí | Thông báo 07/11/2026 ghi game miễn phí và không nhận Donate/Boost. |
| Ứng xử | Yêu cầu giao tiếp lịch sự, không giả danh Admin, không xúc phạm hoặc trù ẻo đội ngũ phát triển. Nội dung ngày 17/11 nêu hình thức mute channel 1 ngày cho phát ngôn loại này. |
| Nhận thưởng xếp hạng | Sự kiện Chiến Tuyến tháng 11 có giftcode riêng cho Top 1–3 và code an ủi cho hạng còn lại; danh sách vật phẩm trong code không được công bố trong thông báo. |

Các liên kết đăng nhập game, lời mời Discord và mã quà đang còn hiệu lực chưa được xác minh trong nguồn wiki. Tài liệu không tạo đường dẫn mời hoặc mã thưởng thay thế.

Nguồn: [CTX-11A](#ctx-11a-giới-thiệu-tông-môn-bảo-trì-và-cộng-đồng), [CTX-11B](#ctx-11b-ma-tu-chợ-và-trợ-chiến-pvp), [CTX-11C](#ctx-11c-thiên-đạo-kết-thúc-sự-kiện-giá-và-chuẩn-bị-noel), [CTX-11D](#ctx-11d-nội-quy-và-event-chiến-tuyến).

[Về mục lục](#mục-lục)

## 11. Ngoại trang, vòng quay và sự kiện

### 11.1. 36 ngoại trang và năm bộ chỉ số

Trạng thái nguồn: Đặc tả thiết kế.

Danh mục có 24 ngoại trang tu hành và 12 ngoại trang nữ của bảy nhân vật. Chỉ bộ đang mặc cho chỉ số. Sở hữu thêm ngoại trang để đổi cách chơi hoặc diện mạo.

Các hệ số, chi phí, số lượt và điều kiện định lượng trong mục này là số liệu thiết kế được lưu trong hồ sơ dự án.

#### Năm bộ chỉ số

| Bộ chỉ số | Tác dụng khi mặc |
| --- | --- |
| Nghịch Mệnh | Công +3% · sinh lực tối đa +2% |
| Hộ Đạo | Sinh lực tối đa +4% · phòng ngự +4% |
| Phá Chướng | Công +2% · phòng ngự +4% |
| Dưỡng Nguyên | Sinh lực tối đa +4% · linh lực tối đa trong trận +4% |
| Linh Động | Công +2% · sinh lực tối đa +2% · linh lực tối đa trong trận +2% |

Giả sử tu sĩ có 1.000 công và 10.000 sinh lực trước khi mặc, bộ Nghịch Mệnh cho 1.030 công và 10.200 sinh lực. Các ngoại trang trong tủ, danh hiệu, khung, hào quang và lớp thay hình linh thú hay pháp bảo không cộng tiếp. Mộng Hồi Vân Uyển và Hành Trình Nghịch Mệnh dùng chỉ số mượn chuẩn hóa.

#### 24 ngoại trang tu hành

| Ngoại trang | Bộ chỉ số | Nguồn nhận theo thiết kế |
| --- | --- | --- |
| Tàng Phong Du Sĩ | Nghịch Mệnh | hoàn chuỗi Kiếm tu Nguyên Anh |
| Đoạn Giới Kiếm Quân | Nghịch Mệnh | hoàn Đoạn Giới Kiếm Trủng lần đầu ở độ khó chuẩn |
| Ngự Lôi Thanh Y | Phá Chướng | hoàn công pháp Ngự Lôi |
| Cửu Kiếp Lôi Tôn | Phá Chướng | vượt thử thách lôi ba cơ chế |
| Huyền Cốt Hành Giả | Hộ Đạo | hoàn ba bài luyện thể Nguyên Anh |
| Cổ Diệu Chiến Y | Hộ Đạo | hoàn Cổ Diệu Phế Thành và nhiệm vụ bộ Cổ Diệu |
| Tịch Hồn Đăng Khách | Linh Động | hoàn chuỗi khế hồn tự nguyện |
| Vô Sinh Huyền Y | Linh Động | hoàn Vô Sinh Mộng Vực và hồ sơ Tịch Diệt |
| Thiên Văn Bút Sĩ | Dưỡng Nguyên | giải sáu phòng Vạn Cấm Lưu Lang |
| Vạn Giới Trận Chủ | Dưỡng Nguyên | hoàn Quy Tắc Thiên Cung và nghiên cứu cấm chế |
| Cổ Mạch Sơ Tỉnh | Hộ Đạo | đạt Cổ Thần 1 sao |
| Thiên Trụ Hộ Y | Hộ Đạo | đạt Cổ Thần 4 sao |
| Thất Diệu Cổ Thể | Phá Chướng | đạt Cổ Thần 7 sao |
| Cửu Tinh Quy Nguyên | Phá Chướng | đạt Cổ Thần 9 sao |
| Nguyên Tiêu Đăng Y | Linh Động | đổi điểm hoạt động Nguyên Tiêu |
| Thanh Minh Sơn Hành | Dưỡng Nguyên | hoàn nhật ký Sơn Hành theo mùa |
| Trung Thu Nguyệt Bạch | Dưỡng Nguyên | đổi điểm hoạt động Trung Thu |
| Đông Chí Hàn Mai | Hộ Đạo | hoàn hoạt động giữ lửa mùa đông |
| Thủ Thành Huyền Giáp | Hộ Đạo | tham gia đủ 3 vòng chiến tông môn, không cần đứng top |
| Phá Trận Tiên Phong | Phá Chướng | đạt 30 điểm đóng góp mùa bằng nhiệm vụ hợp lệ |
| Tinh Lộ Quân Sư | Linh Động | hoàn 10 nhiệm vụ chiến thuật mùa |
| Vệ Đạo Tông Chủ | Nghịch Mệnh | đổi 300 huy hiệu mùa · mọi vai trò đều mua được |
| Một Đời Áo Vải | Dưỡng Nguyên | hoàn đủ ba hồi chương hóa phàm |
| Vương Lâm · Nghịch Mệnh | Nghịch Mệnh | duy nhất hoạt động Hành Trình Nghịch Mệnh · 500 điểm sự kiện, không bán trực tiếp |

#### 12 ngoại trang nữ

| Ngoại trang | Bộ chỉ số | Nguồn nhận |
| --- | --- | --- |
| Lý Mộ Uyển · Nhất Niệm Tương Phùng | Nghịch Mệnh | 500 điểm Đồng Tâm từ Mộng Hồi Vân Uyển · không trong vòng quay, đấu giá, quà nạp hay shop linh thạch. |
| Hồng Điệp · Chu Tước Hồng Liên | Phá Chướng | 300 điểm Chu Tước trong Chu Tước Hồng Liên. |
| Liễu Mi · Thiên Huyễn Nguyệt Sa | Linh Động | 250 điểm Kính Tâm trong Huyễn Kính Vấn Tâm. |
| Mộc Băng Mi · Thanh Sương Thánh Y | Hộ Đạo | 250 điểm Kính Tâm trong Huyễn Kính Vấn Tâm. |
| Lý Thiến Mai · Lam Điệp Vấn Đạo | Dưỡng Nguyên | 220 điểm Hộ Đạo trong Vân Hải Hộ Đạo. |
| Tây Tử Phượng · Tinh Dạ Đồng Hành | Linh Động | 220 điểm Hộ Đạo trong Vân Hải Hộ Đạo. |
| Lý Mộ Uyển · Đan Tâm Thanh Y | Dưỡng Nguyên | 200 điểm Đan Hội trong Đan Hội Vân Tông. |
| Lữ Yên Phi · Vân Hải Trường Ca | Phá Chướng | 200 điểm Đan Hội trong Đan Hội Vân Tông. |
| Liễu Mi · Nguyệt Ảnh Lưu Ly | Linh Động | Thiên Cơ Bảo Luân: rơi 0,50% mỗi lượt hoặc đổi 80 Bảo Ấn. |
| Mộc Băng Mi · Hàn Cung Tịnh Nguyệt | Hộ Đạo | Thiên Cơ Bảo Luân: rơi 0,50% mỗi lượt hoặc đổi 80 Bảo Ấn. |
| Lý Thiến Mai · Lam Mộng Tinh Hà | Dưỡng Nguyên | Thiên Cơ Bảo Luân: rơi 0,50% mỗi lượt hoặc đổi 80 Bảo Ấn. |
| Hồng Điệp · Xích Diễm Thiên Vũ | Phá Chướng | Thiên Cơ Bảo Luân: rơi 0,50% mỗi lượt hoặc đổi 80 Bảo Ấn. |

Công từ ngoại trang tăng vào chỉ số công vật lý hoặc pháp thuật phù hợp. Phòng ngự tăng vào chỉ số phòng ngự, còn linh lực tối đa tăng dung lượng thi triển trong trận. Các hiệu ứng tạm trong trận tính sau khi mặc ngoại trang.

Chọn một lớp hào quang ngoại hình để hiển thị. Nếu dùng hào quang phụ kiện, lớp này thay hào quang mặc định của bộ đồ. Thay diện mạo không thay quan hệ đạo lữ, giới tính nhân vật hay quyền sở hữu các NPC được nhắc tên.

#### Phạm vi tác dụng của chỉ số ngoại trang

| Hoạt động | Cách áp dụng |
| --- | --- |
| Farm, boss thường, boss chung | Áp bộ chỉ số của trang phục đang mặc. |
| PvP, chiến tông môn | Áp trong cấu hình đã chốt theo luật hoạt động. |
| Mộng Hồi Vân Uyển, Hành Trình Nghịch Mệnh | Dùng chỉ số mượn chung, giữ diện mạo đã chọn. |
| Chu Tước, Huyễn Kính, Vân Hải, Đan Hội | Áp chỉ số nhân vật trong nhóm cảnh giới tham gia. |

Nguồn: [SRC-04](#src-04-đặc-tả-sự-kiện-ngoại-trang-và-thiên-cơ-bảo-luân).

[Về mục lục](#mục-lục)

### 11.2. Sổ sự kiện và hành trình cốt truyện

Trạng thái nguồn: Đặc tả thiết kế.

Các cửa sổ dưới đây tính từ khi từng đợt được mở trên world. Thời lượng được tính riêng cho mỗi đợt tổ chức. Người chơi từ Trúc Cơ có thể tham gia.

Các hệ số, chi phí, số lượt và điều kiện định lượng trong mục này là số liệu thiết kế được lưu trong hồ sơ dự án.

#### Sổ sự kiện

| Sự kiện · bản đồ | Thời lượng · cửa đổi | Cách kiếm lượt và điểm | Đổi trang phục |
| --- | --- | --- | --- |
| Mộng Hồi Vân Uyển · Vân Uyển Mộng Cảnh | 14 ngày + 7 ngày đổi | 7 chương × 30 +7 bài luyện × 20 · nhiệm vụ ngày chọn 1 trong 3, 15 điểm, tính nhiều nhất một nhiệm vụ/ngày. | Lý Mộ Uyển · Nhất Niệm Tương Phùng — 500 Đồng Tâm |
| Chu Tước Hồng Liên · Hồng Liên Đấu Đài | 7 ngày + 7 ngày đổi | 10 bậc vượt lần đầu × 15 điểm · 2 lượt thử luyện/ngày × 25 điểm khi thắng. Luyện lại vô thưởng không mất lượt. | Hồng Điệp · Chu Tước Hồng Liên — 300 Chu Tước |
| Huyễn Kính Vấn Tâm · Thiên Huyễn Kính Các | 10 ngày + 7 ngày đổi | Vượt lần đầu cả tuyến thưởng 60 điểm · mỗi lượt hoàn thành 30 điểm, 2 lượt miễn phí/ngày. Mỗi lượt chọn một trong hai tuyến, không nhân thưởng bằng đổi nhánh. | Liễu Mi · Thiên Huyễn Nguyệt Sa — 250 Kính Tâm, Mộc Băng Mi · Thanh Sương Thánh Y — 250 Kính Tâm |
| Vân Hải Hộ Đạo · Vân Hải Cổ Độ | 7 ngày + 7 ngày đổi | 3 trận/ngày, 20 điểm/trận đủ điều kiện · 3/9/15 trận đạt mốc cộng 20/40/60. Điểm skin không phụ thuộc boss chung có chết. | Lý Thiến Mai · Lam Điệp Vấn Đạo — 220 Hộ Đạo, Tây Tử Phượng · Tinh Dạ Đồng Hành — 220 Hộ Đạo |
| Đan Hội Vân Tông · Vân Tông Đan Viện | 7 ngày + 7 ngày đổi | 5 đề thi đầu × 30 điểm · 2 lượt hộ dược/ngày × 25 điểm. Không tiêu linh dược hiếm bắt buộc đột phá · không xây linh điền thứ hai. | Lý Mộ Uyển · Đan Tâm Thanh Y — 200 Đan Hội, Lữ Yên Phi · Vân Hải Trường Ca — 200 Đan Hội |
| Thiên Cơ Bảo Luân · Thiên Cơ Trân Các | 7 ngày + 7 ngày đổi | 4 nhiệm vụ một lần mỗi lượt, mỗi nhiệm vụ 2 vé · mỗi vé cũng được một Bảo Ấn và một kết quả ngẫu nhiên. | Liễu Mi · Nguyệt Ảnh Lưu Ly — 80 Bảo Ấn, Mộc Băng Mi · Hàn Cung Tịnh Nguyệt — 80 Bảo Ấn, Lý Thiến Mai · Lam Mộng Tinh Hà — 80 Bảo Ấn, Hồng Điệp · Xích Diễm Thiên Vũ — 80 Bảo Ấn |

Hành Trình Nghịch Mệnh là sự kiện riêng dành cho Vương Lâm · Nghịch Mệnh. Bảy chương gồm Người thiếu niên chọn đường, Một lời hứa giữa phàm trần, Kiếm ý trong cơn mưa, Bóng hồn không xiềng xích, Dấu sao trên cổ thể, Một niệm sinh tử và Tự bước qua cửa đạo. Sau mỗi lần vượt đầu, chương cho 30 điểm, bài luyện cho 20 điểm.

Hành Trình Nghịch Mệnh cùng Mộng Hồi Vân Uyển có cấu trúc 14 ngày, bảy ngày đổi sau khi kết thúc. Làm đủ bảy chương và bảy bài luyện được 350 điểm. Thêm mười nhiệm vụ ngày × 15 điểm là đủ 500 để lấy trang phục tương ứng. Có thể đạt tối đa 560 điểm miễn phí mỗi đợt. Vương Lâm · Nghịch Mệnh và Lý Mộ Uyển · Nhất Niệm Tương Phùng chỉ lấy ở hai sự kiện riêng.

#### Các hồi Mộng Hồi Vân Uyển và bài luyện tương ứng

| Hồi | Biến cố và lựa chọn | Mục tiêu thắng | Bài luyện |
| --- | --- | --- | --- |
| Dấu Hương Trong Sương | Dược viên bị bóng mộng nuốt mất lối về · một đan bình còn giữ dấu linh tức. · Theo dấu dược hương / Theo dấu chân người giữ vườn | Giữ đan bình không vỡ, hạ boss trong 120 giây. | Đổi mục tiêu |
| Lửa Đan Không Tắt | Hai lò bị nối bằng cấm tuyến, tắt cả hai khiến dược linh tan. · Giữ lò trái / Giữ lò phải | Ngắt ít nhất 2 lần tích lửa và kết thúc trước 120 giây. | Ngắt niệm |
| Hai Bóng Cùng Một Lời | Kính mộng dựng hai ký ức khác nhau · không nhánh nào tự nhận là nguyên tác. · Tin vào vật chứng / Tin vào chuỗi hành động | Đánh đúng ảnh thật theo auto mục tiêu rule và phá lõi. | Phá huyễn |
| Giữ Một Mạch Sống | Dược linh cạn khí · phải chia linh lực giữa tiến công và bảo hộ. · Bảo vệ mạch chính / Chia dòng dưỡng khí | Mục tiêu bảo hộ còn sống khi hết 90 giây hoặc boss bị hạ. | Bảo hộ |
| Qua Bờ Chấp Niệm | Hồn ảnh níu ký ức thành xiềng · cứu giúp không đòi thu phục NPC có tên. · Tháo từng khế / Phá cột neo | Gỡ đủ 3 dấu/neo rồi hạ bóng mộng. | Thanh tẩy |
| Giữa Lửa Và Tro | Một cơn cháy chỉ là phép thử trong mộng, không phá linh điền thật. · Dẫn lửa ra vòng ngoài / Ép lửa về lõi | Thắng sau hai pha lửa · lựa chọn chỉ đổi cơ chế, không đổi điểm. | Giữ linh lực |
| Nhất Niệm Tương Phùng | Người chơi chọn cách buông bỏ mê chướng · kết thúc trao ngoại hình, không cưới một NPC mới. · Giữ lời hẹn / Bước tiếp cùng ký ức | Vượt cả ba pha trong 180 giây · xem hồi tưởng, nhận quyền đổi skin khi đủ 500 điểm. | Tổng hợp đạo tâm |

#### Boss sự kiện

| Boss | Sự kiện | Cơ chế · cách xử lý |
| --- | --- | --- |
| Dược Sát Trùng Vương | Mộng Hồi Vân Uyển | Mỗi 12 giây đẻ 2 ấu trùng · sát thương diện rộng hoặc ưu tiên ấu trùng làm mất khiên boss. |
| Cấm Đăng Thủ Vệ | Mộng Hồi Vân Uyển | Chu kỳ 15 giây đổi giữa khiên và tích lửa · ngắt niệm 3 giây để tránh đợt lửa. |
| Song Ảnh Tâm Ma | Mộng Hồi Vân Uyển | Hai mục tiêu cùng hiện · đánh ảnh giả 3 lần tạo khiên boss, dấu thật được công khai bằng icon. |
| Hàn Tủy Dược Linh | Mộng Hồi Vân Uyển | Mỗi 18 giây hút 20% MP hiện tại · khiển kỹ năng sau lượt hút và giữ lá chắn cho mục tiêu. |
| Phệ Hồn Mộng Ảnh | Mộng Hồi Vân Uyển | Dấu hồn cộng tối đa 3 · giải dấu hoặc hạ neo làm boss lộ lõi 5 giây. |
| Tàn Hỏa Đan Vệ | Mộng Hồi Vân Uyển | HP 60% và 30% gọi cột lửa · cấm vòng lặp phản sát thương, trần DOT 3 lớp. |
| Tâm Chướng Vô Thanh | Mộng Hồi Vân Uyển | 3 pha 70%/35%: soi ảnh, hút linh lực, bộc phát · mỗi pha có dấu nhận biết và cửa phản ứng. |
| Xích Dực Kiếp Linh | Chu Tước Hồng Liên | Ba nhịp: giáp cánh ở 70% HP · tắt ba hỏa ấn ở 40% · đòn quạt cánh báo trước 3 giây. |
| Thiên Diện Kính Chủ | Huyễn Kính Vấn Tâm | Mỗi 15 giây đổi giữa ảnh thật mang phù ngọc và gương phản · phá gương đúng mở 6 giây yếu điểm. |
| Vân Hải Phệ Tinh Thú | Vân Hải Hộ Đạo | Ba pha chung 70%/35% · mỗi phiên 90 giây ghi sát thương theo phase cấu hình chốt đầu trận · đòn hút MP báo trước 3 giây, phá tinh thể chặn. |
| Ôn Sát Dược Yêu | Đan Hội Vân Tông | Cứ 20 giây gọi một bào tử ưu tiên đánh lò · hạ bào tử hoặc dùng khiên cho lò. Boss yếu khi ba bào tử bị ngăn. |

#### Chu Tước Hồng Liên · mười bậc đài

| Bậc | Bài học | Điểm vượt lần đầu |
| --- | --- | --- |
| 1 | Nhận biết đòn báo trước | 15 |
| 2 | Đổi mục tiêu hỏa ấn | 15 |
| 3 | Phá khiên cánh | 15 |
| 4 | Giữ MP qua đợt hút | 15 |
| 5 | Giải một lớp thiêu | 15 |
| 6 | Hai hỏa ấn đổi chỗ | 15 |
| 7 | Phòng thủ nhịp quạt | 15 |
| 8 | Đánh lõi sau ngắt | 15 |
| 9 | Ba cơ chế xen nhau | 15 |
| 10 | Vượt Xích Dực đủ hai pha | 15 |

#### Huyễn Kính Vấn Tâm · sáu phòng

| Phòng | Lựa chọn | Kết quả |
| --- | --- | --- |
| Tiền Sảnh | Phá gương trái / Phá gương phải | Chọn hiệu ứng có lợi khiên 8% H hoặc hồi 8% MP · không đổi thưởng |
| Hành Lang Hai Bóng | Theo dấu trên ngọc / Theo dấu chân | Chọn cách hiển thị ảnh thật ở phòng 5, lưu vào lượt |
| Tĩnh Kính Đài | Nghỉ hồi 25% HP / Khôi phục 25% MP | Chỉ chọn một, không rời lượt để lấy cả hai |
| Lời Khế Không Chủ | Gỡ từng khế / Phá cột neo | Đổi đối tượng ưu tiên và số lớp dấu trong boss |
| Thiên Diện Nội Điện | Đánh ảnh thật / Dùng cấm trận phá gương | Phải thắng boss · đường đi trước đó quyết định telegraph |
| Minh Tâm Trân Các | Nhận điểm Kính Tâm / Xem lại nhật ký rồi nhận | Hai nút dùng cùng một quyền nhận thưởng · chỉ cộng 30 điểm một lần |

Vân Hải Hộ Đạo dùng boss chung Vân Hải Phệ Tinh Thú. Mỗi phiên tối đa 90 giây. Một phiên đạt điều kiện khi có ít nhất một tác động chiến đấu hữu ích và kéo dài 60 giây, hoặc boss chết sớm trong phiên đã có đóng góp. Ảnh chiến sau khi boss chết cho phép lấy điểm cá nhân còn thiếu.

#### Đan Hội Vân Tông · năm đề thi

| Đề thi | Yêu cầu | Điểm vượt lần đầu |
| --- | --- | --- |
| Giữ Lửa | Giữ HP lò trên 40% qua 60 giây · khiên có thời gian hồi | 30 |
| Dẫn Khí | Cân bằng dùng MP: không cạn MP trong 15 giây cuối | 30 |
| Trừ Sát | Ưu tiên ba bào tử theo dấu, tránh đánh lò mồi | 30 |
| An Dược | Giải dấu ôn sát trước đủ ba lớp | 30 |
| Hợp Đan | Vượt boss với ba nhịp tổng hợp · không tiêu nguyên liệu chế tạo thật | 30 |

#### Lộ trình miễn phí nếu đã làm đủ phần điểm cố định

| Hoạt động | Tối đa mỗi đợt | Số ngày cần để lấy đủ ngoại trang chính |
| --- | --- | --- |
| Mộng Hồi Vân Uyển | 560 Đồng Tâm | 10 |
| Chu Tước Hồng Liên | 500 Chu Tước | 3 |
| Huyễn Kính Vấn Tâm | 660 Kính Tâm | 8 |
| Vân Hải Hộ Đạo | 540 Hộ Đạo | 6 |
| Đan Hội Vân Tông | 500 Đan Hội | 5 |

#### Mở và chơi Mộng Hồi Vân Uyển

| Nội dung | Quy tắc |
| --- | --- |
| Thời gian | 14 ngày hoạt động, thêm bảy ngày đổi. Ngày sự kiện theo mốc 05:00 giờ Việt Nam. |
| Bảy hồi | Mở lần lượt từ ngày 1 đến ngày 7, giữ đến hết đợt. Vào muộn có thể hoàn các hồi đã mở theo thứ tự. |
| Mục tiêu đổi | 500 Đồng Tâm chưa tiêu và đã hoàn hồi 7. |
| Thử lại | Miễn phí, giữ tiến độ hồi đã qua và cho phép học lại cơ chế. |
| Bài luyện | Mỗi hồi mở một bài luyện tương ứng, lần đầu nhận 20 điểm. |
| Nhiệm vụ ngày | Chọn thắng một thử luyện, hoàn ba chu kỳ farm hợp lệ hoặc hoàn một nhiệm vụ thường phù hợp. Mỗi ngày nhận tổng 15 điểm. |
| Ngày chưa tham gia | Lượt nhận nhiệm vụ ngày bắt đầu từ khi tham gia đợt. |
| Phần thưởng phụ | Bốn món dựa trên thành tích, giữ 500 Đồng Tâm dành cho trang phục. |

#### Bộ mượn của Mộng Hồi Vân Uyển

| Thông số hoặc lựa chọn | Giá trị thiết kế |
| --- | --- |
| Sinh lực | 10.000 |
| Công phù hợp | 1.000 |
| Phòng ngự | 400 |
| Linh lực | 1.000 |
| Kiếm | Đơn mục tiêu và ngắt niệm |
| Lôi | Nhiều mục tiêu và thanh tẩy |
| Luyện thể | Khiên và bảo hộ |
| Linh thú đi cùng | Linh Hồ Vân Vĩ chuẩn hóa cho thử luyện |

Nhân vật mượn chỉ dùng trong lượt thử. Ba cấu hình đều có công cụ ứng phó với mỗi phòng. Người chơi chọn nhánh truyện, cấu hình và luật auto, xem dấu báo của boss rồi chỉnh cách đánh khi thử lại.

#### Nhóm cảnh giới của bốn hoạt động chiến đấu

| Nhóm | Cảnh giới |
| --- | --- |
| 1 | Trúc Cơ, Kết Đan |
| 2 | Nguyên Anh, Hóa Thần, Anh Biến |
| 3 | Vấn Đỉnh, Âm Hư, Dương Thực |
| 4 | Khuy Niết, Tịnh Niết, Toái Niết và Ngũ suy |
| 5 | Bước ba đến Đạp Thiên |

Chu Tước Hồng Liên, Huyễn Kính Vấn Tâm, Vân Hải Hộ Đạo và Đan Hội Vân Tông dùng nhóm cảnh giới khi đăng ký. Khi đột phá lên nhóm mới, trận tiếp theo chuyển lên nhóm phù hợp. Điểm mỗi lượt và giá đổi trang phục thống nhất giữa các nhóm.

Lượt miễn phí đã cấp và chưa dùng được giữ trong cùng đợt cho đến lúc đóng hoạt động. Lượt của ngày trước khi đăng ký chưa phát sinh. Ngoài các lượt này, cấu hình thiết kế có tối đa một lượt tầm bảo phụ/ngày giá 1.000 linh thạch. Lượt phụ tạo điểm cửa đổi, còn bảng xếp hạng, sát thương boss chung và mốc số trận miễn phí dùng lượt miễn phí.

Trong chế độ luyện của sự kiện, người chơi có thể thử lại để hiểu cơ chế. Với Chu Tước, Huyễn Kính và Đan Hội, lượt thưởng thua được hoàn theo mặc định thiết kế. Vân Hải tính điểm theo đóng góp của phiên. Mỗi nhân vật hoàn thành một phiên sự kiện trước khi mở phiên kế tiếp.

#### Lộ trình của Hành Trình Nghịch Mệnh

| Chương | Nội dung học |
| --- | --- |
| Người thiếu niên chọn đường | Đọc dấu vết và trận chiến cơ bản. |
| Một lời hứa giữa phàm trần | Bảo vệ thợ mộc. |
| Kiếm ý trong cơn mưa | Ngắt ba đòn niệm. |
| Bóng hồn không xiềng xích | Giải khế, phân biệt ảnh thật. |
| Dấu sao trên cổ thể | Đỡ nhịp chấn bằng bộ mượn. |
| Một niệm sinh tử | Cân bằng hồi phục và sát thương. |
| Tự bước qua cửa đạo | Chọn một trong ba cấu hình mẫu rồi vượt bài tổng hợp. |

Bảy bài luyện của Hành Trình Nghịch Mệnh gồm phòng thủ, ngắt niệm, phá giáp, thanh tẩy, quản lý linh lực, cấm trận và chọn mục tiêu. Mỗi bài cho 20 điểm lần đầu. Người chơi từ Trúc Cơ dùng cấu hình chuẩn hóa trong hoạt động.

Nguồn: [SRC-04](#src-04-đặc-tả-sự-kiện-ngoại-trang-và-thiên-cơ-bảo-luân).

[Về mục lục](#mục-lục)

### 11.3. Thiên Cơ Bảo Luân và 24 món giới hạn

Trạng thái nguồn: Đặc tả thiết kế.

Đây là vòng quay ngoại trang nữ. Mỗi lượt nhận chắc chắn một Bảo Ấn và một kết quả từ bảng dưới. Tích đủ 80 Bảo Ấn sẽ được tự chọn một trong bốn trang phục chưa sở hữu.

Các hệ số, chi phí, số lượt và điều kiện định lượng trong mục này là số liệu thiết kế được lưu trong hồ sơ dự án.

Giá mẫu là 500 linh thạch một lượt hoặc 5.000 cho mười lượt. Có tám vé miễn phí mỗi đợt. Trần 20 lượt/ngày và 120 lượt/đợt gồm cả vé. Với đủ tám vé, mốc đổi đầu tiên cần tối đa 36.000 linh thạch. Trúng sớm vẫn giữ ấn, ấn dư dùng lại khi cùng vòng quay trở lại.

#### Bảng kết quả cho một lượt

| Phần thưởng | Số lượng | Tỷ lệ mỗi lượt |
| --- | --- | --- |
| Liễu Mi · Nguyệt Ảnh Lưu Ly | 1 | 0,5% |
| Mộc Băng Mi · Hàn Cung Tịnh Nguyệt | 1 | 0,5% |
| Lý Thiến Mai · Lam Mộng Tinh Hà | 1 | 0,5% |
| Hồng Điệp · Xích Diễm Thiên Vũ | 1 | 0,5% |
| Thiên Cơ Tinh Bàn | 1 | 2% |
| Huyền Giáp Tinh Văn | 1 | 2% |
| Bảo Sắc | 20 | 10% |
| Bảo Sắc | 8 | 24% |
| Bảo Sắc | 3 | 60% |

#### Bốn nhiệm vụ vé miễn phí

| Nhiệm vụ | Vé nhận |
| --- | --- |
| Hoàn hướng dẫn xem tỷ lệ và bảng đổi một lần · không cần chi linh thạch | 2 |
| Vượt 3 trận farm hợp lệ ở vùng đã mở trong thời gian event | 2 |
| Vượt một thử luyện miễn phí của event đang mở hoặc thử luyện thường | 2 |
| Hoàn 3 nhiệm vụ ngày bất kỳ trong cửa sổ event, không cần liên tiếp | 2 |

Skin trùng chuyển thành 120 Bảo Sắc, ngoại hình phụ trùng chuyển thành 30 Bảo Sắc. Bảo Sắc mua vật trang trí ở cửa đổi. Bảo Ấn dành riêng để đổi bốn skin. Khi đã có đủ cả bốn, hệ thống dừng mua lượt mới.

#### 24 phần thưởng giới hạn

| Phần thưởng | Loại | Sự kiện | Cách nhận |
| --- | --- | --- | --- |
| Dược Ngọc Tương Phùng | Ngoại hình pháp bảo | Mộng Hồi Vân Uyển | Hoàn 7 chương và 7 bài luyện |
| Hồng Liên Trấn Ấn | Ngoại hình pháp bảo | Chu Tước Hồng Liên | Đổi 60 điểm Chu Tước |
| Nguyệt Kính Lưu Ly | Ngoại hình pháp bảo | Huyễn Kính Vấn Tâm | Đổi 40 điểm Kính Tâm |
| Lam Vân Kiếm Châu | Ngoại hình pháp bảo | Vân Hải Hộ Đạo | Đổi 25 điểm Hộ Đạo |
| Đan Hà Lôi Đỉnh | Ngoại hình pháp bảo | Đan Hội Vân Tông | Đổi 25 điểm Đan Hội |
| Thiên Cơ Tinh Bàn | Ngoại hình pháp bảo | Thiên Cơ Bảo Luân | Đổi 200 Bảo Sắc hoặc quay trúng với tỷ lệ 2% |
| Ngọc Hoa Đồng Tâm | Hào quang | Mộng Hồi Vân Uyển | Đạt 500 điểm Đồng Tâm và hoàn chương 7 |
| Hồng Liên Tịnh Hỏa | Hào quang | Chu Tước Hồng Liên | Đổi 60 điểm Chu Tước |
| Thanh Sương Kính Giới | Hào quang | Huyễn Kính Vấn Tâm | Đổi 40 điểm Kính Tâm |
| Tinh Luân Dạ Quang | Hào quang | Thiên Cơ Bảo Luân | Đổi 180 Bảo Sắc |
| Khung Một Lời Hẹn | Khung chân dung | Mộng Hồi Vân Uyển | Vượt chương 7 lần đầu |
| Khung Xích Điệp | Khung chân dung | Chu Tước Hồng Liên | Đổi 40 điểm Chu Tước |
| Khung Vân Hải | Khung chân dung | Vân Hải Hộ Đạo | Đổi 25 điểm Hộ Đạo |
| Khung Đan Tâm | Khung chân dung | Đan Hội Vân Tông | Đổi 25 điểm Đan Hội |
| Một Niệm Không Phụ | Danh hiệu | Mộng Hồi Vân Uyển | Hoàn cả 7 bài luyện |
| Chiếu Kiến Bản Tâm | Danh hiệu | Huyễn Kính Vấn Tâm | Đổi 40 điểm Kính Tâm |
| Đồng Hành Qua Vân Hải | Danh hiệu | Vân Hải Hộ Đạo | Đổi 25 điểm Hộ Đạo |
| Người Giữ Lửa Đan | Danh hiệu | Đan Hội Vân Tông | Đổi 25 điểm Đan Hội |
| Bình Phong Hồng Liên | Trang trí động phủ | Chu Tước Hồng Liên | Đổi 40 điểm Chu Tước |
| Trúc Kính Vấn Tâm | Trang trí động phủ | Huyễn Kính Vấn Tâm | Đổi 40 điểm Kính Tâm |
| Tiểu Đan Lâu | Trang trí động phủ | Đan Hội Vân Tông | Đổi 25 điểm Đan Hội |
| Tinh Đồ Thiên Cơ | Trang trí động phủ | Thiên Cơ Bảo Luân | Đổi 120 Bảo Sắc |
| Vân Vĩ Lam Tinh | Ngoại hình linh thú | Vân Hải Hộ Đạo | Đổi 25 điểm Hộ Đạo |
| Huyền Giáp Tinh Văn | Ngoại hình linh thú | Thiên Cơ Bảo Luân | Đổi 200 Bảo Sắc hoặc quay trúng với tỷ lệ 2% |

Ngoại hình đã nhận được giữ vĩnh viễn và khóa giao dịch. Các sự kiện nữ tiên cho giữ điểm, vé, Bảo Ấn và Bảo Sắc theo nhóm sự kiện để dùng khi mở lại. Hành Trình Nghịch Mệnh có thêm bảy ngày đổi thưởng. Điểm dư được xử lý theo tỷ lệ trang trí công bố cho đợt đó, bảo toàn quyền đổi skin đã đủ điều kiện.

#### Ba vật liệu của Bảo Luân

| Vật liệu | Nguồn và cách dùng |
| --- | --- |
| Vé Bảo Luân | Nhiệm vụ sự kiện cấp vé. Một vé dùng một lượt với cùng tỷ lệ và một Bảo Ấn. |
| Bảo Ấn | Mỗi lượt cấp một ấn. 80 ấn chọn một trong bốn trang phục của vòng quay. |
| Bảo Sắc | Có trong bảng kết quả hoặc nhận khi trúng đồ đã có. Dùng mua các ngoại hình phụ và trang trí ghi trong cửa đổi. |

Màn quay hiển thị tỷ lệ, số vé sẽ dùng, tổng linh thạch và số dư dự kiến. Có thể đặt giới hạn linh thạch cho lượt mua. Vé được dùng trước theo lựa chọn đã xác nhận. Nếu đã có đủ cả bốn trang phục trong khi quay một lô, lô dừng ở lượt hoàn thành bộ sưu tập và chỉ tính số lượt đã thực hiện.

Bốn trang phục có tổng xác suất rơi trực tiếp 2% mỗi lượt. Theo bảng tỷ lệ, xác suất nhận ít nhất một trang phục từ quay ngẫu nhiên sau 80 lượt xấp xỉ 80,14%. Với một trang phục cụ thể, xác suất xấp xỉ 33,04%. Bên cạnh kết quả quay, đủ 80 Bảo Ấn cho quyền đổi trang phục tự chọn.

Mỗi lần đổi cần 80 Bảo Ấn và một trang phục chưa sở hữu. Có thể thay mục tiêu theo dõi trước khi đổi. Ngoại trang nhận từ quay sớm vẫn giữ toàn bộ số Bảo Ấn đang tích. Sau khi đợt kết thúc, điểm, vé, Bảo Ấn và Bảo Sắc còn dư được giữ cho nhóm sự kiện tương ứng.

Nguồn: [SRC-04](#src-04-đặc-tả-sự-kiện-ngoại-trang-và-thiên-cơ-bảo-luân).

[Về mục lục](#mục-lục)

### 11.4. Lịch và thể lệ sự kiện tháng 11/2026

Trạng thái nguồn: Lịch và thể lệ đã thông báo.

Các mốc dưới đây là thời gian và thể lệ đã được chủ dự án nêu. Trạng thái thời gian được tính đến ngày 27/11/2026; không dùng thời lượng mẫu của thiết kế để tự kéo dài một đợt sự kiện đã có ngày đóng cụ thể.

#### Lịch sự kiện

| Sự kiện | Thời gian đã nêu | Cơ chế công bố | Tình trạng thời gian đến 27/11 |
| --- | --- | --- | --- |
| Đan Hội Vân Tông | Đóng lúc 21:00 ngày 15/11/2026 | Thông báo nhắc dùng Đan để đổi quà trước giờ đóng. | Đã qua giờ đóng theo thông báo. |
| Vòng Xoay Nghịch Mệnh | Thông báo kết thúc ngày 15/11/2026 | Chưa truy xuất được giờ đóng và bảng thưởng cuối cùng của đợt này. | Đã có thông báo kết thúc. |
| Event Chiến Tuyến | 00:00 ngày 18/11 đến 21:00 ngày 22/11/2026 | Top 1, 2, 3 có giftcode giá trị riêng; các hạng còn lại có code an ủi. | Đã qua cửa sổ sự kiện đã thông báo. |
| Black Friday / Hắc Thị | Mở 3 ngày từ 21/11/2026; tái mở mỗi 2 tuần | Vật phẩm được bật mí khi mở. Nguồn không xác nhận bảng hàng, giá hoặc mức giảm. | Đợt 21–23/11 đã qua; giữ chu kỳ tái mở 2 tuần, chưa gán giờ mở đợt kế tiếp. |
| Thánh Thụ Giáng Sinh – Ban Phước | 00:30 ngày 23/11 đến 23:50 ngày 30/11/2026 | 20 phần thưởng, không giới hạn lượt mở mỗi ngày; bảng tỷ lệ bên dưới. | Đang nằm trong cửa sổ lịch đã công bố. |

#### Event Chiến Tuyến

Đợt tháng 11 xếp hạng để trao giftcode. Thông báo dành mã giá trị riêng cho ba vị trí đầu và mã an ủi cho những hạng còn lại. Nguồn không công bố nội dung cụ thể của giftcode; các gói quà từng được đề xuất không được đưa thành phần thưởng chính thức trong wiki.

#### Thánh Thụ Giáng Sinh – Ban Phước

#### Bảng xác suất được chốt ngày 22/11

| Vị trí quà | Số món | Xác suất mỗi món | Xác suất cả nhóm |
| --- | --- | --- | --- |
| 1–5: Cực phẩm | 5 | 0,2% | 1% |
| 6–10 | 5 | 1% | 5% |
| 11–15 | 5 | 5% | 25% |
| 16–20 | 5 | 13,8% | 69% |
| Tổng | 20 | Theo từng món | 100% |

Tỷ lệ được hiểu cho từng món trong nhóm. Tổng năm món cực phẩm là 1% trong một lượt theo bảng đã chốt. Nguồn chưa cung cấp tên và số lượng cụ thể của cả 20 phần thưởng để đưa thành danh mục.

Không giới hạn lượt mở mỗi ngày. Nguồn chưa xác nhận loại vé hoặc vật liệu tiêu hao cho mỗi lượt, vì vậy chưa có căn cứ để mô tả mọi lượt mở là miễn phí.

#### Black Friday / Hắc Thị

Quy tắc được nêu là một đợt kéo dài ba ngày và lặp lại sau mỗi hai tuần. Vật phẩm chỉ được bật mí khi sự kiện mở. Thông báo ngày 20/11 còn nêu máy chủ tạm ngưng sáng 21/11 để đi lại dây điện; chưa có khung giờ bảo trì cụ thể.

Nguồn: [CTX-11C](#ctx-11c-thiên-đạo-kết-thúc-sự-kiện-giá-và-chuẩn-bị-noel), [CTX-11D](#ctx-11d-nội-quy-và-event-chiến-tuyến), [CTX-11E](#ctx-11e-black-friday-và-thánh-thụ-giáng-sinh).

[Về mục lục](#mục-lục)

## 12. Ngũ Hành Linh Căn và Thiên Nghịch Châu

### 12.1. Mở Ngũ Hành Linh Căn và Thiên Nghịch Châu

Trạng thái nguồn: Đặc tả thiết kế.

Theo đặc tả thiết kế ngày 23/11/2026, tình trạng triển khai cần được xác minh trong bản game. Tính năng bắt đầu từ Nguyên Anh, dành cho bản thể Tiên Nghịch đã gia nhập một tông môn NPC. Năm căn Kim, Mộc, Thủy, Hỏa, Thổ nuôi một lõi châu ở giữa và tăng các chỉ số riêng.

Người chơi nâng từng căn, đưa cả năm tới ngưỡng cần thiết, thăng bậc châu rồi chọn một đường cộng hưởng. Châu khuếch đại phần chỉ số do năm căn tạo ra. Hiệu lực chiến đấu yêu cầu vũ khí chính phù hợp truyền thừa của tông môn NPC hiện tại.

Ngũ Hành Linh Căn là nghiên cứu tùy chọn. Đột phá cảnh giới chính có bộ điều kiện riêng. Thiên Nghịch Châu trong hệ này giữ vai trò lõi tiến triển, còn kỹ năng chủ động của pháp bảo, nếu đã có, sử dụng vị trí pháp bảo của nhân vật.

#### Ba nhiệm vụ khai mở

| Nhiệm vụ | Điều kiện và cách hoàn thành | Kết quả |
| --- | --- | --- |
| Dấu Châu Trong Ngọc Giản | Đạt Nguyên Anh, có tư cách thành viên một tông môn NPC. Đối thoại với trưởng lão và tìm hiểu căn, châu, vũ khí. | Mở màn xem trước của hệ. |
| Ngũ Khí Quy Tụ | Hoàn thử luyện năm đợt minh họa năm hành, tối đa 120 giây, dùng bộ thử Nguyên Anh tại sân luyện. | Nhận một chứng hoàn thành được giữ lại. Thua được thử lại, tu vi và lượt bí cảnh được bảo toàn. |
| Dẫn Khí Bằng Truyền Thừa | Trang bị một vũ khí chính đúng truyền thừa của môn hiện tại. | Nhận quà mở hệ một lần theo bảng dưới. |

#### Quà khai mở

| Nội dung | Số lượng hoặc trạng thái |
| --- | --- |
| Kim, Mộc, Thủy, Hỏa, Thổ | Mỗi căn cấp 1 |
| Thiên Nghịch Châu | Bậc 0, Phôi Châu |
| Tinh Túy từng hành | 8 mỗi hành, tổng 40 |
| Thiên Nghịch Toái Tinh | 5 |
| Cảm Ngộ | 150 điểm |

Cấp 1 của năm căn được cấp miễn phí. Chi phí Cảm Ngộ của vòng đầu là 25 điểm để năm căn cùng đạt cấp 10, cộng 100 điểm để châu lên bậc 1, tổng 125 điểm. Quà 150 điểm đủ phần Cảm Ngộ của vòng này khi người chơi dành số điểm đó cho hệ Linh Căn.

Nghiên cứu gắn với bản thể Tiên Nghịch. Khi điều khiển phân thân ở Cầu Ma, tiến độ vẫn lưu tại bản thể. Chỉ thân đang hoạt động tham gia hành trình chính. Quay lại Tiên Nghịch có thể tiếp tục nghiên cứu đã đạt.

Nguồn: [SRC-12](#src-12-đặc-tả-ngũ-hành-linh-căn--thiên-nghịch-châu), [SRC-13](#src-13-hồ-sơ-hình-tượng-linh-căn-và-thiên-nghịch-châu), [CTX-11F](#ctx-11f-tinh-túy-và-phân-vùng-cảnh-giới).

[Về mục lục](#mục-lục)

### 12.2. Năm linh căn và công thức chỉ số

Trạng thái nguồn: Đặc tả thiết kế.

Theo đặc tả thiết kế ngày 23/11/2026, tình trạng triển khai cần được xác minh trong bản game. Mỗi căn có cấp từ 0 đến 100. Cấp 0 biểu thị chưa khai mở, cấp khởi đầu sau nhiệm vụ là 1. Cả năm căn cùng góp sức mạnh khi điều kiện vũ khí hợp lệ.

#### Chỉ số mỗi cấp trước khuếch đại

| Căn | Chỉ số mỗi cấp | Dấu hiệu hình ảnh |
| --- | --- | --- |
| Kim | +0,12% công và +0,02 điểm phần trăm chính xác | Tinh kim bạc, rãnh cắt và cạnh sắc |
| Mộc | +0,15% HP tối đa và +0,04% hiệu quả hồi phục nhận | Rễ ngọc xanh có mầm lá |
| Thủy | +0,12% tài nguyên thi triển tối đa và +0,04% tốc độ hồi tài nguyên thi triển | Thủy ngọc, giọt và vòng triều |
| Hỏa | +0,08% công và +0,05 điểm phần trăm hệ số sát thương bạo kích | San hô son, lõi lửa ngà |
| Thổ | +0,15% phòng ngự và +0,05% HP tối đa | Đá tầng, mạch vàng cổ |

Công dùng chỉ số tấn công phù hợp với loại sát thương của kỹ năng. Tài nguyên thi triển là linh lực hoặc mana thông thường của bản thể. Hồi phục nhận tăng hiệu quả của lượt hồi hợp lệ, còn hồi mana tăng tốc độ hồi gốc.

#### Ký hiệu và cơ sở tính

#### Ký hiệu

| Ký hiệu | Nghĩa |
| --- | --- |
| L_Kim, L_Mộc, L_Thủy, L_Hỏa, L_Thổ | Cấp của từng căn |
| C | Bậc châu từ 0 đến 10 |
| G | 1 khi đủ điều kiện kích hoạt toàn hệ, 0 khi bị phong bế |
| B_s | Nền tham chiếu của chỉ số s, gồm nền cảnh giới và chỉ số cộng thẳng của trang bị sau cường hóa |
| S_nền | Kết quả chỉ số nhân vật khi chưa cộng phần Linh Căn |
| bp | Đơn vị tỷ lệ. 100 bp bằng 1%, hoặc 1 điểm phần trăm đối với xác suất/hệ số |

Nền tham chiếu B_s lấy phần cộng thẳng. Các phần trăm từ skin, kinh mạch, bản nguyên, Cổ Thần, công pháp và hiệu ứng chiến đấu thuộc nguồn riêng trong công thức nhân vật.

Hệ số châu theo bp là M = 10.000 + 500 × C. Châu bậc 0, 5 và 10 lần lượt cho hệ số khuếch đại ×1,00, ×1,25 và ×1,50.

#### Hệ số từ căn

| Chỉ số | p tính theo bp |
| --- | --- |
| Công | 12 × L_Kim + 8 × L_Hỏa |
| HP tối đa | 15 × L_Mộc + 5 × L_Thổ |
| Phòng ngự | 15 × L_Thổ |
| Mana tối đa | 12 × L_Thủy |

Phần cộng vào từng chỉ số là Δ_s = floor(B_s × p_s × M / 100.000.000). Chỉ số sau cộng là S = S_nền + G × Δ_s. floor là lấy phần nguyên phía dưới. Phần lẻ chỉ được làm tròn ở đầu ra của công thức.

#### Các tỷ lệ phụ

| Chỉ số | Phần cộng theo bp |
| --- | --- |
| Chính xác | G × floor(2 × L_Kim × M / 10.000) |
| Hiệu quả hồi phục nhận | G × floor(4 × L_Mộc × M / 10.000) |
| Tốc độ hồi mana | G × floor(4 × L_Thủy × M / 10.000) |
| Hệ số sát thương bạo kích | G × floor(5 × L_Hỏa × M / 10.000) |

Ví dụ, hệ số sát thương bạo kích 150% khi nhận thêm 7,5 điểm phần trăm trở thành 157,5%. Tốc độ hồi mana +6% tác động vào tốc độ hồi gốc được phép. Phần cộng của đường cộng hưởng áp dụng theo bảng riêng.

#### Mức tối đa khi năm căn 100 và châu 10

| Chỉ số | Phần cộng trước đường cộng hưởng |
| --- | --- |
| Công | 30% B_công |
| HP tối đa | 30% B_HP |
| Phòng ngự | 22,5% B_phòng ngự |
| Mana tối đa | 18% B_mana |
| Chính xác | 3 điểm phần trăm |
| Hiệu quả hồi phục nhận | 6% |
| Tốc độ hồi mana | 6% |
| Hệ số sát thương bạo kích | 7,5 điểm phần trăm |

Ví dụ tính công với B_công = 1.000, công nền hiển thị = 1.200, năm căn cấp 50 và châu bậc 5. Hệ số công từ căn là 1.000 bp, tức 10%. Phần cộng sau khuếch đại là 125. Khi vũ khí hợp lệ, công đạt 1.325. Khi phong bế, công là 1.200. Các trần chỉ số chung của chiến đấu vẫn áp dụng.

Nguồn: [SRC-12](#src-12-đặc-tả-ngũ-hành-linh-căn--thiên-nghịch-châu), [SRC-13](#src-13-hồ-sơ-hình-tượng-linh-căn-và-thiên-nghịch-châu), [CTX-11F](#ctx-11f-tinh-túy-và-phân-vùng-cảnh-giới).

[Về mục lục](#mục-lục)

### 12.3. Bậc châu và chi phí thăng bậc

Trạng thái nguồn: Đặc tả thiết kế.

Theo đặc tả thiết kế ngày 23/11/2026, tình trạng triển khai cần được xác minh trong bản game. Thiên Nghịch Châu có Phôi Châu ở bậc 0 và mười bậc thăng tiến. Mỗi bậc yêu cầu cả năm căn đạt ngưỡng, nhân vật đủ cảnh giới và có đủ vật liệu.

Trần cấp của từng căn khi châu hiện tại ở bậc C là min(100, 10 × (C + 1)). Để thăng từ C lên C + 1, mỗi căn phải đạt ít nhất 10 × (C + 1). Thăng châu tăng đúng một bậc sau khi người chơi xác nhận, đồng thời giữ cấp của các căn.

Ví dụ, năm căn 30/30/30/30/29 còn thiếu một cấp để đạt ngưỡng châu bậc 3. Năm căn 30/30/30/30/30 đạt phần điều kiện cấp căn, sau đó còn kiểm tra cảnh giới và chi phí.

#### Toàn bộ bậc châu

| Bậc | Tên bậc | Mỗi căn tối thiểu | Cảnh giới yêu cầu | Trần căn sau thăng | Khuếch đại phần chỉ số căn |
| --- | --- | --- | --- | --- | --- |
| 0 | Phôi Châu | Khai mở | Nguyên Anh | 10 | ×1,00 |
| 1 | Thức Châu | 10 | Nguyên Anh | 20 | ×1,05 |
| 2 | Hành Luân | 20 | Hóa Thần | 30 | ×1,10 |
| 3 | Ngũ Khí | 30 | Anh Biến | 40 | ×1,15 |
| 4 | Linh Văn | 40 | Vấn Đỉnh | 50 | ×1,20 |
| 5 | Hợp Nguyên | 50 | Khuy Niết | 60 | ×1,25 |
| 6 | Đạo Ấn | 60 | Toái Niết | 70 | ×1,30 |
| 7 | Lưỡng Nghi | 70 | Không Niết | 80 | ×1,35 |
| 8 | Giao Thái | 80 | Không Linh | 90 | ×1,40 |
| 9 | Nghịch Mệnh | 90 | Không Huyền | 100 | ×1,45 |
| 10 | Thiên Nghịch | 100 | Không Kiếp | 100 | ×1,50 |

Bậc châu là tiến độ của hệ nghiên cứu. Trong hành trình cảnh giới, Huyền Kiếp nằm sau Không Huyền và trước Không Kiếp. Đại Thiên Tôn và Đạp Thiên có điều kiện tiến trình riêng.

Ở bậc đích C từ 1 đến 10, chi phí gồm 10 × C Thiên Nghịch Toái Tinh, 2 × C Ngũ Hành Tủy, 100 × C điểm Cảm Ngộ và 2 × C × U(C) linh thạch. Từ bậc 7 cần thêm 2 × (C − 6) Lưỡng Nghi Tủy.

#### Chi phí từng lần thăng châu

| Bậc đích | Thiên Nghịch Toái Tinh | Ngũ Hành Tủy | Lưỡng Nghi Tủy | Cảm Ngộ | Linh thạch |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | 2 | 0 | 100 | 2.000 |
| 2 | 20 | 4 | 0 | 200 | 12.000 |
| 3 | 30 | 6 | 0 | 300 | 48.000 |
| 4 | 40 | 8 | 0 | 400 | 160.000 |
| 5 | 50 | 10 | 0 | 500 | 500.000 |
| 6 | 60 | 12 | 0 | 600 | 1.440.000 |
| 7 | 70 | 14 | 2 | 700 | 4.200.000 |
| 8 | 80 | 16 | 4 | 800 | 12.800.000 |
| 9 | 90 | 18 | 6 | 900 | 36.000.000 |
| 10 | 100 | 20 | 8 | 1.000 | 100.000.000 |

#### Tổng từ Phôi Châu đến bậc 10

| Tài nguyên | Tổng trực tiếp |
| --- | --- |
| Thiên Nghịch Toái Tinh | 550 |
| Ngũ Hành Tủy | 110 |
| Lưỡng Nghi Tủy | 20 |
| Cảm Ngộ | 5.500 điểm |
| Linh thạch | 155.162.000 |

Tổng được tính bằng cộng chi phí mười lần thăng. Phí chế tạo tủy, ngọc và các vật liệu đầu vào được tính tại công thức tương ứng.

Nguồn: [SRC-12](#src-12-đặc-tả-ngũ-hành-linh-căn--thiên-nghịch-châu), [SRC-13](#src-13-hồ-sơ-hình-tượng-linh-căn-và-thiên-nghịch-châu), [CTX-11F](#ctx-11f-tinh-túy-và-phân-vùng-cảnh-giới).

[Về mục lục](#mục-lục)

### 12.4. Vũ khí truyền thừa kích hoạt linh căn

Trạng thái nguồn: Đặc tả thiết kế.

Theo đặc tả thiết kế ngày 23/11/2026, tình trạng triển khai cần được xác minh trong bản game. Sức mạnh chiến đấu của hệ Linh Căn gắn với tông môn NPC và một vũ khí chính thật đang trang bị. Vũ khí trong túi, hình ngoại trang và pháp bảo ở ô pháp bảo có vai trò riêng.

- Bản thể đang ở Tiên Nghịch và đã mở hệ Linh Căn.
- Nhân vật là thành viên hợp lệ của một tông môn NPC.
- Vũ khí nằm ở ô vũ khí chính, thuộc sở hữu nhân vật, đủ điều kiện sử dụng và sẵn sàng dùng trong chiến đấu.
- Họ vũ khí và truyền thừa của món đồ được xác nhận phù hợp với môn hiện tại.
- Tính tương thích của vật phẩm đã được cấu hình hợp lệ.

#### Năm môn và vũ khí tương ứng

| Tông môn NPC | Họ vũ khí truyền thừa | Vũ khí tham chiếu | Hành dẫn | Phái sinh được vận dụng |
| --- | --- | --- | --- | --- |
| Thanh Vân Kiếm Các | Kiếm hoặc phi kiếm ở ô vũ khí chính | Tàng Phong Kiếm | Kim | Lôi, Phong, Dương |
| Lôi Đình Cốc | Pháp trượng hoặc lôi trượng | Thừa Lôi Trượng | Hỏa | Lôi, Phong, Dương |
| Thiết Sơn Môn | Quyền sáo hoặc vũ khí quyền | Huyền Cốt Quyền Sáo | Thổ | Âm, Dương |
| Hồn Đăng Các | Hồn phiên hoặc pháp khí cầm tay của hồn tu | Tịch Hồn Phiên | Thủy | Băng, Âm |
| Cấm Văn Sơn Trang | Trận bàn hoặc pháp khí cấm trận ở ô vũ khí chính | Thiên Văn Trận Bàn | Mộc | Phong, Âm, Dương |

Hành dẫn là thuộc tính dùng để chọn liên kết ngũ hành. Kỹ năng Lôi của Lôi Đình Cốc tiếp tục dùng thuộc tính Lôi trong chiến đấu. Tên và hình dáng giống nhau chỉ hỗ trợ nhận diện, còn tính phù hợp cần truyền thừa và họ vũ khí của chính vật phẩm.

Cả năm môn phải có đường nhận vũ khí kích hoạt ngay từ Nguyên Anh. Nếu một môn thiếu vũ khí phù hợp ở mốc đó, nhiệm vụ có thể cấp miễn phí một lần Truyền Khí Nhập Môn sau Ngũ Khí Quy Tụ, trước Dẫn Khí Bằng Truyền Thừa. Món này khóa giao dịch, yêu cầu Nguyên Anh, dùng chỉ số vũ khí phẩm Huyền cùng bậc và họ vũ khí của môn. Nhân vật đã có món phù hợp hoàn thành bằng vũ khí đang sở hữu.

Đổi môn giữ toàn bộ cấp căn, bậc châu, vật liệu và nghiên cứu. Hiệu lực chiến đấu được xét lại theo vũ khí của môn mới. Nhiệm vụ nhập môn của môn mới có đường nhận một lần nếu người chơi còn thiếu vũ khí kích hoạt.

Khi rời môn hoặc trang bị sai vũ khí, hệ bị phong bế về hiệu lực chiến đấu. Nếu vẫn đang điều khiển bản thể Tiên Nghịch, người chơi có thể xem và nâng nghiên cứu với phần xem trước chỉ số tiềm năng. Khi điều khiển phân thân Cầu Ma, chỉ xem tiến độ Linh Căn của bản thể; lệnh nâng cấp yêu cầu trở về điều khiển bản thể Tiên Nghịch. Một đường phái sinh không hợp môn chỉ phong bế đường đó khi điều kiện toàn hệ vẫn hợp lệ.

Nguồn: [SRC-12](#src-12-đặc-tả-ngũ-hành-linh-căn--thiên-nghịch-châu), [SRC-13](#src-13-hồ-sơ-hình-tượng-linh-căn-và-thiên-nghịch-châu), [CTX-11F](#ctx-11f-tinh-túy-và-phân-vùng-cảnh-giới).

[Về mục lục](#mục-lục)

### 12.5. Tương sinh và một đường cộng hưởng

Trạng thái nguồn: Đặc tả thiết kế.

Theo đặc tả thiết kế ngày 23/11/2026, tình trạng triển khai cần được xác minh trong bản game. Châu bậc 1 mở một ô Đường cộng hưởng. Người chơi chọn một liên kết tương sinh hoặc một căn phái sinh đã thức tỉnh, có thể đổi miễn phí ngoài trận và có thể để trống.

#### Hai chu trình ngũ hành

| Quan hệ | Thứ tự |
| --- | --- |
| Tương sinh | Kim → Thủy → Mộc → Hỏa → Thổ → Kim |
| Tương khắc | Kim → Mộc → Thổ → Thủy → Hỏa → Kim |

Các quan hệ dùng cùng thuộc tính và hệ khắc chế của chiến đấu nếu đã được triển khai. Liên hệ tương khắc được hiển thị để tra cứu, còn hệ số sát thương áp dụng theo bảng chiến đấu đã có.

Cấp vận dụng R = min(C, floor(min(L_a, L_b) / 10)), tối đa 10. C là bậc châu, L_a và L_b là cấp hai căn liên quan. Với liên kết tương sinh, cả hai căn cần cấp 10 trở lên và hành đích trùng hành dẫn của môn hiện tại.

#### Năm liên kết

| Liên kết | Tông môn sử dụng | Hiệu quả ở cấp R | Tối đa |
| --- | --- | --- | --- |
| Thổ sinh Kim | Thanh Vân Kiếm Các | +0,1 × R điểm phần trăm chính xác | +1 điểm phần trăm |
| Mộc sinh Hỏa | Lôi Đình Cốc | +0,2 × R% hệ số gốc phần sát thương trực tiếp của kỹ năng chủ | +2% |
| Hỏa sinh Thổ | Thiết Sơn Môn | +0,3 × R% giá trị khiên do kỹ năng chủ tạo | +3% |
| Kim sinh Thủy | Hồn Đăng Các | +0,3 × R% tốc độ hồi mana gốc | +3% |
| Thủy sinh Mộc | Cấm Văn Sơn Trang | +0,3 × R% hiệu quả hồi phục nhận | +3% |

Hiệu quả đường cộng hưởng được cộng một lần theo cấp R. Hệ số châu đã dùng để khuếch đại chỉ số căn, còn bảng đường cộng hưởng cho mức hiệu quả cuối của đường đang chọn.

Phần tăng kỹ năng trực tiếp tác động vào hệ số của lượt sát thương hợp lệ do chủ nhân thực hiện. Tự tiêu HP, phản đòn, hiệu ứng phát sinh phụ và sát thương độc lập của linh thú hay đạo hữu có quy tắc riêng. Các hiệu quả hồi phục và khiên tác động vào lần hồi hoặc lần tạo khiên đã có, với trần và thời gian hồi tương ứng.

Nguồn: [SRC-12](#src-12-đặc-tả-ngũ-hành-linh-căn--thiên-nghịch-châu), [SRC-13](#src-13-hồ-sơ-hình-tượng-linh-căn-và-thiên-nghịch-châu), [CTX-11F](#ctx-11f-tinh-túy-và-phân-vùng-cảnh-giới).

[Về mục lục](#mục-lục)

### 12.6. Lôi, Băng, Phong, Âm và Dương

Trạng thái nguồn: Đặc tả thiết kế.

Theo đặc tả thiết kế ngày 23/11/2026, tình trạng triển khai cần được xác minh trong bản game. Năm căn phái sinh là các lựa chọn cộng hưởng hình thành từ hai căn nền. Mỗi nhánh thức tỉnh một lần và dùng cấp vận dụng R tính từ căn cha cùng bậc châu.

#### Điều kiện và hiệu quả năm phái sinh

| Nhánh | Căn cha | Mốc châu và căn | Cảnh giới | Hiệu quả khi chọn |
| --- | --- | --- | --- | --- |
| Lôi | Kim + Mộc | Châu ≥2, cả hai căn ≥20 | Hóa Thần | +0,4 × R% hệ số phần sát thương trực tiếp của kỹ năng chủ có thuộc tính Lôi, tối đa +4%. |
| Băng | Thủy + Kim | Châu ≥3, cả hai căn ≥30 | Anh Biến | +0,5 × R% giá trị khiên từ kỹ năng chủ, tối đa +5%. |
| Phong | Mộc + Thủy | Châu ≥4, cả hai căn ≥40 | Vấn Đỉnh | +0,2 × R điểm phần trăm tốc độ đánh thường, tối đa +2 điểm. |
| Âm | Thủy + Thổ | Châu ≥7, cả hai căn ≥70 | Không Niết | Giảm 0,5 × R% sát thương theo thời gian nhận vào, tối đa 5%. |
| Dương | Hỏa + Kim | Châu ≥8, cả hai căn ≥80 | Không Linh | +0,5 × R% hồi phục trực tiếp từ kỹ năng chủ, tối đa +5%. |

#### Chi phí thức tỉnh một lần

| Nhánh | Diễn Căn Ngọc | Lưỡng Nghi Tủy | Cảm Ngộ | Linh thạch |
| --- | --- | --- | --- | --- |
| Lôi | 2 | 0 | 50 | 3.000 |
| Băng | 3 | 0 | 75 | 8.000 |
| Phong | 4 | 0 | 100 | 20.000 |
| Âm | 6 | 1 | 250 | 300.000 |
| Dương | 8 | 1 | 300 | 800.000 |

Tổng để thức tỉnh cả năm nhánh là 23 Diễn Căn Ngọc, 2 Lưỡng Nghi Tủy, 775 Cảm Ngộ và 1.131.000 linh thạch, tính riêng phí thức tỉnh. Căn cha được giữ nguyên sau thức tỉnh. Việc chọn nhánh sử dụng giới hạn một ô cộng hưởng của toàn hệ.

#### Phạm vi vận dụng

| Nhánh | Giới hạn cần đọc cùng hiệu quả |
| --- | --- |
| Lôi | Tăng phần sát thương trực tiếp của kỹ năng có tag Lôi. Các tia sét và đòn nảy do hiệu ứng khác kích hoạt theo luật nguồn tương ứng. |
| Băng | Hiệu quả thủ hộ bằng khiên. Đóng băng địch và kháng Băng thuộc cơ chế kỹ năng khác. |
| Phong | Dùng chỉ số và trần tốc độ đánh thường. Thời gian hoạt động và hồi chiêu kỹ năng theo luật riêng. |
| Âm | Áp dụng vào sát thương theo thời gian nhận từ chiến đấu, trong trần giảm sát thương chung. |
| Dương | Tăng hồi phục trực tiếp của kỹ năng chủ. Hút máu, hồi từ phản đòn, thay trang bị và hoàn nhiên liệu có phạm vi riêng. |

Đường đang chọn cần phù hợp với tông môn trong bảng vũ khí truyền thừa. Khi đổi sang môn chưa tương thích, nhánh đã thức tỉnh vẫn được lưu để xem. Các căn nền và châu tiếp tục có hiệu lực khi điều kiện vũ khí chung hợp lệ.

Nguồn: [SRC-12](#src-12-đặc-tả-ngũ-hành-linh-căn--thiên-nghịch-châu), [SRC-13](#src-13-hồ-sơ-hình-tượng-linh-căn-và-thiên-nghịch-châu), [CTX-11F](#ctx-11f-tinh-túy-và-phân-vùng-cảnh-giới).

[Về mục lục](#mục-lục)

### 12.7. Chi phí từng cấp linh căn và tổng đầu tư

Trạng thái nguồn: Đặc tả thiết kế.

Theo đặc tả thiết kế ngày 23/11/2026, tình trạng triển khai cần được xác minh trong bản game. Bảng cấp dùng chung cho năm căn. Mỗi căn tiêu Tinh Túy đúng hành của mình. Giá trị dưới đây là thông số của đặc tả để tra cứu và cân bằng.

Đối với cấp đích L từ 2 đến 100, đặt t = ceil(L / 10) và r = ((L − 1) mod 10) + 1. ceil là làm tròn lên. t là đoạn cấp đích, r là vị trí của cấp trong đoạn mười cấp.

#### Công thức nâng một căn

| Tài nguyên | Chi phí lên cấp đích L |
| --- | --- |
| Tinh Túy đúng hành | 2 × t + ceil(r / 2) |
| Linh thạch | ceil(U(t) × r / 10) |
| Cảm Ngộ | 5 × t khi L chia hết cho 10, các cấp khác bằng 0 |

#### Đơn vị U(t)

| Đoạn cấp | t | U(t) bằng linh thạch |
| --- | --- | --- |
| 1–10 | 1 | 1.000 |
| 11–20 | 2 | 3.000 |
| 21–30 | 3 | 8.000 |
| 31–40 | 4 | 20.000 |
| 41–50 | 5 | 50.000 |
| 51–60 | 6 | 120.000 |
| 61–70 | 7 | 300.000 |
| 71–80 | 8 | 800.000 |
| 81–90 | 9 | 2.000.000 |
| 91–100 | 10 | 5.000.000 |

Cấp 1 nhận từ nhiệm vụ khai mở. Các lần nâng đã trả đủ tài nguyên thành công chắc chắn. Nâng nhiều cấp cần đủ tổng phí cho cả khoảng đã chọn và dừng tại trần căn của bậc châu hiện tại. Người chơi thăng châu bằng thao tác riêng. Nâng căn chỉ tăng tiến độ linh căn.

#### Chi phí lên cấp 1–10 của một căn

| Cấp đích | Tinh Túy đúng hành | Linh thạch | Cảm Ngộ |
| --- | --- | --- | --- |
| 1 | 0 | 0 | 0 |
| 2 | 3 | 200 | 0 |
| 3 | 4 | 300 | 0 |
| 4 | 4 | 400 | 0 |
| 5 | 5 | 500 | 0 |
| 6 | 5 | 600 | 0 |
| 7 | 6 | 700 | 0 |
| 8 | 6 | 800 | 0 |
| 9 | 7 | 900 | 0 |
| 10 | 7 | 1.000 | 5 |

#### Chi phí lên cấp 11–20 của một căn

| Cấp đích | Tinh Túy đúng hành | Linh thạch | Cảm Ngộ |
| --- | --- | --- | --- |
| 11 | 5 | 300 | 0 |
| 12 | 5 | 600 | 0 |
| 13 | 6 | 900 | 0 |
| 14 | 6 | 1.200 | 0 |
| 15 | 7 | 1.500 | 0 |
| 16 | 7 | 1.800 | 0 |
| 17 | 8 | 2.100 | 0 |
| 18 | 8 | 2.400 | 0 |
| 19 | 9 | 2.700 | 0 |
| 20 | 9 | 3.000 | 10 |

#### Chi phí lên cấp 21–30 của một căn

| Cấp đích | Tinh Túy đúng hành | Linh thạch | Cảm Ngộ |
| --- | --- | --- | --- |
| 21 | 7 | 800 | 0 |
| 22 | 7 | 1.600 | 0 |
| 23 | 8 | 2.400 | 0 |
| 24 | 8 | 3.200 | 0 |
| 25 | 9 | 4.000 | 0 |
| 26 | 9 | 4.800 | 0 |
| 27 | 10 | 5.600 | 0 |
| 28 | 10 | 6.400 | 0 |
| 29 | 11 | 7.200 | 0 |
| 30 | 11 | 8.000 | 15 |

#### Chi phí lên cấp 31–40 của một căn

| Cấp đích | Tinh Túy đúng hành | Linh thạch | Cảm Ngộ |
| --- | --- | --- | --- |
| 31 | 9 | 2.000 | 0 |
| 32 | 9 | 4.000 | 0 |
| 33 | 10 | 6.000 | 0 |
| 34 | 10 | 8.000 | 0 |
| 35 | 11 | 10.000 | 0 |
| 36 | 11 | 12.000 | 0 |
| 37 | 12 | 14.000 | 0 |
| 38 | 12 | 16.000 | 0 |
| 39 | 13 | 18.000 | 0 |
| 40 | 13 | 20.000 | 20 |

#### Chi phí lên cấp 41–50 của một căn

| Cấp đích | Tinh Túy đúng hành | Linh thạch | Cảm Ngộ |
| --- | --- | --- | --- |
| 41 | 11 | 5.000 | 0 |
| 42 | 11 | 10.000 | 0 |
| 43 | 12 | 15.000 | 0 |
| 44 | 12 | 20.000 | 0 |
| 45 | 13 | 25.000 | 0 |
| 46 | 13 | 30.000 | 0 |
| 47 | 14 | 35.000 | 0 |
| 48 | 14 | 40.000 | 0 |
| 49 | 15 | 45.000 | 0 |
| 50 | 15 | 50.000 | 25 |

#### Chi phí lên cấp 51–60 của một căn

| Cấp đích | Tinh Túy đúng hành | Linh thạch | Cảm Ngộ |
| --- | --- | --- | --- |
| 51 | 13 | 12.000 | 0 |
| 52 | 13 | 24.000 | 0 |
| 53 | 14 | 36.000 | 0 |
| 54 | 14 | 48.000 | 0 |
| 55 | 15 | 60.000 | 0 |
| 56 | 15 | 72.000 | 0 |
| 57 | 16 | 84.000 | 0 |
| 58 | 16 | 96.000 | 0 |
| 59 | 17 | 108.000 | 0 |
| 60 | 17 | 120.000 | 30 |

#### Chi phí lên cấp 61–70 của một căn

| Cấp đích | Tinh Túy đúng hành | Linh thạch | Cảm Ngộ |
| --- | --- | --- | --- |
| 61 | 15 | 30.000 | 0 |
| 62 | 15 | 60.000 | 0 |
| 63 | 16 | 90.000 | 0 |
| 64 | 16 | 120.000 | 0 |
| 65 | 17 | 150.000 | 0 |
| 66 | 17 | 180.000 | 0 |
| 67 | 18 | 210.000 | 0 |
| 68 | 18 | 240.000 | 0 |
| 69 | 19 | 270.000 | 0 |
| 70 | 19 | 300.000 | 35 |

#### Chi phí lên cấp 71–80 của một căn

| Cấp đích | Tinh Túy đúng hành | Linh thạch | Cảm Ngộ |
| --- | --- | --- | --- |
| 71 | 17 | 80.000 | 0 |
| 72 | 17 | 160.000 | 0 |
| 73 | 18 | 240.000 | 0 |
| 74 | 18 | 320.000 | 0 |
| 75 | 19 | 400.000 | 0 |
| 76 | 19 | 480.000 | 0 |
| 77 | 20 | 560.000 | 0 |
| 78 | 20 | 640.000 | 0 |
| 79 | 21 | 720.000 | 0 |
| 80 | 21 | 800.000 | 40 |

#### Chi phí lên cấp 81–90 của một căn

| Cấp đích | Tinh Túy đúng hành | Linh thạch | Cảm Ngộ |
| --- | --- | --- | --- |
| 81 | 19 | 200.000 | 0 |
| 82 | 19 | 400.000 | 0 |
| 83 | 20 | 600.000 | 0 |
| 84 | 20 | 800.000 | 0 |
| 85 | 21 | 1.000.000 | 0 |
| 86 | 21 | 1.200.000 | 0 |
| 87 | 22 | 1.400.000 | 0 |
| 88 | 22 | 1.600.000 | 0 |
| 89 | 23 | 1.800.000 | 0 |
| 90 | 23 | 2.000.000 | 45 |

#### Chi phí lên cấp 91–100 của một căn

| Cấp đích | Tinh Túy đúng hành | Linh thạch | Cảm Ngộ |
| --- | --- | --- | --- |
| 91 | 21 | 500.000 | 0 |
| 92 | 21 | 1.000.000 | 0 |
| 93 | 22 | 1.500.000 | 0 |
| 94 | 22 | 2.000.000 | 0 |
| 95 | 23 | 2.500.000 | 0 |
| 96 | 23 | 3.000.000 | 0 |
| 97 | 24 | 3.500.000 | 0 |
| 98 | 24 | 4.000.000 | 0 |
| 99 | 25 | 4.500.000 | 0 |
| 100 | 25 | 5.000.000 | 50 |

#### Tổng trực tiếp của lộ trình

| Nội dung | Tinh Túy | Linh thạch | Cảm Ngộ |
| --- | --- | --- | --- |
| Một căn từ cấp 1 đến 100 | 1.397 đúng hành | 45.660.900 | 275 |
| Cả năm căn từ cấp 1 đến 100 | 1.397 mỗi hành, tổng 6.985 | 228.304.500 | 1.375 |
| Năm căn cấp 100 và châu bậc 10 | Phần căn như trên, thêm vật liệu thăng châu | 383.466.500 | 6.875 |
| Năm căn 100, châu 10, thức tỉnh đủ năm phái sinh | Thêm vật liệu thức tỉnh theo bảng | 384.597.500 | 7.650 |

Các tổng được tính từ công thức đặc tả và bao gồm phí nâng căn, thăng châu, thức tỉnh trong phạm vi từng hàng. Phí chế tạo và nguyên liệu đầu vào để tạo tủy, ngọc được tính thêm theo recipe. Thời gian đạt mục tiêu còn phụ thuộc bảng rơi và nhịp hoạt động được chốt.

Nguồn: [SRC-12](#src-12-đặc-tả-ngũ-hành-linh-căn--thiên-nghịch-châu), [SRC-13](#src-13-hồ-sơ-hình-tượng-linh-căn-và-thiên-nghịch-châu), [CTX-11F](#ctx-11f-tinh-túy-và-phân-vùng-cảnh-giới).

[Về mục lục](#mục-lục)

### 12.8. Chín vật liệu và bốn công thức

Trạng thái nguồn: Đặc tả thiết kế.

Theo đặc tả thiết kế ngày 23/11/2026, tình trạng triển khai cần được xác minh trong bản game. Vật liệu Linh Căn nằm trong túi đồ. Vật phẩm được cấp từ gói này mặc định khóa giao dịch. Cảm Ngộ và linh thạch tiếp tục là tài nguyên nhân vật dùng cho nhiều hệ nghiên cứu.

#### Chín vật liệu

| Tên | Công dụng | Nhận diện |
| --- | --- | --- |
| Kim Hành Tinh Túy | Nâng Kim và phối tủy | Ba tinh thể bạc vàng có cạnh sắc |
| Mộc Hành Tinh Túy | Nâng Mộc và phối tủy | Hạt ngọc xanh bọc hai mầm lá |
| Thủy Hành Tinh Túy | Nâng Thủy và phối tủy | Giọt thủy ngọc chứa vòng xoáy |
| Hỏa Hành Tinh Túy | Nâng Hỏa và phối tủy | Hổ phách son chứa lửa ngà |
| Thổ Hành Tinh Túy | Nâng Thổ và phối tủy | Đá ngọc vàng nâu xếp tầng |
| Ngũ Hành Tủy | Thăng châu, chế Diễn Căn Ngọc và Lưỡng Nghi Tủy | Một lõi tủy ngọc có năm dải màu |
| Thiên Nghịch Toái Tinh | Thăng lõi châu, luyện Lưỡng Nghi Tủy | Mảnh cầu ngọc xám có cạnh sáng ngà |
| Diễn Căn Ngọc | Thức tỉnh phái sinh, luyện Lưỡng Nghi Tủy | Ngọc hình hạt dài có vân rẽ nhánh |
| Lưỡng Nghi Tủy | Thăng châu bậc 7–10, thức tỉnh Âm và Dương | Hai giọt tủy đen trắng ôm thành khối |

Cảm Ngộ trong toàn bộ bảng giá được tính bằng điểm. Nếu người chơi có vật phẩm Cảm ngộ kết tinh, việc quy đổi theo tỷ lệ thực tế của game. Số điểm đã đổi và vật phẩm đã tiêu được xử lý thành một lượng tài nguyên khả dụng thống nhất.

#### Bốn công thức chế tạo

| Công thức | Nguyên liệu | Thành phẩm | Phí linh thạch | Thời gian | Mốc mở |
| --- | --- | --- | --- | --- | --- |
| Điều Hòa Ngũ Hành | 3 Tinh Túy hành A | 1 Tinh Túy hành B khác A, người chơi chọn | 100 | 1 phút | Hoàn mở hệ |
| Ngưng Ngũ Hành Tủy | 5 Tinh Túy mỗi hành, tổng 25 | 1 Ngũ Hành Tủy | 1.000 | 10 phút | Hoàn mở hệ |
| Kết Diễn Căn Ngọc | 2 Ngũ Hành Tủy và 10 tinh chất vùng bậc 3 | 1 Diễn Căn Ngọc | 8.000 | 20 phút | Châu bậc 1, Nguyên Anh |
| Luyện Lưỡng Nghi Tủy | 2 Ngũ Hành Tủy, 4 Thiên Nghịch Toái Tinh và 2 Diễn Căn Ngọc | 1 Lưỡng Nghi Tủy | 300.000 | 60 phút | Châu bậc 6, Toái Niết |

Recipe dùng nghề phù/trận hoặc luyện khí đang có và cùng hàng đợi chế tạo của game. Thời gian trong bảng áp dụng cho một mẻ. Một mẻ đủ nguyên liệu tạo đúng thành phẩm, theo giới hạn hàng đợi hiện hành. Bậc châu tăng sức mạnh căn và mở tiến trình, còn thời gian chế tạo theo bảng recipe.

Công thức Ngưng Ngũ Hành Tủy học được ngay khi mở hệ để chuẩn bị thăng châu bậc 1. Kết Diễn Căn Ngọc mở trước thời điểm thức tỉnh Lôi. Luyện Lưỡng Nghi Tủy mở ở châu 6 để chuẩn bị lên châu 7.

Khi chuyển sang phân thân khác, một mẻ hữu hạn đã khởi động có thể hoàn tất một lần theo quy tắc đa thế giới đang áp dụng. Một thân đang hoạt động quyết định luồng hoạt động chính.

Nguồn: [SRC-12](#src-12-đặc-tả-ngũ-hành-linh-căn--thiên-nghịch-châu), [SRC-13](#src-13-hồ-sơ-hình-tượng-linh-căn-và-thiên-nghịch-châu), [CTX-11F](#ctx-11f-tinh-túy-và-phân-vùng-cảnh-giới).

[Về mục lục](#mục-lục)

### 12.9. Nguồn vật liệu, tỷ lệ rơi và nhiệm vụ tuần

Trạng thái nguồn: Đặc tả thiết kế.

Theo đặc tả thiết kế ngày 23/11/2026, tình trạng triển khai cần được xác minh trong bản game. Quyết định ngày 23/11/2026 lúc 23:01 giờ Việt Nam yêu cầu tính năng bắt đầu từ Nguyên Anh, lấy vật liệu ở vùng Nguyên Anh trở lên và tỷ lệ rơi khó, dưới 30%. Bảng ánh xạ vùng, đơn vị tính xác suất và phần trăm cụ thể vẫn cần chốt.

Mỗi nguồn farm vật liệu Linh Căn phải là vùng hợp lệ của tiến trình Nguyên Anh trở lên, được gán hành nhận thưởng rõ ràng. Người chơi chọn một hoạt động chính tại một thời điểm. Cấp châu và năm căn thể hiện tiến độ nghiên cứu, còn lượng nhận phụ thuộc cấu hình rơi của hoạt động.

#### Phần cần hoàn thiện của bảng rơi

| Nhóm nguồn | Điều kiện cần gắn trong bảng thưởng |
| --- | --- |
| Tinh Túy năm hành | Vùng từ Nguyên Anh trở lên, hành của vùng, tỷ lệ dưới 30%, đơn vị xét rơi và số lượng mỗi lần nhận |
| Boss khu vực | Boss phù hợp tiến trình đã mở, xác suất rơi dưới 30% và trần nhận theo ngày |
| Boss chung | Mốc đóng góp cá nhân, tỷ lệ rơi dưới 30%, lượng vật liệu và trần nhận theo ngày |
| Bí cảnh | Lượt hoàn tất có thưởng ở tiến trình hợp lệ, xác suất rơi dưới 30% và trần ngày |
| Vùng cao hơn | Hành tương ứng và điều kiện tiếp nối nguồn vật liệu ở cảnh giới cao |

Chưa có đủ dữ liệu để công bố tỷ lệ chính xác, số vật liệu kỳ vọng mỗi giờ hoặc thời gian chắc chắn đạt một bậc châu. Yêu cầu dưới 30% được giữ như điều kiện cân bằng cần áp dụng cho bảng rơi được duyệt.

#### Định lượng và hạn mức Thiên Nghịch Toái Tinh trong đặc tả

| Nguồn | Định lượng thiết kế | Trần nhận | Điều kiện |
| --- | --- | --- | --- |
| Boss khu vực | 1 Toái Tinh cho một phần thưởng hợp lệ | 2 Toái Tinh mỗi ngày trên toàn hệ từ nhóm boss khu vực | Boss thuộc tiến trình đã mở, lần hạ hợp lệ theo ngày |
| Boss chung | 2 Toái Tinh tại một mốc đóng góp cá nhân | 1 quyền nhận mỗi ngày | Đạt mốc đóng góp của hoạt động |
| Bí cảnh | 1 Toái Tinh tại phần thưởng hoàn tất | 2 Toái Tinh mỗi ngày trên toàn hệ từ bí cảnh | Hoàn một lượt có thưởng, dùng hạn mức bí cảnh hiện hành |

Bảng trên giữ định lượng và trần của đặc tả để phục vụ điều chỉnh nguồn rơi. Số nhận thực tế từ hoạt động phụ thuộc bảng xác suất dưới 30% và điều kiện nguồn sau khi được chốt.

#### Nhiệm vụ tuần cân bằng ngũ hành

#### Điều kiện và quà tuần

| Hạng mục | Yêu cầu hoặc phần thưởng |
| --- | --- |
| Farm hợp lệ | Tổng 150 phút farm có thưởng trong các vùng Linh Căn hợp lệ |
| Bí cảnh | Hoàn 1 bí cảnh có thưởng trong tuần |
| Vật liệu nộp | 1 Tinh Túy mỗi hành, tổng 5 |
| Quà Thiên Nghịch Toái Tinh | 10 |
| Quà Tinh Túy | 2 mỗi hành, tổng 10 |
| Quà Cảm Ngộ | 30 điểm |
| Số lần nhận | 1 lần mỗi chu kỳ tuần |

Điều Hòa Ngũ Hành cho phép đổi 3 Tinh Túy một hành thành 1 Tinh Túy hành khác để đủ vật liệu nộp. Tiến độ 150 phút có thể đến từ một hoặc nhiều vùng hợp lệ. Cảm Ngộ còn có nguồn hóa phàm, thử đạo, nhiệm vụ và nghề nghiệp đang được áp dụng.

Mốc làm mới trong đặc tả là 05:00 giờ Việt Nam khi chưa có cấu hình khác đã chốt. Tiến độ thuộc ngày hoặc tuần phát sinh hoạt động. Quyền tuần đã đủ điều kiện được giữ thêm 7 ngày để nộp vật liệu và nhận theo quy tắc mặc định. Hạn mức gắn bản thể Tiên Nghịch trong cùng hành trình, gồm cả hoạt động online và offline.

Ngũ Hành Tủy, Diễn Căn Ngọc và Lưỡng Nghi Tủy có đường chế tạo theo bốn recipe. Quà mở hệ và quà nhiệm vụ tuần có định lượng ở bảng nhiệm vụ. Các phần thưởng nhiệm vụ được nhận đúng một lần theo quyền tương ứng.

Nguồn: [SRC-12](#src-12-đặc-tả-ngũ-hành-linh-căn--thiên-nghịch-châu), [SRC-13](#src-13-hồ-sơ-hình-tượng-linh-căn-và-thiên-nghịch-châu), [CTX-11F](#ctx-11f-tinh-túy-và-phân-vùng-cảnh-giới).

[Về mục lục](#mục-lục)

### 12.10. Hiệu lực trong chiến đấu và khi treo máy

Trạng thái nguồn: Đặc tả thiết kế.

Theo đặc tả thiết kế ngày 23/11/2026, tình trạng triển khai cần được xác minh trong bản game. PvE, boss và PvP dùng chỉ số thật được tính từ cùng quy tắc Linh Căn. Trận bắt đầu với cấp căn, bậc châu, vũ khí, môn phái và đường cộng hưởng đã được chốt cho trận đó.

Đổi vũ khí, đổi môn, nâng căn hoặc chọn đường khác có hiệu lực với hoạt động tiếp theo. Một trận đã bắt đầu tiếp tục dùng cấu hình của trận. Phòng thủ bất đồng bộ xét lại cấu hình cho trận mới sau khi thay đổi trang bị hoặc thân đang sử dụng.

Giải đấu có chế độ chuẩn hóa chỉ số áp dụng quy tắc chuẩn hóa của giải, kèm thông tin rõ về phần sức mạnh được dùng. PvP chỉ số thật dùng cùng công thức căn và châu như PvE.

#### Quan hệ với các hệ nhân vật

| Hệ | Cách phối hợp |
| --- | --- |
| Kinh mạch | Linh Căn có tab riêng. Các lựa chọn 4 chính mạch và 2 kỳ mạch vẫn vận hành theo điều kiện của kinh mạch. |
| Ý cảnh | Dùng cùng tài nguyên Cảm Ngộ. Chọn đầu tư vào căn, châu, ý cảnh hoặc bản nguyên tùy mục tiêu. |
| Bản nguyên | Phái sinh Lôi tác động lên phần kỹ năng Lôi đủ điều kiện. Quyền sở hữu, tiến độ nghiên cứu và 24 tổ hợp bản nguyên được xác định tại hệ bản nguyên. |
| Công pháp và kỹ năng | Dùng công pháp chính/phụ và bộ 4 kỹ năng chủ động, 3 nội tại của nhân vật. Hiệu quả đường cộng hưởng áp lên kỹ năng chủ có điều kiện phù hợp. Giao diện báo khi chưa có kỹ năng tương thích. |
| Pháp bảo | Kỹ năng lấy sức công chủ hưởng phần công của căn qua công thức sát thương. |
| Linh thú và đạo hữu | Thừa hưởng chỉ số chủ theo đúng cơ chế kế thừa của từng hệ, nếu có. |
| Skin | Chỉ số skin và phần trăm căn có nguồn tính riêng. |
| Ma tu | Phần tăng công hợp lệ tham gia trước bước ma hóa. Ma chướng và phí nhiên liệu vận hành theo quy tắc ma tu. |
| Cổ Thần | Số sao, luyện thể và bài thử có tiến trình riêng. Quyền sáo vẫn được xét như vũ khí truyền thừa. |

Thay đổi HP tối đa hoặc mana tối đa giữ lượng hiện có trong trần mới. Công thức là lượng hiện tại sau đổi bằng min(lượng hiện tại trước đổi, trần mới). Nhân vật đang tử vong vẫn giữ HP bằng 0. Hồi đầy lúc bắt đầu trận, nếu chế độ có quy tắc đó, là một bước của chính chế độ.

Thủy, Dương và Âm tác động vào tài nguyên thi triển, hồi phục hoặc sát thương đúng phạm vi mô tả. Ma chướng, ấn, điểm combo, tu vi, Cảm Ngộ và lượt hoạt động dùng nguồn cấp riêng. Một kỹ năng ma tu tiếp tục cần nhiên liệu của kỹ năng đó.

Thời gian farm hợp lệ được chia theo cấu hình nhân vật đang dùng ở từng đoạn. Giới hạn offline trong đặc tả là 12 giờ, tăng tối đa 24 giờ theo động phủ. Đổi trang bị, thăng châu hay chuyển thân xét hiệu lực cho đoạn tiếp theo. Tốc độ xem x1, x2 hoặc x4 điều khiển phần trình bày.

Một hoạt động có thưởng chỉ ghi nhận một lần. Chế độ luyện tập, thời gian đứng menu, đoạn nhân vật chết và thời gian vượt trần offline có quy tắc riêng. Bảng vật liệu rơi cần áp dụng điều kiện tiến trình Nguyên Anh trở lên cùng xác suất đã được chốt.

Nguồn: [SRC-12](#src-12-đặc-tả-ngũ-hành-linh-căn--thiên-nghịch-châu), [SRC-13](#src-13-hồ-sơ-hình-tượng-linh-căn-và-thiên-nghịch-châu), [CTX-11F](#ctx-11f-tinh-túy-và-phân-vùng-cảnh-giới).

[Về mục lục](#mục-lục)

### 12.11. Hình thái châu, linh căn và vật liệu

Trạng thái nguồn: Đặc tả thiết kế.

Theo đặc tả thiết kế ngày 23/11/2026, tình trạng triển khai cần được xác minh trong bản game. Bộ hình của hệ được lập thành 47 yêu cầu sản xuất, gồm 45 hình dùng trong game và 2 bản duyệt bố cục. Trạng thái của bộ này trong tài liệu là đã có mô tả để vẽ.

#### Năm hình thái Thiên Nghịch Châu

| Bậc | Tên bậc tương ứng | Nhận diện |
| --- | --- | --- |
| 0–1 | Phôi Châu, Thức Châu | Châu ngọc xám cổ, khối cầu rõ, một vân trắng mờ trong thân. |
| 2–4 | Hành Luân, Ngũ Khí, Linh Văn | Năm dải khoáng mảnh hòa trong ngọc, khe sáng ngũ hành tiết chế. |
| 5–6 | Hợp Nguyên, Đạo Ấn | Thân trong sâu, năm dải hội tụ vào lõi ngà, hai lớp độ sâu. |
| 7–9 | Lưỡng Nghi, Giao Thái, Nghịch Mệnh | Lõi đen trắng quấn bên trong, vân ngũ hành ở lớp ngoài. |
| 10 | Thiên Nghịch | Ngọc tối trong, hai luồng Âm Dương cân bằng, khe ngà mảnh xuyên chiều sâu. |

#### Ba hình thái của mỗi căn

| Căn | Cấp 1–29 | Cấp 30–69 | Cấp 70–100 |
| --- | --- | --- | --- |
| Kim | Rễ kim loại bạc cong, ba mũi tinh thể và lõi ngà. | Hai nhánh lớn, giáp kim ở gốc và cụm kiếm tinh nhỏ ở ngọn. | Vòm bán nguyệt lệch có ba tầng tinh thể và hạt ngọc ngà ở lõi. |
| Mộc | Rễ ngọc xanh với mầm hai lá, gốc như hạt sống. | Hai rễ ôm lõi, ba cụm lá lớn và gân ngọc. | Vòng sinh mệnh mở, tán lá ở giữa, hai nhánh ngoài bao bọc. |
| Thủy | Dòng thủy ngọc cong giữ một giọt lớn. | Hai dòng ôm giọt lõi, vòng triều mở phía dưới. | Ba dòng đan thành rễ ổn định, lõi giọt sâu và vòng triều hai tầng. |
| Hỏa | Rễ san hô son, mầm lửa ngà ở đầu. | Nhánh xoắn đôi, vỏ hổ phách ở gốc, ba nhánh lửa lớn. | Rễ lưu ly đỏ ôm hạt mặt trời nhỏ, ba đầu lửa cân bằng. |
| Thổ | Rễ đá vàng nâu và phiến ngọc tầng nhỏ. | Gốc đá ba tầng, hai nhánh trụ cong nâng lõi, vân vàng cổ. | Gốc như núi thu nhỏ, rễ trụ bao hạt ngọc trung tâm. |

#### Nhận diện phái sinh

| Nhánh | Hình tượng |
| --- | --- |
| Lôi | Rễ tinh kim, mầm gỗ và tia lôi tím lam phân ba. |
| Băng | Giọt thủy ngọc kết tinh trong khung bạc hở, sáu cạnh và khiên băng. |
| Phong | Hai dải xanh xám quanh mầm ngọc, khoảng trống thoáng. |
| Âm | Giọt ngọc xám đen trong cung trăng, đế đá nhỏ và đường triều tối. |
| Dương | Giọt ngà vàng trong vành mặt trời mở, chân kim và mầm lửa nhỏ. |

#### Các thành phần hình ảnh còn lại

| Nhóm | Số lượng | Nội dung |
| --- | --- | --- |
| Vật liệu | 9 | Mỗi loại vật liệu trong danh mục có một biểu tượng riêng. |
| Trang trí giao diện | 4 | Khung bảng thông tin, vòng trang trí sau sơ đồ, một ô cộng hưởng và ấn truyền thừa cạnh vũ khí. |
| Nền | 1 | Nội giới ngọc xám, mây mực xanh đen, trung tâm thoáng để đặt châu và năm căn. |
| Hiệu ứng hình ảnh | 6 | Hạt ngà, dải năng lượng, xung linh căn, tia thăng châu, khí Âm và khí Dương. |
| Bản duyệt bố cục | 2 | Màn máy tính và màn điện thoại. |

Năm căn đặt quanh châu theo chiều kim đồng hồ từ phía trên là Kim, Thủy, Mộc, Hỏa, Thổ. Tên, cấp, đường nối và trạng thái chọn được thể hiện trên giao diện. Chỉ đường cộng hưởng đang chọn được nhấn sáng.

Màu và chất liệu giữ phong cách cổ phong vẽ tay bán hiện thực. Kim thiên bạc lạnh, Mộc ngọc xanh, Thủy lam trong, Hỏa son và hổ phách, Thổ vàng nâu. Lôi dùng tím lam, Băng lam trắng, Phong xanh xám, Âm ngọc xám đen và Dương ngà vàng.

Nguồn: [SRC-12](#src-12-đặc-tả-ngũ-hành-linh-căn--thiên-nghịch-châu), [SRC-13](#src-13-hồ-sơ-hình-tượng-linh-căn-và-thiên-nghịch-châu), [CTX-11F](#ctx-11f-tinh-túy-và-phân-vùng-cảnh-giới).

[Về mục lục](#mục-lục)

### 12.12. Tra cứu và thao tác trên màn Linh Căn

Trạng thái nguồn: Đặc tả thiết kế.

Theo đặc tả thiết kế ngày 23/11/2026, tình trạng triển khai cần được xác minh trong bản game. Màn nằm tại Nhân vật → Linh Căn. Châu và năm căn giúp theo dõi tiến độ chung, còn bảng chi tiết cho biết chỉ số, chi phí và nguồn nguyên liệu của lựa chọn đang xem.

#### Thông tin cần hiển thị

| Nội dung | Ví dụ hoặc chức năng |
| --- | --- |
| Cấp căn và trần | Kim 27/30 |
| Căn còn thiếu mốc | 4/5 căn đạt mốc, còn Thủy 29/30 |
| Bậc châu | Bậc hiện tại, mốc kế tiếp và cảnh giới yêu cầu |
| Chỉ số | Phần riêng của căn, phần khuếch đại từ châu và số đang thực sự có hiệu lực |
| Truyền thừa | Tông môn, vũ khí đang trang bị và lý do hợp lệ hoặc phong bế |
| Cảm Ngộ | Giá của thao tác và số dư sau khi chi |
| Nguồn vật liệu | Hoạt động hợp lệ từ Nguyên Anh trở lên và bảng rơi khi đã được chốt |
| Tình trạng thao tác | Đang xử lý, thiếu nguyên liệu, chạm trần, thiếu cảnh giới hoặc cần kết nối lại |

#### Các thao tác

| Nút | Ý nghĩa |
| --- | --- |
| Nâng 1 cấp | Xem trước phí và nâng căn đang chọn |
| Nâng đến mốc | Tính tổng phí cho khoảng cấp hợp lệ |
| Thăng châu | Kiểm tra đủ năm căn, cảnh giới và chi phí rồi thăng một bậc |
| Thức tỉnh | Mở một nhánh phái sinh đủ điều kiện |
| Chọn cộng hưởng | Chọn một đường để vận dụng ngoài trận |
| Xem nguồn | Tra hoạt động và công thức nhận vật liệu |
| Xem vũ khí tương thích | Tra họ vũ khí cùng truyền thừa của môn hiện tại |

Trên máy tính, sơ đồ nằm ở trung tâm trái và bảng thông tin ở bên phải. Trên điện thoại, sơ đồ ở nửa trên, chọn căn mở bảng chi tiết từ dưới. Danh sách tên hỗ trợ chọn đúng căn và xem điều kiện còn thiếu.

#### Trạng thái hiệu lực

| Hiển thị | Ý nghĩa |
| --- | --- |
| Đang cộng hưởng | Điều kiện toàn hệ và lựa chọn phù hợp |
| Sai vũ khí | Vũ khí chính chưa đúng truyền thừa |
| Chưa có môn phái | Thiếu tư cách thành viên tông môn NPC |
| Khác thế giới | Đang điều khiển thân ngoài phạm vi Tiên Nghịch |
| Đường cộng hưởng không tương thích | Nhánh đang chọn chưa dùng được với môn hiện tại |

Nâng căn có hiệu ứng khoảng 0,5–0,8 giây, thăng châu khoảng 1,5–2,2 giây và đổi đường khoảng 0,3 giây. Có thể bỏ qua hoạt cảnh hoặc giảm chuyển động. Hiệu lực được ghi nhận theo kết quả nâng cấp đã hoàn tất.

Nguồn: [SRC-12](#src-12-đặc-tả-ngũ-hành-linh-căn--thiên-nghịch-châu), [SRC-13](#src-13-hồ-sơ-hình-tượng-linh-căn-và-thiên-nghịch-châu), [CTX-11F](#ctx-11f-tinh-túy-và-phân-vùng-cảnh-giới).

[Về mục lục](#mục-lục)

## 13. Thế giới Cầu Ma

### 13.1. Cầu Ma và hành trình bản thể – phân thân

Trạng thái nguồn: Đặc tả thiết kế.

Cầu Ma là thế giới thứ hai trong hành trình Vấn Đạo, lấy tuyến Tô Minh làm điểm tựa cốt truyện. Nhân vật người chơi mở một phân thân bản địa và phát triển từ Ngưng Huyết đến Đạo Vô Nhai.

#### Quy tắc hành trình

| Nội dung | Cách vận hành |
| --- | --- |
| Thứ tự thế giới | Tiên Nghịch → Cầu Ma → Ngã Dục Phong Thiên → Nhất Niệm Vĩnh Hằng → Tam Thốn Nhân Gian → Quang Âm Chi Ngoại. |
| Bản thể | Bản thể ở Tiên Nghịch giữ cảnh giới Đạp Thiên, tài sản, cường hóa, nguồn nhận, quan hệ và tiến trình. |
| Phân thân | Tạo đúng một phân thân Cầu Ma trên hành trình của nhân vật ở máy chủ đó. Phân thân bắt đầu Ngưng Huyết tầng một, 3 huyết tuyến, tiến độ đang tích q = 0. |
| Điều khiển | Có thể chuyển điều khiển giữa bản thể Tiên Nghịch và phân thân Cầu Ma, rồi tiếp tục đúng tiến độ đã lưu. Một hành trình chỉ có một thân hoạt động chính và một nguồn tu luyện nền tại một thời điểm. |
| Chuyển thân | Kết toán thời gian thân đang chơi, dừng thu thập và tự lặp, khóa mốc hoạt động, rồi kích hoạt thân được chọn. Trận và giao dịch còn dở cần hoàn tất hoặc hủy theo luật của hoạt động. |
| Thân tạm nghỉ | Đơn hàng hoặc cây đã trả nguyên liệu được hoàn một lần. Hoạt động thu thập, nhiệm vụ tự lặp và đơn đặt mới cần thân đó đang được điều khiển. |
| Đồng hồ | Thời hạn hiệu ứng, thuốc và hồi chiêu tính theo giờ máy chủ. Đổi thân tiếp tục dùng thời hạn và trạng thái đang có. |
| Tài sản | Mỗi món giữ đúng một bản ghi quyền sở hữu. Đồ, tiền, đan, Cổ Thần, kinh mạch và bản nguyên Tiên Nghịch vẫn thuộc phạm vi Tiên Nghịch. |
| Ngoại hình | Một skin đang mặc áp đúng một hồ sơ phần trăm lên chỉ số gốc của thân hiện tại. Skin cất trong kho, khung, hào quang và ngoại hình thú không cộng thêm hồ sơ chỉ số. |
| Chợ và đấu giá | Lệnh niêm yết đã cam kết tiếp tục ở đúng ví địa phương. Quyền thưởng và giao dịch được quyết toán một lần theo nguồn gốc. |
| Đi tiếp | Thế giới tiếp theo chỉ mở khi đủ điều kiện truyện và có nội dung sẵn sàng. Trong thời gian chờ, người chơi tiếp tục các hoạt động đang mở. |

Các con số chiến đấu, tỷ lệ rơi và giá trong phần Cầu Ma là cấu hình thiết kế đã ghi trong tài liệu dự án. Trạng thái triển khai trên bản game đang vận hành cần đối chiếu cấu hình máy chủ.

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 13.2. Khởi đầu Ô Sơn và sáu nhiệm vụ nhập môn

Trạng thái nguồn: Đặc tả thiết kế.

Bộ khởi đầu gồm tám món cơ bản bậc một, 50 thạch tệ, 6 lô thảo dược và 5 vật tư săn, phát một lần khi mở phân thân. Thanh Trần Tán là công thức đầu tiên.

#### Sáu nhiệm vụ đầu tiên

| Thứ tự | Việc cần làm | Phần thưởng lần đầu |
| --- | --- | --- |
| 1 | Kiểm tra hành trang hai kiếp | 30 thạch tệ |
| 2 | Điều khiển khí huyết | kỹ năng Điều khiển khí huyết và 300 đơn vị tiến độ |
| 3 | Hái dược trên Ô Long Sơn | 6 lô thảo dược và 1 Ô Long Tiên |
| 4 | Luyện Thanh Trần Tán | 20 thạch tệ. không phát thêm bản sao thành phẩm |
| 5 | Dùng thuốc đúng cách | 200 đơn vị tiến độ và chỉ dẫn nguồn dược |
| 6 | Bảo vệ đường trở về | 50 thạch tệ, 5 vật tư và đường tới Hắc Viêm |

#### Trận bảo vệ đường về

| Thành phần | Cấu hình thử |
| --- | --- |
| Điều kiện thắng | Giữ đường về 60 giây hoặc hạ đợt truy đuổi để mở lối thoát. |
| Nhân vật thử | 100 sinh lực, 10 công kích, 8 phòng ngự, 100 Man lực. |
| Đòn thường của thú | Mỗi 4 giây, sát thương thô 8. |
| Đòn lao | Mỗi 12 giây, sát thương thô 18, báo trước 2 giây. |
| Thứ tự tự động mẫu | Phòng hộ đúng đòn lao, dùng Điều khiển khí huyết khi đủ lực, dùng thuốc hồi phục tương thích khi cần. |
| Ô Huyết Trần | Mở sau hơn 50 huyết tuyến và đã học thuật. |
| Trảm Tam Sát | Cần 200 huyết tuyến cùng điều kiện truyền thừa. |

Hành động đã làm đúng trong tuyến hướng dẫn được nhật ký ghi nhận khi nhận nhiệm vụ sau đó. Nhiệm vụ, thành phẩm chế tạo và phần thưởng có quyền nhận riêng. Mỗi phần chỉ phát một lần.

Ô đồng hành có thể để trống khi đi hướng dẫn. Cấu hình nhập môn cung cấp cơ hội nghỉ và phương án giữ lực cho trận đầu. Các chỉ số của trận thử được ánh xạ vào bảng cân bằng thực khi triển khai.

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 13.3. Cảnh giới, huyết tuyến và đột phá

Trạng thái nguồn: Đặc tả thiết kế.

Tiến trình Cầu Ma gồm 16 mốc cảnh giới. Man tu, Tu Mệnh, tu linh và cấp độ sinh mệnh có dữ liệu tiến triển riêng.

#### Các cảnh giới

| Thứ tự | Cảnh giới | Nội dung |
| --- | --- | --- |
| 1 | Ngưng Huyết | Ngưng huyết tuyến và luyện kiểm soát khí huyết. |
| 2 | Khai Trần | Chọn và hoàn chỉnh Man Văn từ ký ức, chứng cứ và điều người chơi nhận là thật. |
| 3 | Tế Cốt | Dẫn lực vào Man cốt, ổn định từng khối. Khối 26 chốt cùng cửa Man Hồn. |
| 4 | Man Hồn | Dung hợp huyết, cốt và hồn, biểu hiện Man tượng. |
| 5 | Mệnh Cách | Nhận diện bản mệnh qua chứng cứ. |
| 6 | Mệnh Khuyết | Nhìn ra phần thiếu và thực hiện lựa chọn bù khuyết. |
| 7 | Mệnh Cung | Nối hiểu biết về bản thân với quan hệ và thế giới. |
| 8 | Mệnh Giới | Xác lập vùng tác dụng và quyền sử dụng giới lực. |
| 9 | Chưởng | Nắm một quy tắc, qua điều kiện Kiếp Nguyệt và Kiếp Dương của tuyến tinh không. |
| 10 | Duyên | Nhận diện rồi cắt hoặc giữ liên hệ duyên. |
| 11 | Sinh | Ứng dụng sự sống và vòng trở lại trong trận. |
| 12 | Diệt | Kết thúc niệm và vô hiệu cấu trúc chiến trường phù hợp. |
| 13 | Hiên | Tác động lên trường tinh hệ ở cấp Hiên. |
| 14 | Bất Khả Ngôn | Đối chiếu bản thân, ý chí và cấu trúc vũ trụ. |
| 15 | Cửu Trọng Đạo Thần | Hoàn chín lần cảm ngộ ở Cổ Táng. |
| 16 | Đạo Vô Nhai | Khép lại chứng đạo Cầu Ma và mở quyền chuẩn bị hành trình kế tiếp. |

#### Ngưỡng huyết tuyến

| Tầng hoặc mốc | Yêu cầu |
| --- | --- |
| 1 | 3 huyết tuyến |
| 2 | 6 huyết tuyến |
| 3 | 11 huyết tuyến |
| 4 | 25 huyết tuyến |
| 5 | 53 huyết tuyến |
| 6 | 109 huyết tuyến |
| 7 | 243 huyết tuyến |
| 8 | 399 huyết tuyến |
| Hậu kỳ | Bắt đầu trên 500 huyết tuyến. |
| 781 huyết tuyến | Mốc thường được nhắc trong nguồn truyện. |
| 951 huyết tuyến | Mục tiêu chuẩn bị Khai Trần của tuyến người chơi trong cấu hình thiết kế. |
| 999–1.000 huyết tuyến | Gắn với thành tựu và tình tiết đặc biệt của Tô Minh. |
| Tầng 9–11 | Theo số huyết tuyến thực và độ hoàn thiện. Tài liệu chưa quy định ba ngưỡng cố định chung. |

Trước Man Hồn, tối đa 25 khối cốt được lưu ổn định. Khối 26 là trạng thái của lần thử vượt cửa và chỉ ghi thành công cùng Man Hồn. Khi thất bại, người chơi trở về 25 khối đã ổn.

#### Điều kiện và tổn thất các cửa thử

| Thử | Điều kiện | Mục tiêu | Tổn thất thiết kế |
| --- | --- | --- | --- |
| Ngưng Huyết nhập môn | Huyết tuyến 3, tutorial kiểm soát lực hoàn tất | Chọn tụ lực → giữ ổn định → xả một đòn. ba trạng thái chứ không bài phản xạ bắt buộc. | Bảo đảm trong hướng dẫn |
| Tăng huyết tuyến / tầng 2–8 | Đạt ngưỡng 6/11/25/53/109/243/399 theo tầng. q_native đủ | Cảnh huyết tuyến tăng, thử kiểm soát nhỏ ở mốc mở thuật. không bắt đối thủ chính ở mỗi tuyến. | Tùy lần thử và bảng xem trước |
| Hậu kỳ và nền trước Khai Trần | Trên 500 vào hậu kỳ. mốc951 là tuyến cân bằng PLAYER, không ngưỡng nguyên tác chung | Tăng độ hoàn thiện qua tu luyện/dược/nghiên cứu. 781 hiện là mốc thường chứ không hard cap mọi huyết thống. | Giữ tầng đã ổn |
| Khai Trần | Nền phù hợp. ba chứng cứ ký ức. vượt Hàm Sơn Xích. chọn Man Văn | Ba hồi: xác lập hình, giữ hình trước áp lực, hiện Man Văn. nguồn hình do lựa chọn journal. | 2% T |
| Tế Cốt — khối đầu | Khai Trần hoàn đoạn. biết truyền thừa. hoàn nhiệm vụ chiến trường | Dẫn Man lực vào một khối cốt. giữ lực ổn. giải áp lực thân. không vẽ thêm sao trán. | 3% T và 20% nguyên liệu thường nếu được đánh dấu |
| Tế Cốt — rèn tới25 | Cốt trước đã ổn và vật liệu bản địa đủ. ordinal tăng tuần tự | Thử đợt cốt theo số đã sở hữu, hình xương cập nhật ở UI riêng. khối đầu/khối2/tới25 giữ khác biệt. | Giữ các khối đã ổn |
| Khối26 và Man Hồn | Đủ25cốt. huyết/man_van/soulPrep đã hoàn, bấm xác nhận cửa lớn | Giữ26 tạm trong attempt, cân bằng huyết–cốt–hồn, chốt Man Hồn cùng transaction. | 5% T, quay về trạng thái 25 cốt |
| Mệnh Cách | Man Hồn hoàn. đọc bia Tu Mệnh. hai chứng cứ bản thân và một phủ chứng | Đối chiếu lời kể. chọn một mệnh đề có căn cứ. bảo vệ nó trong trận có dấu hiệu tương ứng. | 3% T |
| Mệnh Khuyết | Hoàn Mệnh Cách. xác định thiếu khuyết và hoàn hành động khắc phục | Chọn cách bù thay đổi phòng. không bắt mua một phần tử ngũ hành giả. | 4% T |
| Mệnh Cung | Một kết nối nhật ký bản thân/thế giới được chứng minh | Sắp các neo và phòng vệ mạng liên hệ, không copy bàn kinh mạch TN. | 4% T |
| Mệnh Giới / quyền dùng giới lực | Mệnh Cung hoàn. vùng thử xác nhận bản thân không đồng nghĩa chiếm đất người khác | Chọn ba neo giới trong instance. giữ thứ tự dùng giới lực. | 5% T |
| Kiếp Nguyệt và Kiếp Dương | Đã mở tuyến tinh không. hai adapter thử giới lực, không là hai XP pool vĩnh viễn | Hai encounter ngược đặc tính nguồn lực. khóa detail tiểu bậc vào lore-review trước public. | Theo bảng thử Kiếp |
| Chưởng | Mệnh Giới và tuyến Kiếp đã chứng. hiểu một quy tắc | Dùng chính quy tắc đánh vào cơ chế. không thắng bằng chỉ số giả. | 5% T |
| Duyên | Đã Chưởng. phân biệt ba dạng liên kết | Chém/giữ liên hệ đúng thời điểm. Tam Sát nâng family chứ không thêm bản thứhai. | 5% T |
| Sinh | Duyên hoàn. hiểu vòng sinh trong bối cảnh mới | Phòng thay đổi lượt trở lại. sửa chiến thuật theo ký ức run nhưng không hồi thưởng. | 6% T |
| Diệt | Sinh hoàn. Man thân nếu dùng phải đủ trục riêng | Kết thúc cấu trúc vòng thay vì phá hết mọi nhân vật. tiến trình thân/hồn lưu độc lập. | 6% T |
| Hiên | Diệt đủ. thử tác động trường tinh hệ | Giữ/phủ định một trường lực trong bản đồ vũ trụ instanced. | 7% T |
| Bất Khả Ngôn | Hoàn Hiên. đủ bằng chứng hai phía thế giới | Đối chiếu hình phản chiếu, bảo vệ neo ký ức, không hỏi câu đố ngoài dữ liệu game. | 8% T |
| Cửu Trọng Đạo Thần | Mở Cổ Táng. mỗi trọng có cảm ngộ và objective riêng | Chín module: phân biệt hình/nguồn. định vị bản thân. hình thành đạo linh. liên hệ. loại mâu thuẫn. nhận giới hạn. đổi cách hiểu. thống nhất. hoàn chỉnh. Các tên module là game. | 8% T của trọng đang thử |
| Đạo Vô Nhai | Chín trọng và kết chương nhân vật. không cần skin hiếm/hôn nhân | Hoàn thử tổng hợp, kết nhật ký, mở quyền đã mởworld3 và ngừng nếu world3chưa có content. | 10% T của đoạn hiện tại |

T là tiến độ yêu cầu của đoạn đang thử và q là phần đang tích trong đoạn đó. Khi thua một lần thử có cam kết, tổn thất bằng min(q, ceil(T × tỷ lệ)). Tổng mất trong 24 giờ giới hạn ở 25% T. Nguyên liệu thường được đánh dấu tiêu 20% khi thua. Chứng cứ, quyền truyện và mốc đã ổn vẫn được ghi trong hồ sơ.

Luyện tập có thể thực hiện với chế độ không thưởng và không tiêu chi phí. Khi vượt mục tiêu trận thành công, kết quả được chốt theo lần thử. Thuốc có thể bổ sung q trong phạm vi cho phép, còn Man Văn, Man Hồn và Tu Mệnh vẫn cần chứng nhận riêng.

#### Danh xưng trong chín trọng

| Trọng | Tên ghi trong thiết kế |
| --- | --- |
| 3 | Đạo Linh |
| 6 | Đạo Tiên |
| 8 | Đạo Tôn / Đại Đạo Tôn |
| 9 | Đạo Thần |

Nhãn tiểu bậc Hiên và các danh xưng ở trọng 3, 6, 8, 9 còn cần chốt theo bản dịch được dùng khi sản xuất lời thoại. Số lần thăng linh tối đa cũng cần hồ sơ nguồn riêng.

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 13.4. Man Văn, Tu Mệnh, tu linh và chín bài cảm ngộ

Trạng thái nguồn: Đặc tả thiết kế.

Các hệ bản địa mở qua cốt truyện, mục tiêu trận và chứng cứ trong nhật ký. Mỗi hệ có thao tác học, điều kiện sử dụng và giới hạn riêng.

#### Tám hệ bản địa

| Hệ | Cách hoạt động |
| --- | --- |
| Huyết tuyến | Ghi số tuyến, tiến độ tu luyện, mức điều khiển và Man lực chiến đấu riêng. Học tụ, giữ và xả lực rồi mở lựa chọn tự động. |
| Man Văn | Ba neo gồm nơi chốn, người hoặc mối liên hệ, và điều người chơi nhận là thật. Chọn mẫu, xem trước, lưu thiết kế. Ba nhánh nghiên cứu là hiểu nguồn, hoàn chỉnh biểu hiện và ứng dụng trong trận. |
| Tế Cốt / Man Hồn | Theo dõi từng khối cốt và mức điều khiển. Man Hồn phát triển biểu hiện từ Man Văn. Hướng Phong Man cần truyền thừa tương ứng. |
| Tu Mệnh | 13 nút nghiên cứu chia cho Mệnh Cách, Mệnh Khuyết, Mệnh Cung và Mệnh Giới. Nhật ký ghi lời kể, người nói, bằng chứng liên quan và trạng thái chưa chứng, đã chứng hoặc bác bỏ. |
| Sư môn / mộng trận | Học qua việc đồng môn, bảo vệ nơi ở và thử mộng trận Hổ Tử. Mỗi lượt có ba neo thật và ba dấu giả, kèm đủ manh mối. Tự động thực hiện lựa chọn hoặc cấu hình người chơi đã chốt. |
| Tố Minh / đoạt xá / phân thân | Một số hồi ức mượn cấu hình theo truyện. Sau chương 12 mở hồ sơ truyền thừa có giới hạn. Chọn cấu hình bản thể, thân lực hoặc ý chí nhưng giữ một nguồn chỉ số. Đoạt xá tác động lên thực thể trong phiên thử. |
| Giới lực / Chưởng – Duyên – Sinh – Diệt | Giới lực chọn phạm vi và neo. Duyên xử lý liên kết hỗ trợ, Sinh ghi trạng thái vòng trở lại trong trận, Diệt vô hiệu cấu trúc chiến đấu được phép. |
| Tu linh / thăng linh | Cốt, mạch, huyết, thân thuộc hồ sơ rèn Man thân. Cấp sinh mệnh thuộc hồ sơ thăng linh, mở qua Chúng Linh Điện và cơ duyên tương ứng. |

#### 13 nút Tu Mệnh

| Nút | Cảnh giới | Nút trước | Điểm lĩnh hội |
| --- | --- | --- | --- |
| Tên mình gọi | Mệnh Cách | Mở đầu | 50 |
| Điều mình biết | Mệnh Cách | Tên mình gọi | 50 |
| Điều mình lựa chọn | Mệnh Cách | Điều mình biết | 50 |
| Phần ký ức thiếu | Mệnh Khuyết | Điều mình lựa chọn | 100 |
| Chứng cứ đối chiếu | Mệnh Khuyết | Phần ký ức thiếu | 100 |
| Chấp nhận giới hạn | Mệnh Khuyết | Chứng cứ đối chiếu | 100 |
| Neo thân | Mệnh Cung | Chấp nhận giới hạn | 150 |
| Neo ý chí | Mệnh Cung | Neo thân | 150 |
| Liên hệ với người khác | Mệnh Cung | Neo ý chí | 150 |
| Cấu trúc mệnh cung | Mệnh Cung | Liên hệ với người khác | 150 |
| Cảm nhận giới lực | Mệnh Giới | Cấu trúc mệnh cung | 250 |
| Xác lập phạm vi | Mệnh Giới | Cảm nhận giới lực | 250 |
| Giữ neo trong thử luyện | Mệnh Giới | Xác lập phạm vi | 250 |

Mỗi nút có một bậc. Tổng chi phí theo nhóm là 50, 100, 150 hoặc 250 điểm mỗi nút. Có thể học các nhánh đủ điều kiện, còn cấu hình chỉ áp dụng một nhánh Mệnh Cách và một nhánh Mệnh Khuyết được chọn. Đổi nhánh ở nơi trú hoàn 100% điểm lĩnh hội phần chưa dùng cho quyền mở vĩnh viễn. Phần thưởng truyện vẫn theo quyền nhận một lần.

#### Chín bài cảm ngộ

| Trọng | Bài | Hành động chứng minh |
| --- | --- | --- |
| 1 | Thấy hình | Nhận biết dấu báo thật giữa hình trang trí. dùng cùng dữ liệu cho mọi thiết bị. |
| 2 | Hiểu lực | Phá một lớp phòng hộ bằng đúng loại tương tác thay vì tăng lực chiến. |
| 3 | Định ý | Khóa một ý định trước trận. không đổi ngay sau khi biết seed kết quả. |
| 4 | Xét nguồn | Lần theo nguồn hiệu ứng có lợi của địch và cắt liên kết đúng. |
| 5 | Giữ giới | Giữ hai neo trong giới hạn tài nguyên. có hai cấu hình ngang ngân sách. |
| 6 | Vượt biểu hiện | Tắt một cách nhìn gây nhiễu, đọc sự kiện thật để điều khiển tự động. |
| 7 | Bỏ giả định | Thắng bằng bảo vệ thay vì hạ toàn bộ mục tiêu. |
| 8 | Chứng giới hạn | Vượt thử có trần tài nguyên, không dùng vật phẩm thế giới trước. |
| 9 | Tự chọn đường | Ghép ba cơ chế đã học. hoàn bằng hành động, không chọn một đáp án đạo đức duy nhất. |

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 13.5. Cốt truyện Cầu Ma qua 19 chương

Trạng thái nguồn: Đặc tả thiết kế.

Các chương 00–18 đi từ Ô Sơn tới Cổ Táng. Lựa chọn thay cách xử lý trận, thứ tự chứng cứ và cấu hình học. Tên chương dưới đây là tên tổ chức nội dung của game.

#### Chương 00 — Qua cửa Đạp Thiên

Khu vực Cổng chuyển sinh ngoài các truyện. Trọng tâm Ngưng Huyết.

Xem tài sản/đọc quy tắc kiếp mới → tạo preview → xác nhận một lần

#### Lựa chọn

| Lựa chọn | Hệ quả |
| --- | --- |
| Tạo phân thân | Tạo một phân thân Cầu Ma và giữ bản thể Tiên Nghịch để chuyển điều khiển. |
| Tiếp tục Tiên Nghịch | Hoàn các việc đang làm và mở phân thân vào thời điểm muốn. |

Kết chương trao mở phân thân Ngưng Huyết tầng một, 3 huyết tuyến, công cụ cơ bản và hành trang Cầu Ma.

#### Chương 01 — Một thân thể giữa Ô Sơn

Khu vực Bộ lạc Ô Sơn. đường hái dược Ô Long Sơn. Trọng tâm Ngưng Huyết.

Nhân vật và tình tiết liên quan. Mặc Tang, Tô Minh và Tiểu Hồng qua hồi ức. người chơi là Man sĩ chuyển sinh, không chiếm vai Tô Minh.

Khảo nghiệm huyết tuyến → hái dược → luyện lần đầu → phòng vệ đường về

#### Lựa chọn

| Lựa chọn | Hệ quả |
| --- | --- |
| Ưu tiên học điều khiển huyết | Mở bài kiểm soát tỉ mỉ và giảm lỗi tự tiêu khí huyết |
| Ưu tiên chuẩn bị dược | Mở hàng đợi luyện dược. hai nhánh đều tiến chương |

Kết chương trao mở tập luyện/thu thập. cấp một lượt học miễn phí, không tặng pháp bảo Tiên Nghịch

#### Chương 02 — Lửa núi và huyết nguyệt

Khu vực Hắc Viêm Phong. hang Nguyệt Dực. Trọng tâm Ngưng Huyết.

Nhân vật và tình tiết liên quan. Tiểu Hồng. Bạch Linh chỉ trong hồi ức tương ứng, không áp ngoại hình trưởng thành vào mọi tuổi của truyện.

Thăm dò đường nóng → nhận biết Nguyệt Dực → học Hỏa Man qua hồi ức → thử sinh tồn

#### Lựa chọn

| Lựa chọn | Hệ quả |
| --- | --- |
| Đi bờ sáng quan sát dấu cánh | Boss đổi thứ tự đòn ánh trăng, thêm manh mối nhận diện |
| Đi đường kín giữ tài nguyên | Ít đòn trực diện hơn, thêm đợt quái phụ |

Kết chương trao một thẻ lĩnh hội Huyết Nguyệt, mở bộ VFX mới. không tự có 1000 huyết tuyến

#### Chương 03 — Thử luyện và đường trở về

Khu vực Phong Quyến Sơn. lộ trình di dời Ô Sơn. Trọng tâm Ngưng Huyết.

Nhân vật và tình tiết liên quan. Diệp Vọng, Mặc Tang, Lôi Thần, Tất Đồ trong lớp kể chuyện.

Leo núi áp lực theo chặng → điều khiển huyết → trở về → bảo vệ đoàn người

#### Lựa chọn

| Lựa chọn | Hệ quả |
| --- | --- |
| Giữ nhịp đều | Trận cuối cần chịu đòn dài hơn, ít hao lực |
| Bộc phát có kế hoạch | Đi nhanh nhưng phải để dành tài nguyên cho đoạn sau |

Kết chương trao mở lối sang Nam Thần. lưu nhật ký mất mát, không farm lại cái chết của người thân

#### Chương 04 — Người lạ ở Nam Thần

Khu vực Rừng Nam Thần. Hàm Sơn Thành. Trọng tâm Ngưng Huyết.

Nhân vật và tình tiết liên quan. Hàn Phỉ Tử, Hòa Phong. lời kể có phần phải kiểm chứng.

Tìm nơi trú → hồi thương → giao dịch dược → đối chiếu thông tin đường về

#### Lựa chọn

| Lựa chọn | Hệ quả |
| --- | --- |
| Đối chiếu lời kể bằng dấu vết | Nhận manh mối trước, trận dễ nhận diện hơn |
| Tìm chứng vật rồi đối thoại | Nhận mẫu dược trước, cần tự đọc dấu báo của đối thủ |

Kết chương trao mở thương nghiệp thạch tệ, trú sở bản địa và nhật ký nguồn tin

#### Chương 05 — Man Văn của chính mình

Khu vực Hàm Sơn Xích. đàn Khai Trần. Trọng tâm Khai Trần.

Nhân vật và tình tiết liên quan. Mặc Tang qua ký ức. Thiên Tà Tử ở nút gặp đúng thời điểm.

Vượt chín đoạn xích → chọn ba ký ức trụ → phác Man Văn → vượt thử Khai Trần

#### Lựa chọn

| Lựa chọn | Hệ quả |
| --- | --- |
| Khắc nơi chốn giữ mình | Man Văn thiên chống áp lực và giữ thế |
| Khắc người mình muốn bảo vệ | Man Văn thiên bảo hộ. cùng ngân sách sức mạnh |

Kết chương trao khai Trần. lưu thiết kế Man Văn, mở biểu hiện đầy đủ không mất dấu cũ

#### Chương 06 — Một ngọn phong là nhà

Khu vực Thiên Hàn Tông. Đệ Cửu Phong. Trọng tâm Khai Trần.

Nhân vật và tình tiết liên quan. Thiên Tà Tử, Đại sư huynh, Nhị sư huynh, Hổ Tử. quan hệ sư môn là chính.

Nhận việc sư môn → quan sát phong → mộng trận Hổ Tử → bảo vệ một trận địa

#### Lựa chọn

| Lựa chọn | Hệ quả |
| --- | --- |
| Tập trận theo nhịp mộng | Mở preset khống chế. yêu cầu biết tạm ngừng tự động |
| Giữ neo thực rồi phá ảo | Mở preset sống sót. thưởng cơ sở như nhau |

Kết chương trao mở trợ chiến theo chương, trú sở Cửu Phong, Phong Man khi đủ truyền thừa

#### Chương 07 — Bên kia Thiên Lam

Khu vực Thiên Lam Bích Chướng. chiến trường Man–Vu. Trọng tâm Tế Cốt.

Nhân vật và tình tiết liên quan. Các Man sĩ/Vu sĩ không phải toàn bộ một phe thiện ác. Tô Minh trong hồi ức chiến trường.

Trinh sát → nhận diện kiểu Vu thuật → giữ tuyến → tế Man cốt đầu tiên

#### Lựa chọn

| Lựa chọn | Hệ quả |
| --- | --- |
| Đánh nguồn thi thuật | Giảm khống chế, đối thủ chính đánh vật lý mạnh hơn |
| Bảo vệ mục tiêu rồi phản kích | Có cửa hồi phục, cần phá lớp hộ vệ cuối |

Kết chương trao tế Cốt. khối đầu tiên, mở dược liệu chiến trường và việc giữ thành

#### Chương 08 — Cửu Âm và lời khế

Khu vực Cửu Âm Giới. vùng di tích Chúc Cửu Âm. Trọng tâm Tế Cốt.

Nhân vật và tình tiết liên quan. Cửu Âm Linh và Chúc Cửu Âm trong câu chuyện. không phải pet mua ở shop.

Tìm tuyến an toàn → thương lượng điều kiện → đối diện áp lực cổ linh → mang chứng cứ ra

#### Lựa chọn

| Lựa chọn | Hệ quả |
| --- | --- |
| Đổi dược lấy che chở | Tốn vật liệu đã preview, giảm cơ chế nguy hiểm |
| Giữ dược, tự vượt tuyến phụ | Thêm một phòng, giữ vật liệu. không farm đôi thưởng |

Kết chương trao mở hồ sơ cổ linh, công thức/đổi dược tương ứng. không phát cổ linh bản thể

#### Chương 09 — Nghe con đường Tu Mệnh

Khu vực Hằng Ly Sơn trong Cửu Âm Giới — bia Tu Mệnh. Đại Ngu ở nhánh khảo cứu sau. Trọng tâm Tế Cốt.

Nhân vật và tình tiết liên quan. Ảo ảnh Man Thần đời thứ ba tại bia trên Hằng Ly Sơn. không chuyển nơi truyền Tu Mệnh sang Đại Ngu.

Khảo sát bia → dựng quan hệ huyết–cốt–hồn → ba phòng giải cấm → ghi điều chưa hiểu

#### Lựa chọn

| Lựa chọn | Hệ quả |
| --- | --- |
| Giữ nguyên câu chưa rõ | Tăng độ tin cậy, chưa có kết luận vội |
| Đặt giả thuyết có đánh dấu | Mở câu hỏi tương lai. không biến suy đoán thành nguyên tác |

Kết chương trao mở nhật ký Tu Mệnh nhưng chưa nhận Mệnh Cách trước Man Hồn

#### Chương 10 — Man Hồn giữa Tử Hải

Khu vực Đông Hoang Tháp. Đệ Cửu Phong trên Tử Hải. Trọng tâm Man Hồn.

Nhân vật và tình tiết liên quan. Đế Thiên/Túc Mệnh là xung đột cốt truyện. không đồng nhất họ với người chơi.

Leo chặng tháp → bảo vệ Cửu Phong → chuẩn bị khối cốt 26 → hoàn thành Man Hồn

#### Lựa chọn

| Lựa chọn | Hệ quả |
| --- | --- |
| Tích đủ chuẩn bị trước cửa | Giảm biên độ trừng phạt trong thử, không bỏ điều kiện |
| Dùng cấu hình ít tiêu nhưng cơ chế khó hơn | Giữ vật liệu, phải xử lý cue chính xác hơn |

Kết chương trao man Hồn. không xóa tài khoản khi thua khác kết quả chết trong truyện

#### Chương 11 — Bước ra khỏi Âm Tử

Khu vực Âm Tử Tuyền Qua. Thần Nguyên Phế Địa. Xích Hỏa Tinh. Trọng tâm Mệnh Cách.

Nhân vật và tình tiết liên quan. Xích Hỏa Hầu và Ngốc Mao Hạc. bắt đầu thấy quy mô ngoài Man tộc.

Xác định Âm/Dương của môi trường → sống sót → tìm người dẫn đường → chốt Mệnh Cách

#### Lựa chọn

| Lựa chọn | Hệ quả |
| --- | --- |
| Ghi nhận điều mình biết | Nhánh nhìn mệnh qua ký ức, hiệu quả chiến đấu ngang ngân sách sức mạnh |
| Ghi nhận điều mình còn thiếu | Nhánh nhìn mệnh qua thiếu khuyết, mở manh mối bổ sung |

Kết chương trao mệnh Cách và giao diện tinh không. không tự cấp 5 Chân Giới làm lãnh thổ

#### Chương 12 — Một ý chí trong dị địa

Khu vực Tây Hoàn Dị Địa. biển bia đá. Ách Thương. Trọng tâm Mệnh Giới.

Nhân vật và tình tiết liên quan. Ách Thương và thử thách Tố Minh thuộc hồi ức đặc thù.

Giữ ý chí qua các vòng → truy dấu khuyết → dựng Mệnh Cung → tranh quyền trường lực

#### Lựa chọn

| Lựa chọn | Hệ quả |
| --- | --- |
| Bảo toàn neo ký ức | Giảm rủi ro phản chấn, tiến chậm trong run |
| Mạo hiểm mở thêm một neo | Thêm tác vụ, phần thưởng bậc không tăng vô hạn |

Kết chương trao mệnh Khuyết/Cung/Giới theo lần đủ điều kiện riêng. mở hình thái phân thân có giới hạn

#### Chương 13 — Tinh hải và Đệ Ngũ Hồng Lô

Khu vực Hắc Mặc Tinh. Thần Nguyên Tinh Hải. Đệ Ngũ Hồng Lô. Trọng tâm Chưởng.

Nhân vật và tình tiết liên quan. Ngốc Mao Hạc, Hứa Tuệ. giao dịch và bí mật tinh không.

Đi tuyến tinh hải → quan sát nhiều thế lực → qua cửa lò → thử giới lực

#### Lựa chọn

| Lựa chọn | Hệ quả |
| --- | --- |
| Thu thập chứng vật | Có manh mối sớm để chọn cửa, ít vật liệu dự phòng |
| Kiểm tra đường lui trước | Có vật liệu dự phòng, phải quan sát cue riêng |

Kết chương trao mở tuyến Kiếp Nguyệt/Kiếp Dương, chuẩn bị Chưởng. không tự thêm cả hai như hai tu vi chồng

#### Chương 14 — Chân giới hay điều ta tưởng

Khu vực Đệ Ngũ Chân Giới — lớp nhận thức. Minh Môn. Trọng tâm Duyên.

Nhân vật và tình tiết liên quan. Tô Minh, dấu tích người thân và Tố Minh tộc.

So sánh các nguồn ký ức → kiểm tra chi tiết không thể biết → chọn điều cần chứng minh → cắt một liên kết giả

#### Lựa chọn

| Lựa chọn | Hệ quả |
| --- | --- |
| Giữ phần chưa chứng minh ở trạng thái nghi vấn | Không nhận bonus thông tin sai. mở đối thoại thận trọng |
| Bác giả thuyết bằng chứng mới | Mở hồi ức khác. cùng thưởng gốc |

Kết chương trao tiến Duyên, mở Tam Sát diễn giải cao. không sửa lời kết nguyên tác

#### Chương 15 — Trở lại và Chúng Linh

Khu vực Đạo Thần Chân Giới. Chúng Linh Điện. Thiên Linh bộ. Trọng tâm Diệt.

Nhân vật và tình tiết liên quan. Hổ Tử, đồng môn, người dẫn lối thăng linh.

Bảo vệ thế lực → tiếp cận Chúng Linh Điện → phân biệt thân/hồn → thử thăng linh → trở lại giới lực

#### Lựa chọn

| Lựa chọn | Hệ quả |
| --- | --- |
| Ưu tiên ổn định thân | Giảm rủi ro cho nhánh Man thân |
| Ưu tiên ổn định hồn | Giảm rủi ro cho nhánh ý chí. không có hai idle song song |

Kết chương trao sinh/Diệt theo điều kiện. trục tu linh riêng. mở ảnh Man thân hoàn chỉnh

#### Chương 16 — Bốn cánh và bầu trời đối diện

Khu vực Tang Tương. các lớp Tam Hoang. Ám Thần/Nghịch Thánh. Trọng tâm Bất Khả Ngôn.

Nhân vật và tình tiết liên quan. Thiên Tà Tử và các ý chí trong cốt truyện ở vị trí chương phù hợp.

Đối chiếu bản đồ hai phía → xác định neo sinh linh → thử Hiên → vượt ranh giới nhận thức

#### Lựa chọn

| Lựa chọn | Hệ quả |
| --- | --- |
| Bảo vệ neo đã hiểu | Trận phòng thủ cấu trúc, thưởng cân bằng |
| Tìm neo đối chiếu bị thiếu | Trận giải cấm/tìm thật, thưởng cân bằng |

Kết chương trao hiên rồi Bất Khả Ngôn. hoàn bản đồ lớn, không giới thiệu Cầu Ma là sách thứ hai trong nguyên tác

#### Chương 17 — Cổ Táng và chín lần hiểu đạo

Khu vực Cổ Táng. Thất Nguyệt Tông. đường cảm ngộ. Trọng tâm Cửu Trọng Đạo Thần.

Nhân vật và tình tiết liên quan. Đạo Hàn, Cổ Thái và tuyến Huyền Táng cần giữ đúng danh tính/niên đoạn.

Vào lớp Cổ Táng → chứng minh nhận thức → chín lần cảm ngộ → đối chiếu giới hạn cũ

#### Lựa chọn

| Lựa chọn | Hệ quả |
| --- | --- |
| Tìm hiểu cái được gọi là Đạo | Thay cách giải phòng, không thêm tầng đạo giả |
| Kiểm chứng cái được gọi là giới hạn | Nhánh đối chiếu, cùng số lần đạo thần |

Kết chương trao chín trọng. giữ từng mốc đã hoàn thành và các bằng chứng đã có

#### Chương 18 — Đạo Vô Nhai — bước đi tiếp

Khu vực Không gian kết chương Cổ Táng. Cổng Sơn Hải. Trọng tâm Đạo Vô Nhai.

Nhân vật và tình tiết liên quan. Tô Minh/Huyền Táng trong kết truyện. người chơi không tự sửa kết cục thành loot đối thủ chính.

Xem lại các mối liên hệ → hoàn chứng đạo cá nhân → ghi kết chương → xem cổng tiếp theo

#### Lựa chọn

| Lựa chọn | Hệ quả |
| --- | --- |
| Ở lại Cầu Ma | Tiếp tục hoạt động Cầu Ma đã mở và chuyển điều khiển bản thể theo quy tắc hành trình. |
| Chuẩn bị hành trình tiếp theo | Mở khi đủ điều kiện và gói Ngã Dục Phong Thiên sẵn sàng. |

Kết chương trao đạo Vô Nhai, quyền đã mở mở thế giới 3. không reset kiếp 2

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 13.6. Bản đồ Cầu Ma và 66 địa điểm

Trạng thái nguồn: Đặc tả thiết kế.

Danh mục gồm 30 địa điểm nền, 16 khu và tuyến hoạt động, cùng 20 khu M01–M20. Các khu M13–M20 là tám bí cảnh trong nhóm 20 khu.

#### 30 địa điểm của cốt truyện

| Địa điểm | Kiểu | Chương | Nhận diện |
| --- | --- | --- | --- |
| Cổng Chuyển Sinh | Khu sinh hoạt | 00 | Cổng tự sáng tác ngoài truyện. nền hư không trung tính không chèn Vương Lâm làm nhân vật thu phí. |
| Ô Sơn Bộ Lạc | Khu sinh hoạt | 01 | Nhà gỗ thô, đá tối, vải dệt cũ, lửa ấm. khoảng trống trước Man tượng. |
| Ô Long Sơn — đường hái dược | Thu thập | 01 | Rừng lạnh, đá ướt, dấu mưa. lối đi ngang an toàn, không vườn tiên ngọc. |
| Hắc Viêm Phong | Thu thập | 02 | Đá bazan, vết nứt địa hỏa, khói thấp. vùng actor không phủ nham chói. |
| Hang Nguyệt Dực | Địa điểm bí cảnh | 02 | Cây/cánh tối và khoảng trăng đỏ qua khe núi. không máu me hiện thực. |
| Phong Quyến Sơn | Khảo nghiệm | 03 | Bậc núi trong sương, các cột mốc áp lực đọc rõ. leo bằng đoạn node. |
| Đường di dời Ô Sơn | Trận truyện | 03 | Lối rừng tuyết, đoàn người ở lớp nền riêng, đường lui nhìn thấy được. |
| Rừng Nam Thần | Thu thập | 04 | Rừng mưa khác khí hậu Ô Sơn, cây thân to, mưa thành lớp. trú ẩn không thành villa. |
| Hàm Sơn Thành | Khu sinh hoạt | 04 | Thành dựng nhiều tầng trên núi, cửa vào có phân tầng. alias Hàn Sơn không là map mới. |
| Hàm Sơn Xích | Khảo nghiệm | 05 | Chín chặng xích qua khe sâu, nền ngang và trụ rõ. không đổi thành tháp 100 tầng. |
| Thiên Hàn Tông — Đệ Cửu Phong | Khu sinh hoạt | 06 | Núi lạnh, nơi ở giản dị, dấu vết bốn thầy trò và sư huynh. cảm giác mái nhà. |
| Mộng trận Cửu Phong | Địa điểm bí cảnh | 06 | Dấu hiệu thật và mộng đối xứng có sai khác hữu ích, họa tiết phù trận riêng. |
| Thiên Lam Bích Chướng | Hoạt động chung | 07 | Bức tường lớn ngăn vùng hiểm, chiến trận đọc theo tuyến, không lửa tím phủ tất cả. |
| Chiến trường Man–Vu | Thu thập | 07 | Đất tro, cờ vải và dấu thuật đối lập. cả hai phe là người có mục tiêu, không quái hóa chủng tộc. |
| Cửu Âm Giới | Địa điểm bí cảnh | 08 | Không gian âm lạnh, di tích quy mô lớn và bóng cổ linh. màu trắng xương, lam đen. |
| Đại Ngu Thiên Cung | Địa điểm bí cảnh | 09 | Kiến trúc lịch sử Man tộc, Man tượng và nền cung tàn. không giống động phủ Tiên Nghịch. |
| Đông Hoang Tháp | Khảo nghiệm | 10 | Cấu trúc tháp cổ nhiều lớp. tài liệu 99 tầng theo truyện, production dựng theo chặng thực có nội dung. |
| Tử Hải — Cửu Phong còn lại | Trận truyện | 10 | Biển tối gần kín trời, ngọn phong như điểm neo nhỏ. vệt nắng hiếm ấm trên mái nhà. |
| Âm Tử Tuyền Qua | Chuyển vùng | 11 | Xoáy tối và ranh Âm/Dương. ánh sáng không phải một portal neon tùy ý. |
| Thần Nguyên Phế Địa — Xích Hỏa Tinh | Thu thập | 11 | Tinh cầu khô cháy, giam cầm và thiếu tài nguyên. không một sa mạc giàu vàng dễ farm. |
| Tây Hoàn Dị Địa — biển bia đá | Địa điểm bí cảnh | 12 | Bia đá làm neo ý chí, phía sau tán cây vũ trụ được lộ dần theo chương. |
| Hắc Mặc Tinh | Khu sinh hoạt | 13 | Chợ tinh không mực đen, thuyền/đài cập nhỏ, ánh đèn chỉ dẫn vừa đủ. |
| Thần Nguyên Tinh Hải | Thu thập | 13 | Các mảng tinh cầu, tuyến đi và vùng thế lực. map vũ trụ lớn theo tầng zoom. |
| Đệ Ngũ Hồng Lô | Địa điểm bí cảnh | 13 | Lò khổng lồ chứa không gian và tuyến cửa. không là một lò đan nhỏ phóng to. |
| Đệ Ngũ Chân Giới — lớp nhận thức | Trận truyện | 14 | Cảnh ký ức có chi tiết thiếu, đảo hướng và hình không hoàn chỉnh. cần spoiler gate. |
| Đạo Thần Chân Giới | Khu sinh hoạt | 15 | Bản đồ thế lực và chiến tuyến giữa tinh không, giữ tên Đạo Thần theo địa danh. |
| Chúng Linh Điện | Khảo nghiệm | 15 | Điện nghi lễ thăng linh. thân–hồn dùng hai lớp riêng, không trộn máu và thanh XP. |
| Tang Tương — hai phía bầu trời | Bản đồ vũ trụ | 16 | Bốn cánh làm cấu trúc vũ trụ, xuất hiện sau tiết lộ. các cụm Ám Thần/Nghịch Thánh rõ. |
| Cổ Táng — Thất Nguyệt Tông | Khu sinh hoạt | 17 | Tông môn lớp thế giới mới, bảy dấu nguyệt và chiều sâu không gian. tránh suy diễn bảy cấp tu vi. |
| Cửa Đạo Vô Nhai | Khảo nghiệm | 18 | Không gian thưa dần, dấu mối liên hệ đã trải qua. kết hình bằng khoảng trống có chủ đích. |

#### 16 khu và tuyến hoạt động

| Địa điểm | Hoạt động |
| --- | --- |
| An Đông — lối lên bộ lạc | Hàm Sơn. giao tiếp, luận bàn kiểm lực, trao đổi tin. |
| Nhan Trì — đàn thử Man thuật | Hàm Sơn. nối dấu/giữ thứ tự, chuẩn bị Khai Trần. |
| Phổ Khương — đường tử khí | Hàm Sơn. chọn lối và giữ nguồn hồi phục. alias Bồ Khương cùng thực thể. |
| Thiên Hàn Động | ba trạm hàn, điểm nghỉ và điều lực. |
| Hoa viên Nhị sư huynh | chăm cây, sinh–diệt, bảo vệ vườn. không cung điện/linh điền Tiên Nghịch. |
| Vu Thành — khu hồng thạch | giám định, mở đá, bảo quản mẫu. không giả bảo đảm theo màu vỏ. |
| Táng Cốt Chi Địa | khế ước và âm linh võ giả. chọn có che chở hoặc tự vượt. |
| Di thể Chúc Cửu Âm — đường khảo cứu | khoang áp lực, neo và mẫu theo quyền nhiệm vụ. |
| Nam Trạch Đảo — nơi hẹn | bảo vệ/truy kích và tuyến Vũ Huyên–Minh Long. |
| Thiên Bảo Tinh — hành trình/tàn tích | thời đoạn trước biến cố hoặc về sau. không hai trạng thái mâu thuẫn cùng cảnh. |
| Chiến địa Tà tông — pháp bàn hội chiến | phá nguồn tạo âm long, không farm bản thể Tô Minh. |
| Tinh Hải — đường Sa Thổ | thương lượng/chiến đấu. không coi cả chủng tộc mặc định thù địch. |
| Hồng Lô — đường Oán Ngụy | hộ tống, hắc hỏa, mở đường thoát. |
| Thất Nguyệt — trận thứ mười lăm | thử chính mình, đọc cấu trúc trận. |
| Thế giới Chứng Đạo thụ | lớp ngoài/giữa/trong. giúp đỡ có giới hạn theo lớp. |
| Ba Mươi Ba Trời — hồi cuối | cảm ngộ và hồi ức, không 33 cảnh giới mới. |

#### 20 khu M01–M20

| Mã và khu | Kiểu | Điều kiện tối thiểu | Địa hình và mục tiêu | Quyền nghiên cứu hoặc nguồn vật tư |
| --- | --- | --- | --- | --- |
| M01 — Ô Long Sơn: dược lộ sau mưa | Thu thập | Chương 01 • Ngưng Huyết • B01 | Bờ đá giữ nước → lối rễ cây → khe trú mưa. Chọn lối an toàn ít mẫu hoặc lối dốc cần phòng hộ. Mang ba gói dược về, được phép mất tối đa một. Chọn hái dược hoặc vật tư làm sản lượng chính. | P01, P04 |
| M02 — Hắc Viêm: địa hỏa tầng thấp | Thu thập | Chương 02 • Ngưng Huyết hậu kỳ • B01 | Vỉa bazan → ống nhiệt → mỏm nguội. Kỹ năng Hỏa liên tiếp làm tăng nhiệt. Giữ cửa xả, vượt ba nhịp nhiệt và phá nguồn cản. | A04, P02, P03 |
| M03 — Nam Thần: bờ suối mưa dài | Thu thập | Chương 04 • Ngưng Huyết hậu kỳ • B02 | Suối cạn → cầu rễ → mái đá. Dấu ướt tác động nhịp di chuyển. Hộ tống túi mẫu, giữ lực cho lần vượt áp cuối. | A06, P06, vật tư G01–G06 |
| M04 — Thiên Lam: tuyến cứu viện ngoài bích | Thu thập | Chương 07 • Tế Cốt • B03 | Cọc báo → hào cạn → trạm tiếp tế. Ngắt đúng nguồn của hai nhóm thi thuật để gỡ khiên. Cứu ba điểm trong 90 giây, giữ ít nhất hai điểm. | A09, P11, P12, vật tư G07–G12 |
| M05 — Cửu Âm: đường ngoài Vu Thành | Thu thập | Chương 08 • Tế Cốt • B03 | Bến vật tư → bia đá → lối hợp khế. Trước lượt chọn bảo hộ bằng 10% tiền thưởng hoặc tự đi và làm thêm mục tiêu. Chỉ trừ chi phí khi khởi hành thành công. | P13–P15, lời mời C17–C19 |
| M06 — Tử Hải: bờ neo Cửu Phong | Thu thập | Chương 10 • Man Hồn • B04 | Bậc ngập → bến gỗ → đường cao. Sóng, vật trôi và hồi ảnh xung đột đe dọa neo. Mỗi chu kỳ xuất hiện một nguồn phá neo cần xử lý. | A12, P20, P21, vật tư G13–G18 |
| M07 — Xích Hỏa: bãi lam thạch | Thu thập | Chương 11 • Mệnh Cách • B05 | Sườn đỏ → hốc lam thạch → đường thoát. Tháo đúng phong để bảo toàn mẫu. Chọn một kết quả thu hoạch cho cùng nguồn vật. | A17, P24, P27, vật tư G19–G24 |
| M08 — Tây Hoàn: vành ngoài biển bia | Thu thập | Chương 12 • Mệnh Giới • B06 | Bia thấp → giao lộ dấu → khoảng ý chí. Hai manh mối giúp tìm bia thật trong ba bia. Sau lần chứng thực, tự động dùng lựa chọn đã học. | A20, P31, P32 |
| M09 — Hắc Mặc: vành đai hộ hàng | Thu thập | Chương 13 • Chưởng • B07 | Cầu đài → bến tạm → vành thiên thạch. Chọn hai mục tiêu xe nhẹ hoặc một mục tiêu xe lớn với phần thưởng kỳ vọng tương đương. Giao đủ hai thùng trong 90 giây. | A22, P33, vật tư G25–G30 |
| M10 — Tinh Hải: đường qua vùng đàn | Thu thập | Chương 13 • Chưởng • B07 | Hải tinh thạch → khối trôi → vệt đàn xa. Theo nhánh tương tác đã chọn với Sa Thổ, tập trung đánh điểm hội tụ khi đàn tản và tụ. | A23, P34, P35 |
| M11 — Đạo Thần: tuyến thu cấm | Thu thập | Chương 15 • Diệt • B08 | Nền đài → cột cấm rạn → trạm neo. Chọn thứ tự gỡ ba nguồn liên kết thuộc công kích, khống chế và hồi phục. | A25, P39, P40 |
| M12 — Thất Nguyệt: vòng ngoại sơn | Thu thập | Chương 17 • mở Cửu Trọng Đạo Thần • B10 | Đường đá → sân khảo → cửa nghỉ. Mỗi ba chu kỳ thay một quy tắc đã cho xem trước. Chọn nhánh cấu hình phù hợp. | A28, P45, P46 |
| M13 — Phong Quyến: dấu bước chưa quên | Bí cảnh sáu phòng | Chương 03 • Ngưng Huyết hậu kỳ • B01 | Ba cột dấu, đường thẳng áp lực cao hoặc lối vòng hai đợt. Qua ba chặng trong 90 giây với độ ổn định còn trên 0. | A01, P05, hồ sơ C07 sau nhiệm vụ riêng |
| M14 — Hàm Sơn: lối sau kiếm thuyền | Bí cảnh sáu phòng | Chương 05 • Khai Trần • B02 | Đường tổ địa, hai lớp ấn hút lực và ba neo. Nguồn hút lực tác động mỗi 12 giây, cần ngắt đúng khe. | A03, P09, nhiệm vụ C21 |
| M15 — Thiên Môn: hỏa tầng hồi ức | Bí cảnh sáu phòng | Chương 10 và hồi ức Thiên Môn • Man Hồn • B04 | Hồi ức Thiên Môn gồm dấu hỏa thật và giả. Sống 75 giây trước hồi ảnh Hòa Phong, giữ ổn định hai neo. | A11, P18, nhánh cộng hưởng C21 |
| M16 — Đông Hoang: Bát Môn Tứ Quý | Bí cảnh sáu phòng | Chương 10 và hồi ức Đông Hoang • Man Hồn • B04 | Tám cửa và bốn mùa tổ chức thành sáu phòng. Đọc dấu mùa, cắt nguồn chu kỳ ở phòng Đông trong 90 giây. | A13, P22, P23 |
| M17 — Xích Hỏa: đường Lục Đạo Phong | Bí cảnh sáu phòng | Chương 11 và hồi ức khảo phong • Mệnh Cách • B05 | Sáu neo phong ấn. Đọc sơ đồ, ngắt ba lần theo dấu, giữ đúng thứ tự sáu neo để mở đường trong 90 giây. | A16, P26, P28, C23–C25 |
| M18 — Tây Hoàn: nhất bia nhất giới | Bí cảnh sáu phòng | Chương 12 • Mệnh Giới • B06 | Ba neo ý chí, một hồi ảnh phản chiếu kỹ năng. Mỗi đợt đồng hóa dài 10 giây. Giữ mức ổn định 65% đến mốc 90 giây. | A19, P29, P30, P32, C22 |
| M19 — Tang Tương: đối ảnh hai bờ | Bí cảnh sáu phòng | Chương 16 • Bất Khả Ngôn • B09 | Hai phía bầu trời, hai nguồn gây nhiễu và một nguồn sát thương thật. Cắt đúng hai liên kết, giữ một liên kết. | A27, P43, P44 |
| M20 — Cổ Táng: đạo tâm vạn tượng | Bí cảnh sáu phòng | Chương 17 và hoàn ba bài cảm ngộ • Cửu Trọng Đạo Thần • B10 | Chọn quy tắc trước lượt, hoàn phòng bảo vệ và phòng phá nguồn, đổi một hiệu ứng lấy một neo, rồi tự phối hợp ba cơ chế. | A30, P49, P50 |

Điều kiện chương, cảnh giới và lần vượt đầu đều được kiểm riêng. Hồi ức dùng cấu hình mượn có thể tái hiện tình tiết cao hơn, còn phần thưởng theo nhóm thấp nhất đủ điều kiện mở. Các mã A, C, P và G dẫn đến pháp khí, đồng hành, công pháp và trang bị trong các danh mục tương ứng.

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 13.7. Hai mươi bí cảnh và quy tắc kết toán

Trạng thái nguồn: Đặc tả thiết kế.

Hai mươi bí cảnh có tổng 120 phòng. Người chơi chọn đường, đọc manh mối, nghỉ, giải cơ chế rồi kết toán. Nguồn thưởng dùng chung theo nhóm hoạt động.

#### Lượt thưởng và tiến trình

| Nội dung | Quy tắc |
| --- | --- |
| Lượt lặp | 3 lượt thưởng mỗi ngày, tích tối đa 6 lượt cho toàn nhóm bí cảnh cá nhân. |
| Lần đầu | Quyền thưởng truyện một lần tách khỏi lượt lặp. Lần đầu mở bản vẽ hoặc quyền nghiên cứu. |
| Thắng | Trừ một lượt thưởng khi chốt thắng có thưởng. |
| Thua hoặc bỏ lượt | Giữ số lượt chưa quyết toán. Vật thu giữa lượt chỉ nằm trong kho tạm và không mang ra khi bỏ. |
| Luyện tập | Có chế độ luyện tập không thưởng. |
| Lượt đang đi | Tối đa một lượt giữ vật phẩm tạm trên một hành trình. Tiếp tục lượt dùng cùng cấu trúc sinh ngẫu nhiên và cùng bộ luật đã chốt. |
| Cửa mở khóa | Mỗi vật nghiên cứu có một đường vượt trước khi sở hữu chính vật đó. Đủ mục tiêu gốc rồi mới cấp bản vẽ. |

#### Hang Nguyệt Dực

#### Sáu phòng

| Phòng | Tên | Mục tiêu |
| --- | --- | --- |
| 1 | Rìa hang | Đọc dấu cánh và đường trăng |
| 2 | Rễ cây | Dọn lối, không tiêu hết lực |
| 3 | Khe trăng | Đường sáng dễ đọc cue / đường tối có điểm nghỉ |
| 4 | Hốc đá | Hồi sinh lực hoặc Man lực, chọn một |
| 5 | Bầy trong hang | Theo chu kỳ cánh che và lộ lõi |
| 6 | Lối ra | Kết toán một lần |

#### Mộng trận Cửu Phong

#### Sáu phòng

| Phòng | Tên | Mục tiêu |
| --- | --- | --- |
| 1 | Lời mời | Nhận thử luyện Hổ Tử |
| 2 | Ba dấu | Đọc đủ manh mối trước chọn |
| 3 | Thử dấu | Giữ neo trước / thử phá ảo trước |
| 4 | Đảo hướng | Giữ mục tiêu thật theo manh mối |
| 5 | Neo thực | Ổn định ba điểm |
| 6 | Tỉnh mộng | Hoàn sư môn, không cộng thiện cảm vô hạn |

#### Di tích Cửu Âm

#### Sáu phòng

| Phòng | Tên | Mục tiêu |
| --- | --- | --- |
| 1 | Vào địa | Chọn mục tiêu cần chứng |
| 2 | Điều kiện khế | Trả vật tư đã preview / tự vượt đoạn thêm |
| 3 | Đường cổ | Áp điều kiện đã chọn, không đổi lại để nhân thưởng |
| 4 | Áp lực | Giữ neo qua cổ linh |
| 5 | Chứng cứ | Nhận ghi chép, không lấy bản thể cổ linh |
| 6 | Ra ngoài | Chốt một receipt |

#### Đệ Ngũ Hồng Lô

#### Sáu phòng

| Phòng | Tên | Mục tiêu |
| --- | --- | --- |
| 1 | Ngoại lò | Đọc manh mối về cửa |
| 2 | Ba cửa | Một cửa. không nhận cả ba tuyến |
| 3 | Hồi ức | Đối chiếu chi tiết không thể biết |
| 4 | Chuẩn bị | Chọn một phương án ổn định |
| 5 | Giới lực | Giữ phạm vi, tránh nguồn giả |
| 6 | Kết chuỗi | Thưởng địa phương và quyền chương |

#### Tám bí cảnh và trình tự phòng

| Bí cảnh | Sáu chặng |
| --- | --- |
| Thiên Hàn Động | đọc dấu → chọn khe gió → ba trụ hàn → nghỉ → tâm hàn → kết toán. |
| Táng Cốt | đọc khế → chọn nhận/tự vượt → đường cốt → nghỉ → cửa cổ linh → vật được giao. |
| Di thể Chúc Cửu Âm | khảo ngoài → chọn khoang → giữ Man Văn → bảo quản → áp lực mạch → mẫu niêm phong. |
| Pháp bàn Tà tông | tìm nguồn → chọn ưu tiên → âm long → chuẩn bị → ba nguồn cộng minh → rời trận. |
| Thiên Bảo | chọn thời đoạn → hai đường gió → người cản → nghỉ → phong bạo → ký ức/tàn tích. |
| Oán Ngụy | dấu hắc hỏa → cam kết che chở → hỏa lưu → nghỉ → hai lối cuối → rời cùng đối tượng. |
| Đại Ngu | bia ngoài → hai lời giải → cấm nối → nghỉ → chứng trước điện → nhật ký. |
| Chứng Đạo | lớp ngoài → dấu cửa → lối giữa → hộ tống dấu → tự chứng → rời cây. |

#### Các bí cảnh M13–M20 và trình tự phòng

| Bí cảnh | Sáu chặng theo thứ tự |
| --- | --- |
| Phong Quyến: dấu bước chưa quên | Đọc ba cột dấu → Chọn lối thẳng hoặc vòng → Phá nhịp dồn lực của hồi ảnh → Hồi sinh lực hoặc Man lực → Giữ ổn định qua ba chặng trong 90 giây → Kết toán. |
| Hàm Sơn: lối sau kiếm thuyền | Đọc dấu thạch → Chọn lối sáng hoặc lối tối thêm cấm → Đổi mục tiêu qua hai lớp ấn → Kiểm mảnh ký ức → Giữ ba neo và ngắt lực hút → Rời tổ địa. |
| Thiên Môn: hỏa tầng hồi ức | Chọn góc nhìn hồi ức → Phân biệt hai dấu hỏa → Mở khe thoát nham → Giữ ký ức hoặc hồi lực → Sống 75 giây và ổn định hai neo → Thoát hồi ức. |
| Đông Hoang: Bát Môn Tứ Quý | Ghi tám dấu → Chọn cửa theo mùa → Đối phó hiệu ứng Xuân và Hạ → Chọn nghỉ hoặc duy trì hiệu ứng Thu → Cắt nguồn vòng mùa Đông trong 90 giây → Kết toán. |
| Xích Hỏa: đường Lục Đạo Phong | Đọc sơ đồ sáu neo → Chọn lối ổn định hoặc bảo toàn vật tư → Ngắt ba lần theo dấu → Khóa một neo phụ → Giữ tuần tự sáu neo trong 90 giây → Nhận dấu nghiên cứu. |
| Tây Hoàn: nhất bia nhất giới | Chọn bia → Đối chiếu hai lời chỉ dẫn → Đối phó hồi ảnh sao một kỹ năng → Giữ chứng cứ hoặc hồi sức → Giữ 65% ổn định đến mốc 90 giây → Kết toán. |
| Tang Tương: đối ảnh hai bờ | Quan sát hai phía bầu trời → Chọn neo ký ức → Nhận diện nguồn sát thương thật → Tắt lớp gây nhiễu → Cắt hai liên kết và giữ một liên kết → Kết toán. |
| Cổ Táng: đạo tâm vạn tượng | Chọn quy tắc → Bảo vệ mục tiêu → Phá nguồn → Đổi một hiệu ứng lấy một neo → Tự phối hợp ba cơ chế → Kết toán. |

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 13.8. Các trận, kẻ đối đầu và điều kiện thắng

Trạng thái nguồn: Đặc tả thiết kế.

Bên cạnh trận nhập môn Ô Sơn có 16 đối đầu nền và 24 khảo nghiệm khu vực. Mục tiêu có thể là bảo vệ, giữ neo, thoát truy kích, tháo cấm hoặc đánh bại nguồn gây áp lực.

#### 16 trận và khảo nghiệm cốt truyện

| Tên | Nơi gặp | Cơ chế | Cách xử lý |
| --- | --- | --- | --- |
| Hắc Sơn truy binh | Đường di dời Ô Sơn | Đòn lao 6s. đợt địch khóa lối 20s. bảo vệ đoàn người 60s. | Ngắt đòn trước khi lao. không bắt giết toàn bộ mới thắng. |
| Nguyệt Dực — bầy trong hang | Hang Nguyệt Dực | Cánh che trăng 8s. lộ lõi 4s. đòn diện 18s. | Để dành kỹ năng vào lúc lộ lõi. hồn thú chỉ được dùng theo luật skill. |
| Tất Đồ — hồi ức đối đầu | Đường di dời Ô Sơn | Man Văn gây áp lực. phản kích khi người chơi dồn hết tài nguyên. | Người chơi giữ tuyến hỗ trợ. thắng objective không tuyên bố thấp cảnh thắng bản thể. |
| Áp lực Hàm Sơn Xích | Hàm Sơn Xích | Thăng bằng 0–100. mỗi chặng đổi nhịp gió/ảo ảnh. | Chọn giữ nhịp, dừng hoặc tiêu khí huyết. có tự động rule preset. |
| Mộng trận Hổ Tử | Mộng trận Cửu Phong | Ba neo thật trong sáu dấu. phá sai khóa một kỹ năng 4s. | Quan sát ký hiệu đã học. suy luận trước khi kích tự động. |
| Vu thuật trận tuyến | Thiên Lam Bích Chướng | Luân phiên đánh gần, can thiệp tinh thần và triệu hiện tượng. | Chọn ưu tiên người thi thuật hoặc hộ vệ. đối thủ chính chống khóa cứng. |
| Áp lực Chúc Cửu Âm | Cửu Âm Giới | Hai lớp áp lực, một vùng nghỉ. chọn điều kiện che chở trước run. | Dùng tài nguyên khế ước đã công bố hoặc tuyến khó. không công thức pay-to-win. |
| Cửa Man Hồn | Tử Hải — Cửu Phong còn lại | Giữ ba thanh cân bằng. hoàn khối 26 chỉ trong attempt. | Đặt ngưỡng hồi phục. giữ Man Văn không đứt. |
| Kinh Nam Tử — hồi ức truy kích | Thần Nguyên Phế Địa — Xích Hỏa Tinh | Khóa thoát lúc áp chế 12s. hai cửa địa hình lần lượt mở. | Sống tới cửa thoát, phản ứng đúng nguồn tấn công. |
| Ách Thương — tranh quyền ý chí | Tây Hoàn Dị Địa — biển bia đá | Giữ ba bia neo, tránh chu kỳ đồng hóa. không có sinh lực để gõ đơn giản. | Chọn né/giữ/cắt liên hệ. năng lực đặc thù trong bộ chỉ số chốt lúc bắt đầu truyền thừa. |
| Cấm chế Đệ Ngũ Hồng Lô | Đệ Ngũ Hồng Lô | Ba cửa vào nguồn lực khác, chu kỳ nhiệt trộn ký ức. | Chọn đúng cửa theo manh mối trước. thất bại không đốt đồ độc bản. |
| Liên kết duyên sai lệch | Đệ Ngũ Chân Giới — lớp nhận thức | Ba dây nối về không gian/thời gian. một phản liên kết. | Cắt đúng nguồn thay vì spam damage vào chủ thể. |
| Cửa thăng linh | Chúng Linh Điện | Hai nhịp đối nhau. ổn thân không đủ nếu neo hồn vỡ. | Chọn cấu hình trước, tuân ngân sách sức mạnh một actor chính. |
| Đối diện ý chí vũ trụ | Tang Tương — hai phía bầu trời | Hai bản đồ phản ứng khác dấu. nguồn tấn công phải được xác nhận. | Bảo vệ neo bằng thứ tự kỹ năng hoặc giải cấm. |
| Chín lần cảm ngộ | Cổ Táng — Thất Nguyệt Tông | Mỗi lần loại bỏ một giả định sai về đòn, mục tiêu hoặc thắng lợi. | Trả lời bằng hành động trong trận sau khi đọc chứng cứ. luyện tập không mất đồ. |
| Chứng đạo cá nhân | Cửa Đạo Vô Nhai | Ba hồi: giữ ký ức, giữ mối liên hệ, tự chọn bước đi. | Không bắt thắng PvP hoặc phá tài sản người khác. |

#### 24 khảo nghiệm khu vực

| Khảo nghiệm | Mục tiêu |
| --- | --- |
| Kiểm lực An Đông | Phá khiên đúng nhịp. |
| Nối mạch Nhan Trì | Dựa vào manh mối để nối ba dấu. |
| Tử khí Phổ Khương | Di chuyển giữa hai lối luân phiên. |
| Hàn động | Giữ nhiệt. |
| Hoa viên | Bảo vệ ba chậu cây khỏi mộng nhiễu. |
| Hồng thạch | Mài, dò và mở mẫu. |
| Âm linh võ giả | Đối phó ba đòn liên hoàn. |
| Di thể Chúc Cửu Âm | Khảo khoang và mang chứng cứ ra ngoài. |
| Nam Trạch | Cầm cự đến cửa thoát. |
| Thiên Bảo | Vượt gió và nền rạn. |
| Âm long | Phá ba pháp bàn tạo nguồn. |
| Sa Thổ | Đọc lúc tản, tụ hoặc thương lượng. |
| Đàn Tinh Hải | Bảo vệ đoàn khảo sát. |
| Oán Ngụy | Giữ mục tiêu hộ tống sống sót. |
| Hồng Lô | Hộ hỏa. |
| Thánh Tinh Bào | Khảo tinh vị. |
| Bảo hồ lô | Xuất kiếm và thu ảnh. |
| Ảnh đối thủ Thất Nguyệt | Xử lý hồi ảnh học một kỹ năng. |
| Không Gian Tiên | Thao tác với neo. |
| Cửa ngoài Chứng Đạo | Vượt lớp cửa đầu. |
| Lớp giữa Chứng Đạo | Hộ tống dấu. |
| Lớp trong Chứng Đạo | Tự chứng. |
| Ba Mươi Ba Trời | Hoàn các cụm hồi ức. |
| Cửu Phong | Cùng giữ đường trước sóng và mộng nhiễu. |

Khảo nghiệm khu vực mặc định dùng mốc 90 giây và dấu báo trước ít nhất 1,5 giây, sau đó cân chỉnh theo từng trận. Những cuộc gặp nhân vật truyện có thời đoạn, hồi ức và điều kiện thắng riêng.

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 13.9. Bộ kỹ năng Man thuật và cấu hình chiến đấu

Trạng thái nguồn: Đặc tả thiết kế.

Cấu hình mở dần đến bốn kỹ năng chủ động, ba nội tại, một pháp khí kích hoạt, một đồng hành thường trực và một trợ chiến tạm. A là công kích, H là sinh lực tối đa và R là Man lực hoặc tài nguyên chiến đấu của thân đang dùng.

#### 24 kỹ năng nền

| Kỹ năng | Loại | Mở khóa | Thông số thiết kế |
| --- | --- | --- | --- |
| Điều khiển khí huyết | Chủ động | Chương 01 • Ngưng Huyết | 120% A. tốn 10 lực. hồi 6s. một mục tiêu. |
| Huyết tuyến vi tế | Nội tại | Chương 03 • Ngưng Huyết | Giảm 8% lực tiêu kỹ năng, không giảm yêu cầu cảnh giới. |
| Ô Huyết Trần | Chủ động | Chương 03 • Ngưng Huyết • hơn 50 huyết tuyến | Tốn 10% sinh lực hiện tại không thể tự giết. +20% A trong 6s. hồi 24s. |
| Trảm Tam Sát — sơ giải | Chủ động | Chương 03 • Ngưng Huyết • ít nhất 200 huyết tuyến và truyền thừa | 180% A. cắt một lớp hộ vệ 5s. hồi 15s. bản nâng cao dùng chung ability family. |
| Hỏa Man — Huyết Nguyệt | Chủ động | Chương 02 • Ngưng Huyết | 150% A + cháy 20% A mỗi giây 4s. hồi 10s. thời tiết game không buộc canh giờ đời thật. |
| Thí Linh — linh thú đã ngã | Chủ động | Chương 02 • Ngưng Huyết | Tiêu một corpseToken nguồn beast≤8s. đòn kế tiếp +40% A. hồi 18s. không có token thì bỏ qua. |
| Man Văn — quê nhà | Chủ động | Chương 05 • Khai Trần | Khiên 18% H trong 6s. hồi 24s. cùng nhóm giới hạn khiên hiện có. |
| Man Văn — người được giữ | Chủ động | Chương 05 • Khai Trần | Hồi 12% H và giảm đòn kế tiếp 15%. hồi 24s. |
| Phong Man — mượn gió | Chủ động | Chương 06 • Tế Cốt | Đòn 140% A, chậm 15% 4s. hồi 12s. đối thủ chính đổi slow thành breakDamage. |
| Tế Cốt — hộ thể | Nội tại | Chương 07 • Tế Cốt | Giảm sát thương vào 6%. không cộng thêm sao Cổ Thần hoặc tất cả mạch TN. |
| Tế Cốt hư giáp | Pháp khí | Chương 07 • Tế Cốt | Khiên 22% H trong 5s. hồi 30s. chiếm slot pháp khí kích hoạt. |
| Mộng trận — trợ chiến Hổ Tử | Trợ chiến | Chương 06 • Khai Trần | Hiện 3s. khóa một nguồn địch 2s. đối thủ chính chuyển sang gián đoạn. hồi 45s. |
| Man Hồn — hiện tượng | Chủ động | Chương 10 • Man Hồn | Đòn 200% A, tạo khiên 10% H. hồi 24s. |
| Mệnh Cách — nhận bản mệnh | Nội tại | Chương 11 • Mệnh Cách | Một trong hai: hồi phục nhận vào+8% hoặc sát thương mục tiêu có ấn+6%. |
| Mệnh Khuyết — bù phần thiếu | Chủ động | Chương 12 • Mệnh Khuyết | Giải một dehiệu ứng có lợi đã nhận diện trong journal. hồi 22s. |
| Mệnh Cung — chuyển thế | Chủ động | Chương 12 • Mệnh Cung | Đổi ưu tiên mục tiêu, hồi 15 lực, một lần mỗi 20s. |
| Mệnh Giới — giới lực | Chủ động | Chương 12 • Mệnh Giới | Vùng 6s: +8% sát thương, kháng gián đoạn một lần. hồi 30s. |
| Ách Thương — ảnh phân thân | Chủ động | Chương 12 • Mệnh Giới | 220% A. ổn định bia neo+15. hồi 35s. không thêm actor/idle/loot. |
| Tam Sát — trảm duyên | Chủ động | Chương 14 • Duyên | Ba event tổng 260% A, cắt một liên kết hỗ trợ 6s. hồi 30s. không xóa item thực. |
| Chưởng — nắm quy tắc | Nội tại | Chương 13 • Chưởng | Một tag đã nghiên cứu gây+6% sát thương. chỉ một tag/preset. |
| Sinh — vòng trở lại | Chủ động | Chương 15 • Sinh | Sau 5s hoàn 10% H đã mất, cap10%H. hồi 30s. không hồi sinh vô hạn. |
| Diệt — đoạn trường lực | Chủ động | Chương 15 • Diệt | 240% A + vô hiệu một vùng phụ 4s. hồi 30s. không xóa bản đồ chung. |
| Tu linh — Man thân | Nội tại | Chương 15 • Diệt | Một ngân sách sức mạnh: sinh lực+6% hoặc attack+3%. không cộng mỗi lớp thành bốn lần. |
| Đạo thần — cảm ngộ | Chủ động | Chương 17 • Cửu Trọng Đạo Thần | Một biến thể realm: 260% A hoặc khiên26%H. hồi32s. giá trị cần mô phỏng. |

- Một họ kỹ năng chỉ có một biến thể trang bị trong cấu hình. Trảm Tam Sát sơ giải và Tam Sát trảm duyên thuộc cùng họ.
- Điều kiện Hỏa Man theo đêm, trăng và thời tiết của lịch truyện hoặc phiên thử. Máy chủ cho xem trước điều kiện hoạt động.
- Hiệu ứng phát sinh tối đa một lớp kích hoạt mặc định. Phản đòn, pháp khí, skin và đồng hành có hồi nội bộ cùng giới hạn mục tiêu.
- Khi đối thủ miễn khống chế, hiệu ứng tương ứng chuyển sang phá thế theo cấu hình. Thanh phá thế mẫu có 100 đơn vị.
- Các lựa chọn kỹ năng, vai trò và chỉ số được chốt lúc bắt đầu trận. Chuyển cấu hình được thực hiện ngoài trận với hồi chiêu đang có.

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 13.10. Ba mươi tám hồ sơ đồng hành và quan hệ

Trạng thái nguồn: Đặc tả thiết kế.

Đồng hành có thể xuất hiện trong cảnh truyện, trợ chiến ngắn hoặc chiếm ô thường trực bằng hồi ảnh. Mỗi hồ sơ chỉ được chọn một vai trò trong cấu hình.

#### Chế độ và điều kiện

| Nội dung | Quy tắc |
| --- | --- |
| Trợ giúp cốt truyện | Chỉ xuất hiện tại cảnh và thời đoạn phù hợp. |
| Trợ chiến hồi ảnh | Hiện trong 3 giây, dùng một hỗ trợ rồi rời. Hồi gọi 45 giây. Nội tại chỉ có tác dụng trong thời gian hiện thân, trừ hiệu ứng có thời lượng ghi rõ. |
| Đồng hành thường trực | Chiếm một ô cùng nhân vật chính. Đòn thường mẫu 0,12 A mỗi 2,5 giây và một kỹ năng theo hồi chiêu của hồ sơ. |
| Tin cậy | Ba nhiệm vụ lần lượt cho 15, 25 và 30 điểm. Mốc 40 mở trợ chiến, mốc 70 mở thường trực nếu hồ sơ cho phép. |
| Chi phí mở quyền | 4 dấu khảo chứng và 2 U đúng nhóm tiến trình, sau điều kiện truyện và nhiệm vụ. |
| Quan hệ đã làm | Nhật ký dùng lại chứng cứ nhiệm vụ đã hoàn. Bổ sung bài phối hợp khi còn thiếu. |
| Nghỉ chơi | Tin cậy được giữ trong hồ sơ. |
| Khảo nghiệm tự chứng | Luật phòng quyết định có được trợ giúp. Khi bị khóa, cả gọi hỗ trợ và nội tại liên quan đều ngừng áp dụng. |
| Giới hạn hiệu quả | Mục tiêu cân bằng là đóng góp 10–25% hoặc giá trị hồi và phòng tương đương. Kỹ năng phụ chỉ kích hoạt một lớp hiệu ứng. Khống chế đối thủ miễn nhiễm chuyển thành 10 phá thế trên thanh 100 theo luật hồ sơ. |

#### Tám đồng hành theo cốt truyện

| Tên | Mốc | Cách mở | Chức năng |
| --- | --- | --- | --- |
| Tiểu Hồng | Chương 01 | Cùng đường trong hồi ức. nhánh đồng hành người chơi là cách chuyển thể, không nhiều bản cùng Tiểu Hồng. | Hỗ trợ phát hiện một điểm thảo dược trong hoạt động đã chọn. không tự chạy một farm song song. |
| Ngốc Mao Hạc | Chương 11 | Gặp theo chương. cấp quyền đồng hành qua nhiệm vụ cá nhân chuyển thể. | Một màn biến hóa đánh lạc hướng hữu hạn trong trận. không trộm ví người chơi khác. |
| Hổ Tử | Chương 06 | Quan hệ sư môn và bài mộng trận hoàn thành. | Dùng Mộng trận — trợ chiến Hổ Tử. chiếm một ô trợ chiến tạm. |
| Xích Hỏa Hầu | Chương 11 | Hoàn nhánh lời hứa/giải vây thuộc Xích Hỏa. | Gợi lối qua một cấm chế đã gặp. chỉ xuất hiện trong nội dung thích hợp. |
| Oán Ngụy | Tuyến Hồng Lô | Hồ sơ bổ sung qua hành trình hộ tống. | Giữ vai trò hộ tống và bảo vệ theo cảnh. Hình ngựa đen, hai đầu rồng, hắc hỏa. |
| Minh Long | Tuyến Nam Trạch | Mở theo Vũ Huyên và tình tiết tương ứng. | Vai trò hỗ trợ theo cảnh. Thông số chiến đấu chi tiết chưa có trong tài liệu đã đọc. |
| Độc phong mang mật | Nghiên cứu Phong Thần Mật | Theo nguồn vật liệu và công việc nghiên cứu. | Vai trò cùng nguồn vật liệu. Thông số chiến đấu chi tiết chưa có trong tài liệu đã đọc. |
| Nhị sư huynh | Cửu Phong | Hoa viên và nhiệm vụ sư môn. | Hỗ trợ công việc đồng môn theo hồ sơ. Thông số chiến đấu chi tiết chưa có trong tài liệu đã đọc. |

#### Ba mươi hồ sơ hồi ảnh và hỗ trợ

| Mã và tên | Mốc mở | Vai trò | Ba nhiệm vụ | Kỹ năng | Nội tại |
| --- | --- | --- | --- | --- | --- |
| C01 Mặc Tang | B01 • Ô Sơn • chương 01 | Cốt truyện hoặc hồi ảnh | Kiểm thuốc → giữ khí huyết → bảo vệ đường về | Hồi 4% H và 8 R. Hồi 24 giây. | Giảm 2% R tiêu bởi kỹ năng. |
| C02 Lôi Thần | B01 • Ô Sơn • chương 03 | Hồi ảnh bằng hữu | Chia đồ → giữ sườn đường → hoàn lời hẹn | Gây 0,6 A và 8 phá thế. Hồi 18 giây. | Tăng 2% sát thương đòn thường của chủ. |
| C03 Bắc Lăng | B01 • Chương 03 • Ngưng Huyết hậu kỳ | Hồi ảnh xạ thủ | Đọc dấu bia tập → giữ đường bắn → bắn nguồn cản | Gây 0,7 A lên nguồn đang niệm. Hồi 20 giây. | Chính xác +2 điểm phần trăm trong giới hạn chung. |
| C04 Trần Hân | B01 • Ô Sơn • chương 03 | Hồi ảnh bộ lạc | Chia dược → chọn vật cần cứu → đưa mẫu về | Tạo khiên 5% H trong 6 giây. Hồi 24 giây. | Tăng 2% hiệu quả hồi phục nhận. |
| C05 Ô Lạp | B01 • Chương 03 • đã xem biến cố | Hồi ảnh | Đọc dấu tên → đối chiếu lời kể → giữ kỷ vật | Gây 0,5 A, làm chậm 10% trong 3 giây. Hồi 20 giây. | Né +1 điểm phần trăm. |
| C06 Sơn Ngân | B01 • Chương 03 • chứng cứ phản bội | Chỉ hồi ảnh | Theo dấu → đối chiếu hai lời kể → chọn đường thoát | Lộ nguồn ẩn 4 giây và gây 0,4 A. Hồi 25 giây. | Giảm 2% sát thương bẫy nhận. |
| C07 Diệp Vọng | B01 • Chương 03 • vượt Phong Quyến | Hồi ảnh hoặc khảo nghiệm | Đi đủ một chặng → tìm nguyên nhân thất bại → luận bàn có điểm dừng | Giảm 15 áp lực, hoặc tạo khiên 4% H nếu trận không có áp lực. Hồi 25 giây. | Phòng ngự +2%. |
| C08 Hàn Phỉ Tử | B02 • Hàm Sơn • chương 05 | Hồi ảnh hoặc khảo nghiệm | Nghe ba lời kể Hàm Sơn → giữ chuẩn bị → vượt thử đã hẹn | Gây 0,65 A lên mục tiêu có ấn. Hồi 22 giây. | Sát thương lên khiên +3%. |
| C09 Tử Xa | B02 • Cửu Phong • chương 06 | Cốt truyện hoặc hồi ảnh | Làm việc chân núi → báo tin đúng người → giữ thệ | Ngắt một niệm hoặc gây 10 phá thế. Hồi 25 giây. | Kháng gián đoạn +3 điểm phần trăm. |
| C10 Thiên Tà Tử | B02 • Chương 06 • phép thử sư môn | Hồi ảnh hoặc khảo nghiệm | Tự nhìn → giữ một quy tắc → bảo vệ đồng môn | Giải một trạng thái đã nhận diện, tạo khiên 3% H. Hồi 30 giây. | Hiệu quả khiên +2%. |
| C11 Đại sư huynh | B04 • Chương 10 • ký ức Cửu Phong | Hồi ảnh | Nhận dấu nguy hiểm → thay nhau đỡ → tìm dấu đồng môn | Giảm 25% sát thương đòn kế trong 4 giây. Hồi 28 giây. | Sinh lực +2%. |
| C12 Bạch Linh | B01 • Chương 03 • nhật ký riêng | Chỉ hồi ảnh | Theo dấu tuyết → đối chiếu lời chưa chắc → giữ ký ức | Xóa một nguồn gây nhiễu manh mối hoặc giải một trạng thái đã nhận diện. Hồi 28 giây. | Giảm 2% sát thương ảo ảnh nhận. |
| C13 Bạch Tố | B04 • Chương 10 • đúng thời đoạn | Cốt truyện hoặc hồi ảnh theo thời đoạn | Nhận người trước mặt → đối chiếu hai ký ức → giúp Cửu Phong | Tạo khiên 5% H cho nguồn cần bảo vệ. Hồi 26 giây. | Tăng 2% hồi phục nhận trong trận. |
| C14 Phương Thương Lan | B04 • Tử Hải • chương 10 | Hồi ảnh | Tìm khoảng yên → tìm nơi về → giữ lời không đòi đáp | Hồi 3% H, giảm sát thương nhận 4% trong 4 giây. Hồi 26 giây. | Kháng suy hồn +3 điểm phần trăm. |
| C15 Vũ Huyên | B04 • Chương 10 • Nam Trạch | Hồi ảnh | Theo Minh Long → vượt truy kích → chứng thân phận | Dời dấu nguy hiểm sang một neo hợp lệ. Nếu thiếu neo, tạo khiên 4% H. Hồi 28 giây. | Kháng chậm +3 điểm phần trăm. |
| C16 Hứa Tuệ | B07 • Tinh Hải • chương 13 | Cốt truyện hoặc hồi ảnh | Nhận ra một điều → cùng hoàn việc → giữ lời trước chuyến đi | Kéo dài một dấu của chủ thêm 1 giây, tối đa 6 giây, gây 0,45 A. Hồi 25 giây. | Chính xác +1 điểm phần trăm. |
| C17 Nam Cung Ngân | B03 • Chương 08 • ngoại lộ Vu Thành | Hồi ảnh | Bảo vệ người yếu trong hồi ức → đáp lời cần trả → giữ khế giúp đỡ | Tạo khiên 6% H cho đối tượng được bảo vệ. Hồi 28 giây. | Giảm 2% sát thương vào mục tiêu nhiệm vụ. |
| C18 Trạch Long Thân | B03 • Chương 08 • khế Âm linh | Hồi ảnh hoặc khảo nghiệm | Đọc điều kiện → luận ba đòn → giữ khế | Gây 0,6 A và 10 phá thế. Hồi 24 giây. | Phòng ngự +2%. |
| C19 Ly Hỏa | B03 • Chương 08 • ngoại lộ Vu Thành | Hồi ảnh hoặc khảo nghiệm | Xét giá khế → hiểu giới hạn → bảo vệ đường ra | Gây 0,45 A và 0,05 A mỗi giây trong 4 giây. Hồi 24 giây. | Kháng Hỏa +2 điểm phần trăm. |
| C20 Kỷ Vân Hải | B04 • Chương 10 • chứng thực hồ sơ | Chỉ hồi ảnh | Ghi nguồn → phân biệt chủ thể và ảnh → chốt ký ức | Gây 0,5 A và suy giảm một hiệu ứng có lợi cấp nhẹ trong 3 giây. Hồi 26 giây. | Kháng suy yếu +3 điểm phần trăm. |
| C21 Hòa Phong | B02 mở hồ sơ / B04 chiến đấu đầy đủ • Hàm Sơn mở hồ sơ, Thiên Môn mở vai trò đầy đủ | Chỉ hồi ảnh | Khảo hang Hàm Sơn → đối chiếu lời kể → hiểu nguy cơ đoạt quyền | Gây 0,65 A Hỏa, hồi 22 giây. Cấu hình ở nhóm B02 chuẩn hóa còn 0,35 A. | Giảm 2% chi phí kỹ năng Hỏa. |
| C22 Chu Khang | B06 • Chương 12 • nhất bia nhất giới | Hồi ảnh | Nghe luật bia → chứng một thất bại → vượt khảo | Tăng 12 ổn định neo hoặc hoàn 8 R khi trận thiếu neo. Hồi 26 giây. | Kháng gián đoạn +2 điểm phần trăm. |
| C23 Điền Lâm | B05 • Chương 11 • Lục Đạo Phong | Hồi ảnh khảo sát | Nhận hẹn khảo sát → đọc sáu phong → chọn lúc rút | Tạo khiên 4% H, gây 0,35 A. Hồi 26 giây. | Kháng độc +2 điểm phần trăm. |
| C24 Long Lệ | B05 • Chương 11 • Lục Đạo Phong | Hồi ảnh khảo sát | Đối chiếu đoàn khảo sát → giữ một cửa → ghi kết luận | Giải một phong ấn được phép, hoặc gây 0,5 A khi thiếu phong. Hồi 28 giây. | Phòng ngự +2%. |
| C25 Tôn Côn | B05 • Chương 11 • Lục Đạo Phong | Hồi ảnh khảo sát | Kiểm vật tư → phân biệt độc và phù → rút lui | Gây 0,3 A và 0,06 A mỗi giây trong 4 giây. Hồi 26 giây. | Kháng độc +3 điểm phần trăm. |
| C26 Tiền Thần | B04 • Chương 10 • hồi ức Tà tông | Hồi ảnh | Làm việc sau núi → tìm lối tránh → báo tin | Giảm 20% R tiêu của kỹ năng kế, tối đa 10 R. Hồi 25 giây. | Giảm 2% thời gian gián đoạn nhận. |
| C27 Thiên Linh lão giả | B08 • Chương 15 • Chúng Linh | Hồi ảnh hoặc khảo nghiệm | Xem hai chu kỳ → giữ thân và hồn → chứng giới hạn | Ổn định hai neo thêm 8 mỗi neo, hoặc tạo khiên 5% H. Hồi 30 giây. | Kháng suy hồn +3 điểm phần trăm. |
| C28 Cổ Thái | B10 • Cổ Táng • chương 17 | Hồi ảnh hoặc khảo nghiệm | Hiểu luật trận → tự thử → Chứng Đạo | Tạo khiên 5% H khi mục tiêu đổi quy tắc. Hồi 28 giây. | Sát thương phá thế +2%. |
| C29 Đạo Hàn | B10 • Chương 17 • Chứng Đạo | Hồi ảnh hoặc khảo nghiệm | Giúp có giới hạn → đến nơi tự đi → trả quyền | Gỡ một nguồn khống chế phụ trong 4 giây. Hồi 30 giây. | Sinh lực +2%. |
| C30 Tô Minh — Hồi ảnh chứng đạo | B10 • Hoàn chương 18 | Chỉ hồi ảnh | Xem chứng tích → chọn ba bài đã hiểu → tự vượt bằng cấu hình của mình | Gây 0,7 A và 8 phá thế. Hồi 30 giây. | Một loại sát thương được chủ chọn tăng 2%. |

#### 16 tuyến quan hệ và ba nhiệm vụ

| Nhân vật | Ba chủ điểm nhiệm vụ |
| --- | --- |
| Mặc Tang | kho thuốc → khí huyết → đường về |
| Lôi Thần | chia đồ → đường núi → lời hẹn |
| Diệp Vọng | áp lực → thất bại → luận bàn |
| Hàn Phỉ Tử | ba lối Hàm Sơn → chuẩn bị → giữ lời |
| Thiên Tà Tử | tự nhìn → giữ quy tắc → giúp đồng môn |
| Đại sư huynh | dấu nguy hiểm → thay nhau đỡ → tìm dấu đồng môn |
| Nhị sư huynh | mầm cây → đêm trong vườn → sửa vườn |
| Hổ Tử | dấu mộng → phá ảo → giữ phong |
| Tử Xa | chân núi → báo tin → nghe đúng người |
| Bạch Linh | dấu tuyết → điều chưa gọi tên → hồi ức |
| Bạch Tố | người trước mặt → hai ký ức → giúp Cửu Phong |
| Phương Thương Lan | khoảng yên → nơi về → lời không đòi đáp |
| Vũ Huyên | Minh Long → truy kích → thân phận đúng chương |
| Hứa Tuệ | nhận ra → cùng làm → lời trước đi |
| Cổ Thái | luật trận → tầng 15 → Chứng Đạo |
| Đạo Hàn | giúp có giới hạn → tự đi → hoàn thử. |

Bạch Linh và Bạch Tố có danh tính và quan hệ riêng. Nam Cung Ngân dùng tên đối chiếu Nan Gong Hen, Trạch Long Thân dùng Ze Long Shen, Ly Hỏa dùng Li Huo, Kỷ Vân Hải dùng Ji Yun Hai, Hòa Phong dùng He Feng, Chu Khang dùng Zhou Kang, Điền Lâm dùng Tian Lin, Long Lệ dùng Long Li, Tôn Côn dùng Sun Kun và Tiền Thần dùng Qian Chen. Tên Việt của Trạch Long Thân còn cần chốt bản dịch.

Sơn Ngân, Hòa Phong và Kỷ Vân Hải giữ vai trò hồi ảnh theo sự kiện đã chứng. Bản thể các nhân vật và tình cảm của Tô Minh tiếp tục theo cốt truyện. Quan hệ tài khoản giữa người chơi, gồm bạn bè, chặn và hôn nhân, vẫn dùng hồ sơ tài khoản.

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 13.11. Pháp khí, bậc thành thạo và nguồn thu thập

Trạng thái nguồn: Đặc tả thiết kế.

Danh mục có 30 pháp khí A01–A30 cùng bảy hồ sơ pháp khí và bảo vật theo cốt truyện. Pháp khí kích hoạt chiếm một ô. A, H và R dùng chỉ số của thân hiện tại tại thời điểm bắt đầu trận.

#### Bảy hồ sơ theo cốt truyện

| Hồ sơ | Vai trò và hình thức |
| --- | --- |
| Hàm Sơn Chung | Quyền phỏng hiện, có hình chuông và dấu nhận diện riêng. |
| Ngũ Phương Ấn | Ấn cùng trường tác động năm hướng. |
| Thánh Tinh Bào | Trang bị ô áo, tinh vị hiển thị thành lớp riêng. |
| Bảo hồ lô | Hồ lô và hiệu ứng xuất kiếm, thu ảnh. |
| Trường thương Life Inequity Spear | Giữ tên đối chiếu đến khi chốt tên Việt và cảnh trao. |
| Phong thủy la bàn | Dụng cụ định vị và khảo nghiệm. |
| Không Gian Tiên | Roi hoặc sợi không gian đỏ, dùng theo thời đoạn. |

#### Chi phí học và nâng pháp khí

| Gói / bậc | Điều kiện và chi phí | Hiệu quả |
| --- | --- | --- |
| T1 | 6 dấu khảo chứng + 12 vật tư + 2 U, cùng nhóm vùng. | Mở Hiểu dụng sau thử nguồn. |
| T2 | 10 dấu khảo chứng + 24 vật tư + 4 U, cùng nhóm vùng. | Mở Hiểu dụng sau thử nguồn. |
| T3 | 16 dấu khảo chứng + 48 vật tư + 8 U, cùng nhóm vùng. | Mở Hiểu dụng sau thử nguồn. |
| Điều khiển | Thêm 12 vật tư + 1 U. | Giảm 10% R tiêu của pháp khí. |
| Hợp dụng | Thêm 8 dấu khảo chứng + 24 vật tư + 3 U. | Chọn giảm 10% hồi chiêu hoặc tăng 10% hiệu quả. |

U là số tiền tham chiếu theo nhóm vùng, quy định trong bảng kinh tế Cầu Ma. Lần vượt đầu mở bản vẽ. Những vật mở ở nhóm thấp nhưng liên quan hồi ức cao vẫn cần đủ mốc truyện. Các biểu hiện cùng bản thể bảo vật dùng chung danh tính để kiểm ô trang bị.

#### 30 pháp khí A01–A30

| Mã và tên | Nguồn thiết kế | Nhóm / gói | Mở bản vẽ | Hiệu ứng đầy đủ |
| --- | --- | --- | --- | --- |
| A01 Phong Quyến Trấn Bộ Bài | Pháp khí khảo luyện | B01/T1 | M13 | Trong khảo nghiệm tăng 20 ổn định. Ở ngoài khảo nghiệm tạo khiên 10% H trong 6 giây. Hao 18 R, hồi 30 giây. |
| A02 Ô Sơn Hộ Huyết Cốt Phiến | Pháp khí khảo luyện | B01/T1 | Thử luyện và đường trở về và bài điều khiển khí huyết | Trong 8 giây giảm 30% chi phí sinh lực của một kỹ năng tự tiêu sinh lực, tối đa giảm 5% H. Hao 15 R, hồi 28 giây. |
| A03 Kiếm Thuyền — phù hiệu phỏng hiện | Phỏng hiện, chi tiết nguồn cần chốt | B02/T2 | M14 | Gây 0,9 A theo hàng, tối đa ba mục tiêu. Hao 24 R, hồi 32 giây. |
| A04 Hắc Viêm Tụ Hỏa Trản | Pháp khí khảo luyện | B01/T1 | M02 | Gây 1,3 A Hỏa và 0,08 A mỗi giây trong 4 giây. Hao 22 R, hồi 28 giây. |
| A05 Thanh Đồng Kiếm Phôi | Pháp khí khảo luyện | B02/T1 | bài rèn/thử tại Hàm Sơn | Gây 1,5 A và phá 10% khiên còn lại, phần phá tối đa 0,3 A. Hao 22 R, hồi 28 giây. |
| A06 Nam Thần Tịnh Vũ Bình | Pháp khí khảo luyện | B02/T1 | M03 | Hồi 8% H, giảm 30% thời lượng áp lực ướt còn lại nếu có. Hao 25 R, hồi 34 giây. |
| A07 Man Văn Định Hình Kính | Pháp khí khảo luyện | B02/T2 | Khai Trần và bài giữ Man Văn | Tạo khiên 12% H và bảo vệ một dấu của bản thân trước lần giải đầu trong 6 giây. Hao 28 R, hồi 35 giây. |
| A08 Dạ Lệnh — chiến bài phỏng hiện | Phỏng hiện, chi tiết nguồn cần chốt | B03/T1 | hồi ức Thiên Lam | Bảo vệ mục tiêu nhiệm vụ gần nhất, giảm 12% sát thương nhận trong 6 giây. Khi thiếu mục tiêu nhiệm vụ, giảm 8% cho chủ. Hao 24 R, hồi 32 giây. |
| A09 Thiên Lam Trấn Tuyến Kỳ | Pháp khí khảo luyện | B03/T2 | M04 | Tạo vùng 6 giây, chủ nhận khiên 8% H, mục tiêu cần bảo vệ kháng một lần gián đoạn. Hao 30 R, hồi 36 giây. |
| A10 Thiết Phiến trong hồng thạch — phỏng hiện | Phỏng hiện, chi tiết nguồn cần chốt | B03/T2 | khảo hồng thạch/Vu Thành | Gây 1,2 A lên tối đa ba mục tiêu, làm chậm 10% trong 3 giây. Đối thủ miễn chậm nhận 10 phá thế. Hao 28 R, hồi 32 giây. |
| A11 Hỏa Tầng Hồi Ảnh Luân | Pháp khí khảo luyện | B04/T2 | M15 | Chặn một đợt sát thương Hỏa môi trường tối đa 12% H, phản kích 1,0 A vào nguồn hợp lệ. Hao 30 R, hồi 36 giây. |
| A12 Đông Hoang Chung — phỏng hiện | Phỏng hiện, chi tiết nguồn cần chốt | B04/T3 | M06 và hồi ức chương 610 đã mở | Sóng chuông gây 1,4 A và 15 phá thế lên tối đa ba mục tiêu. Hao 35 R, hồi 40 giây. |
| A13 Tứ Quý Luân Bàn | Pháp khí khảo luyện | B04/T2 | M16 | Chọn một mùa trước trận. Xuân hồi 8% H, Hạ gây 1,8 A, Thu hoàn 20 R, Đông tạo khiên 12% H. Hao 25 R và hồi 36 giây cho mọi lựa chọn. |
| A14 Huyết Chú Hồng Hoàn — phỏng hiện | Phỏng hiện từ vật trong truyện | B04/T3 | hồi ức chương 661 và bài dấu nguyền | Đòn mở 1,0 A, đặt dấu 6 giây. Ba đòn hợp lệ của chủ cộng thêm 0,25 A mỗi đòn, tối đa 0,75 A. Hao 32 R, hồi 38 giây. |
| A15 Thảo Kết Hồn Ngẫu — phỏng hiện | Phỏng hiện từ vật trong truyện | B04/T3 | cùng hồi ức chương 661, bài nối dấu riêng | Nối một nguồn hỗ trợ của địch trong 5 giây, chặn một lần kích hoạt được phép rồi gây 0,8 A. Hao 30 R, hồi 36 giây. |
| A16 Lục Phong Định Trục | Pháp khí khảo luyện | B05/T2 | M17 | Ngắt một chu kỳ phong ấn và tạo khiên 10% H. Khi thiếu phong, gây 10 phá thế và 1,0 A. Hao 30 R, hồi 34 giây. |
| A17 Lam Thạch Dưỡng Thân Hạch | Pháp khí khảo luyện | B05/T1 | M07 | Hồi 2% H mỗi giây trong 4 giây. Hao 28 R, hồi 32 giây. |
| A18 Giám Huyết Châu — mẫu khảo chứng | Phỏng hiện, chi tiết nguồn cần chốt | B05/T2 | hồi ức chương 788 và bài nhận diện | Lộ một mục tiêu giả trong phiên thử 4 giây và tăng đòn kế thêm 0,6 A. Hao 25 R, hồi 32 giây. |
| A19 Bia Ảnh Thủ Tâm Thạch | Pháp khí khảo luyện | B06/T2 | M18 | Tăng 8 ổn định cho mỗi neo trong ba neo, hoặc tạo khiên 11% H ngoài khảo nghiệm. Hao 30 R, hồi 36 giây. |
| A20 Phân Ý Hồi Lưu Thạch Bản | Pháp khí khảo luyện | B06/T2 | M08 | Đổi ưu tiên mục tiêu một lần, hoàn 10 R, tăng 8% phá thế trong 4 giây. Hao 22 R, hồi 30 giây. |
| A21 Cửu Kiếm Hợp Hạp — bài phỏng hiện | Phỏng hiện, chi tiết nguồn cần chốt | B06/T3 | hồi ức Cửu Kiếm (Nine Swords) chương 797 và thử nguồn kiếm | Chín lần đánh, mỗi lần 0,22 A, tổng 1,98 A, giới hạn ba mục tiêu. Hao 36 R, hồi 40 giây. |
| A22 Hắc Mặc Dẫn Lộ Ngọc | Pháp khí khảo luyện | B07/T1 | M09 | Tạo khiên 8% H cho mục tiêu nhiệm vụ, tăng 8% sát thương lên kẻ chặn đường trong 6 giây. Hao 28 R, hồi 34 giây. |
| A23 Tinh Hải Hộ Hỏa Giáp Phiến | Pháp khí khảo luyện | B07/T2 | M10 và hồi ức Hồng Lô | Hấp thụ sát thương Hỏa tối đa 14% H trong 5 giây. Khi thiếu Hỏa, tạo khiên 9% H. Hao 32 R, hồi 36 giây. |
| A24 Ngọc Giản Tinh Đồ — phỏng hiện | Phỏng hiện từ vật trong truyện | B07/T2 | hồi ức chương 1031 và đối chiếu đường Hồng Lô | Xác định một nguồn ẩn, giảm 10% sát thương từ nguồn đó trong 6 giây và gây 0,8 A. Hao 28 R, hồi 35 giây. |
| A25 Hoang Đỉnh — phỏng hiện | Phỏng hiện, chi tiết nguồn cần chốt | B08/T3 | M11, Chúng Linh và hồi ức chương 1208 | Tạo khiên 15% H. Khi khiên vỡ hoặc hết 5 giây, phát một xung kích 1,0 A. Hao 40 R, hồi 42 giây. |
| A26 Đoạn Ý Mộc Kiếm — phỏng hiện | Phỏng hiện từ vật trong truyện | B08/T3 | hồi ức chương 1227–1228 và khảo ý chí | Gây 2,2 A và cắt một liên kết hỗ trợ trong 4 giây. Hao 40 R, hồi 42 giây. |
| A27 Tang Tương Đối Chiếu Kính | Pháp khí khảo luyện | B09/T2 | M19 | Giảm 20% sát thương đòn kế, phản 0,9 A vào đúng nguồn. Hao 34 R, hồi 38 giây. |
| A28 Thất Nguyệt Định Tắc Xích | Pháp khí khảo luyện | B10/T2 | M12 và thử Thất Nguyệt | Khóa một quy tắc đã nghiên cứu và chọn trước trong 6 giây. Kháng một lần gián đoạn và tăng 10% phá thế. Hao 34 R, hồi 38 giây. |
| A29 Minh Kiếm — phỏng hiện Đế Thiên | Phỏng hiện từ vật trong truyện | B10/T3 | Cổ Táng và chín lần hiểu đạo và hồi ức Minh Kiếm (Abyss Sword) chương 591/680 | Gây 2,3 A lên một mục tiêu, xóa một khiên nhỏ tối đa 0,3 A. Hao 40 R, hồi 42 giây. |
| A30 Vạn Tượng Quy Chân Đăng | Pháp khí khảo luyện | B10/T3 | M20 | Chọn trước trận một trong hai hướng. Tăng 20 ổn định neo và tạo khiên 10% H, hoặc gây 2,0 A lên nguồn quy tắc. Hao 38 R, hồi 40 giây. |

Giám Huyết Châu, Cửu Kiếm Hợp Hạp, Dạ Lệnh, Thiết Phiến, Đông Hoang Chung, Kiếm Thuyền và Hoang Đỉnh có điểm neo truyện đã ghi trong nguồn, đồng thời còn các chi tiết tên hoặc cảnh sử dụng cần đối chiếu. Thông số hiệu ứng trong bảng là thiết kế chuyển thể. Đoạn Ý Mộc Kiếm lưu tên đối chiếu End of Wills Sword và mô tả kiếm gỗ tím.

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 13.12. Năm mươi công pháp nghiên cứu và cách phối hợp

Trạng thái nguồn: Đặc tả thiết kế.

Công pháp là những thiên nghiên cứu của phân thân về khí huyết, Man Văn, mộng trận, Tu Mệnh, cấm chế và cảm ngộ. Một công pháp chính cùng tối đa hai phụ được đưa vào cấu hình sau khi mở ô.

#### Cách học và lên bậc

| Bậc | Chi phí cùng nhóm tiến trình | Quyền nhận |
| --- | --- | --- |
| Bậc 1 | Hoàn nhiệm vụ nguồn, 2 dấu khảo chứng, 8 vật tư và 1 U. | Nội tại của sách. |
| Bậc 2 | 3 dấu khảo chứng, 12 vật tư, 2 U và chứng nhận dùng cơ chế ba lần trong luyện tập. | Biến thể kỹ năng của sách. |
| Bậc 3 | 5 dấu khảo chứng, 20 vật tư, 3 U và thử tương ứng. | Chọn giảm 10% R tiêu hoặc giảm 5% hồi chiêu cho biến thể. |

Công pháp phụ nhận 50% nội tại định lượng, còn biến thể chủ động cần công pháp chính và một trong bốn ô chủ động. Mỗi họ chỉ có một sách hoạt động. Sách cất trong thư viện chỉ ghi quyền đã học.

#### Trần nội tại cộng từ ba công pháp

| Chỉ số | Trần |
| --- | --- |
| Công kích | +8% |
| Sinh lực | +10% |
| Phòng ngự | +10% |
| R tối đa | +12% |
| Giảm hao R | 12% |
| Giảm hồi chiêu | Theo trần chung của chiến đấu |

Đổi lựa chọn ngoài trận sau khi kết toán tiến trình. Hoàn 100% điểm lĩnh hội của nhánh được trả theo chính sách, còn vật liệu học đã tiêu và quyền nhận thưởng truyện được giữ đúng nguồn. Hiệu ứng có điều kiện có thời lượng và hồi nội bộ riêng.

#### 50 công pháp đầy đủ

| Mã và tên | Điều kiện học | Họ cơ chế | Nội tại bậc 1 | Biến thể bậc 2 |
| --- | --- | --- | --- | --- |
| P01 Huyết Tuyến Vi Tức | B01. chương 01/M01 | `blood_control` | Giảm 4% chi phí kỹ năng khí huyết. | Điều khiển khí huyết sau giữ lực đủ 2 giây gây 1,35 A và hao thêm 2 R. Điều kiện giữ lực cần được thực hiện. |
| P02 Hỏa Man Tụ Diễm Thiên | B01. M02+truyền thừa Hỏa | `fire_man` | Tăng 3 điểm phần trăm kháng Hỏa. | Hỏa Man giảm 10% sát thương bộc phát để kéo dài sát thương duy trì thêm 1 giây. Giới hạn một cộng dồn. |
| P03 Huyết Nguyệt Dẫn Hỏa Lục | B01. M02+điều kiện trăng trong lịch truyện | `fire_man` | Tăng 4% sát thương Hỏa đúng môi trường. | Hỏa Man lan 25% sát thương duy trì sang một mục tiêu có dấu, tối đa hai mục tiêu. Hồi chiêu tăng 2 giây. |
| P04 Thối Tán Dược Lý Sơ Biên | B01. M01+Thanh Trần Tán | `herb_quenching` | Giảm 4% thời gian mẻ dược mới. | Mở biến thể Thanh Trần hỗ trợ liều tương thích ở mức 22%, phí công thức tăng 10%. Chỉ tác động lên mẻ được bắt đầu với công pháp này. |
| P05 Phong Quyến Trụ Tâm Quyết | B01. M13 | `pressure_control` | Giảm 4% lượng ổn định mất do áp lực. | Kỹ năng phòng hộ giảm 10% giá trị khiên để nhận một lần miễn đẩy lùi trong 4 giây. |
| P06 Khai Trần Dẫn Lực Biên | B02. M03+Khai Trần | `revealing_control` | Tăng 6% Man lực tối đa. | Thi triển kỹ năng khí huyết chủ khi R còn ít nhất 80% thêm 8 phá thế, hồi nội bộ 18 giây. |
| P07 Quê Nhà Man Văn Lục | B02. Man Văn đã chọn | `berserker_mark` | Tăng 4% hiệu quả khiên. | Man Văn quê nhà giữ được khiên đến hết hạn thì hoàn 5 R. Khiên vỡ sớm không hoàn. |
| P08 Nhân Duyên Man Văn Lục | B02. Man Văn chứng cứ về người | `berserker_mark` | Tăng 4% lượng hồi phục nhận vào. | Man Văn người được giữ chuyển 3% H phần hồi phục thành khiên 4% H trong 5 giây. |
| P09 Hàm Sơn Phá Chướng Lục | B02. M14 | `pressure_break` | Tăng 6% sát thương lên khiên. | Một đòn khí huyết chuyển 0,15 A sát thương thành 8 phá thế. |
| P10 Phong Man Hành Khí Thiên | B02. chương 06+truyền thừa Phong Man | `wind_man` | Tăng 4 điểm phần trăm kháng làm chậm. | Phong Man mượn gió giảm độ chậm 5 điểm phần trăm để giảm hao lực 5 R. Đối thủ miễn chậm theo luật chuyển phá thế. |
| P11 Tế Cốt Hộ Mạch Chú | B03. M04+Tế Cốt | `bone_refinement` | Tăng 5% phòng ngự. | Tế Cốt hộ thể tạo khiên 3% H khi đỡ đúng báo hiệu đòn nặng, tối đa một lần mỗi 20 giây. |
| P12 Vu Trận Quan Tức Lục | B03. M04 | `formation_analysis` | Tăng 4 điểm phần trăm kháng gián đoạn. | Đòn ngắt hợp lệ thêm 6 phá thế và giảm 10% sát thương của chính đòn đó. Hồi nội bộ 15 giây. |
| P13 Cửu Âm Khế Linh Biên | B03. M05+khế Cửu Âm | `covenant_control` | Tăng 4% sát thương lên đối tượng nhiệm vụ của địch. | Giữ khế đã ký trong lượt nhận khiên 5% H khi vào đối thủ chính, một lần trong lượt. |
| P14 Âm Địa Bảo Tâm Quyết | B03. M05 | `yin_survival` | Tăng 5 điểm phần trăm kháng suy hồn. | Lần giải trạng thái đã nhận diện chuyển phần sát thương thành hoàn 6 R. Hồi nội bộ 20 giây. |
| P15 Thí Linh Dư Tức Lục | B03. M05+Thí Linh — linh thú đã ngã | `soul_consumption` | Giảm 6% chi phí Thí Linh. | Dấu hồn thú đã ngã dùng cho Thí Linh tồn tại thêm 2 giây. Chỉ lấy từ thú hợp lệ trong cùng trận. |
| P16 Mộng Trận Quan Dấu Biên | B02. chương 06+mộng trận | `dream_formation` | Tăng 4% sát thương lên nguồn ảo ảnh. | Đọc đúng ba manh mối trước trận để đánh dấu một nguồn, đòn đầu vào nguồn thêm 0,2 A. |
| P17 Thủ Mộng Định Neo Quyết | B02. chương 06 | `dream_formation` | Tăng 5% lượng ổn định neo nhận được. | Kỹ năng khiên đổi 2% H thành giữ một neo khỏi bị đổi chủ trong 3 giây, áp dụng trong mộng trận. |
| P18 Thiên Môn Hỏa Tức Biên | B04. M15 | `fire_memory` | Tăng 4 điểm phần trăm kháng Hỏa. | Một kỹ năng Hỏa bậc hai đổi 20% sát thương lấy hộ Hỏa 4 giây. Hệ số hộ Hỏa cần cấu hình. Nếu trùng cơ chế họ fire_man, chỉ chọn một biến thể. |
| P19 Man Hồn Tam Hợp Thiên | B04. Man Hồn | `berserker_soul` | Tăng 5% sinh lực. | Man Hồn hiện tượng gây 1,8 A và tạo khiên 12% H. |
| P20 Tử Hải Bất Tán Lục | B04. M06 | `sea_anchor` | Tăng 4 điểm phần trăm kháng đẩy lùi. | Khi neo dưới 25% ổn định, đòn phòng hộ kế thêm khiên 3% H. Hồi nội bộ 25 giây. |
| P21 Cửu Phong Giữ Lời Biên | B04. M06+quan hệ sư môn | `promise_memory` | Tăng 4% sát thương lên kẻ đang đánh đối tượng cần giữ. | Hộ vệ đúng mục tiêu làm kỹ năng kế có thông số “8 R efficiency”, hồi nội bộ 24 giây. Cách tính thông số này còn cần chốt. |
| P22 Bát Môn Biện Vị Lục | B04. M16 | `eight_gates` | Tăng 3 điểm phần trăm chính xác. | Sau đổi mục tiêu đúng manh mối, một đòn thêm 0,2 A. Hồi nội bộ 18 giây. |
| P23 Tứ Quý Luân Tức Thiên | B04. M16 | `seasonal_cycle` | Giảm 4% thời gian chịu sát thương duy trì. | Chọn một mùa trước trận. Xuân tăng 4% hiệu quả hồi, Hạ tăng 4% sát thương duy trì, Thu tăng 4 điểm phần trăm kháng hút lực, Đông tăng 4% khiên. |
| P24 Lam Thạch Luyện Thân Ký | B05. M07 | `native_body` | Tăng 5% phòng ngự. | Sau ba đòn nhận vào hợp lệ tạo khiên 2% H. Hồi nội bộ 20 giây. Đòn tự gây không tích điều kiện. |
| P25 Mệnh Cách Tự Chứng Thiên | B05. Mệnh Cách+nút Tu Mệnh | `life_matrix` | Tăng 2 điểm phần trăm cho một nhánh đã có của Mệnh Cách. | Chứng đúng nguồn dấu cho 8 phá thế, một lần mỗi 30 giây. |
| P26 Lục Phong Giải Kết Lục | B05. M17 | `six_seals` | Tăng 5% hiệu quả phá phong ấn. | Gỡ đúng một phong hoàn 6 R. Hồi nội bộ 20 giây. |
| P27 Hư Ảnh Thôn Nạp Biên | B05. M07+hồ sơ truyền thừa đã chứng | `hollow_shadows` | Tăng 4% sát thương lên bóng được triệu hồi. | Xóa một ảnh được phép tạo khiên 3% H trong 4 giây. Hồi nội bộ 24 giây. |
| P28 Phế Địa Giữ Nguồn Quyết | B05. M17 | `scarce_resource` | Giảm 4% chi phí khi Man lực dưới 30%. | Đòn thường đầu sau lúc cạn R hoàn 8 R. Hồi nội bộ 20 giây. |
| P29 Mệnh Giới Lập Neo Thiên | B06. M18+Mệnh Giới | `life_realm` | Tăng 4% sát thương giới lực. | Mệnh Giới giới lực kéo dài thêm 1 giây, hồi chiêu tăng 4 giây. Một vùng hoạt động theo họ. |
| P30 Ách Thương Thủ Ý Biên | B06. M18 | `ecang_will` | Tăng 5 điểm phần trăm kháng đồng hóa trong khảo nghiệm. | Ách Thương ảnh phân thân giảm 10% sát thương để tăng thêm 5 ổn định neo. |
| P31 Bi Hải Chứng Tích Lục | B06. M08 | `evidence_steles` | Tăng 4% sát thương lên nguồn đã được kiểm chứng. | Nhận diện đúng nguồn trước trận mở một lần giải hiệu ứng cụ thể. Hồi 30 giây. |
| P32 Nhất Bia Nhất Giới Thiên | B06. M18 | `evidence_steles` | Tăng 5% hiệu quả ổn định neo. | Lần đầu mất một neo trong trận, giữ tối thiểu một đơn vị trong 2 giây. |
| P33 Hắc Mặc Hành Giới Lục | B07. M09 | `route_guard` | Tăng 5 điểm phần trăm kháng làm chậm. | Hộ tống đúng đường giảm 8% sát thương lên mục tiêu nhiệm vụ trong 4 giây. Hồi 25 giây. |
| P34 Sa Hải Tản Tụ Biên | B07. M10 | `dispersed_targets` | Tăng 3% sát thương diện rộng khi đánh tối đa ba mục tiêu. | Một kỹ năng diện rộng chuyển 0,2 A từ mục tiêu chính sang mục tiêu phụ, trong số đòn và mục tiêu đã quy định. |
| P35 Tinh Hải Phân Lưu Quyết | B07. M10 | `field_routing` | Tăng 4 điểm phần trăm kháng hút lực. | Một đòn phá nguồn trường lực hoàn 8 R. Hồi nội bộ 24 giây. |
| P36 Tam Sát Trảm Liên Thiên | B07. Duyên+Tam Sát trảm duyên | `tam_sat` | Tăng 4% sát thương lên nguồn liên kết. | Tam Sát trảm duyên giữ tổng 2,6 A, cắt liên kết thêm 1 giây và hồi chiêu tăng 4 giây. |
| P37 Sinh Tức Hồi Hoàn Lục | B07. Sinh | `life_return` | Tăng 4% lượng hồi phục nhận vào. | Sinh vòng trở lại có trần hồi 11% H, hồi chiêu tăng 3 giây. |
| P38 Diệt Niệm Đoạn Trường Thiên | B08. Diệt | `death_field` | Tăng 4% sát thương lên cấu trúc triệu hồi. | Diệt đoạn trường lực vô hiệu nguồn thêm 1 giây, sát thương giảm 0,2 A. |
| P39 Chưởng Tắc Tự Định Biên | B08. M11 | `rule_grasp` | Tăng 4% sát thương theo loại quy tắc đã chọn. | Lần đầu địch đổi quy tắc, hiệu chỉnh ưu tiên một đòn với thao tác không tốn phí. Giữ cấu hình và hồi chiêu đã chốt. |
| P40 Man Thân Đồng Quy Ký | B08. M11+tu linh | `berserker_body` | Chọn tăng 5% sinh lực hoặc 2,5% công kích. | Dùng chung lựa chọn của Tu linh Man thân. Đánh đúng báo hiệu giảm 5% sát thương đòn kế trong 4 giây. Hồi nội bộ 20 giây. |
| P41 Chúng Linh Đối Chiếu Lục | B08. Chúng Linh | `spirit_comparison` | Tăng 5 điểm phần trăm kháng suy hồn. | Sau hai chứng cứ, làm lộ một nguồn giả trong khảo nghiệm. Kỹ năng hỗ trợ hồi 30 giây. |
| P42 Thăng Linh Giữ Hồn Thiên | B08. thăng linh bản địa đã mở | `ascension_anchor` | Tăng 5% hiệu quả ổn hồn nhận được. | Trong khảo nghiệm, chuyển 20% khiên vật lý thành neo hồn. Ở ngoài khảo nghiệm dùng hiệu quả gốc. |
| P43 Hiên Cảnh Chiếu Trường Biên | B09. Hiên+M19 có quyền khảo nghiệm | `sublime_field` | Tăng 4 điểm phần trăm kháng sát thương trường lực. | Đặt một vùng hẹp giảm 6% sát thương trường lực trong 6 giây. Hồi 30 giây, cùng nhóm hiệu ứng lấy mức thích hợp theo trần. |
| P44 Bất Khả Ngôn Phản Chiếu Lục | B09. M19+Bất Khả Ngôn | `inexpressible_mirror` | Tăng 4% sát thương lên nguồn đã chứng. | Cắt đúng liên kết giả hoàn 10 R. Hồi nội bộ 28 giây. |
| P45 Đạo Thần Định Ý Thiên | B10. M12+trọng đầu | `dao_intention` | Tăng 5% phá thế. | Chọn nhánh sát thương hoặc khiên của Đạo thần cảm ngộ trước trận, tăng 8% hiệu quả nhánh đó, hao thêm 4 R. |
| P46 Thất Nguyệt Quan Trận Lục | B10. M12+trận 15 | `seven_moons` | Tăng 5 điểm phần trăm kháng niệm phản chiếu. | Khi hồi ảnh đối thủ sao một kỹ năng, sát thương lần thi triển bản sao giảm 10% trong 6 giây. Hồi nội bộ 30 giây, chỉ áp dụng đối thủ được quy định. |
| P47 Chứng Đạo Ngoại Viên Thiên | B10. lớp ngoài Chứng Đạo | `dao_tree` | Tăng 4% hiệu quả bảo vệ mục tiêu nhiệm vụ. | Hỗ trợ đúng lớp ngoài Chứng Đạo nhận khiên 3% H. Hiệu ứng ngừng tại lớp trong tự chứng. |
| P48 Chứng Đạo Tự Hành Lục | B10. lớp trong Chứng Đạo | `dao_tree` | Giảm 4% chi phí khi luật phòng cấm trợ chiến. | Hoàn một giai đoạn khi luật cấm trợ chiến thì chặn một gián đoạn trong 2 giây. |
| P49 Cửu Trọng Cảm Ngộ Biên | B10. M20+ba bài | `nine_understandings` | Tăng 3 điểm phần trăm chính xác. | Chọn điều kiện đã chứng gồm đánh nguồn, giữ neo hoặc phá ảo. Khi đúng điều kiện, nhận thêm 0,2 A hoặc khiên 2% H theo lựa chọn. Hồi nội bộ 20 giây. |
| P50 Quy Chân Tự Quyết Thiên | B10. M20 và trọng cuối đã chứng | `self_determination` | Giảm 4% sát thương từ quy tắc đã nhận diện. | Chọn trước mục tiêu của chiêu khảo chứng. Đánh nguồn 2,0 A hoặc bảo vệ bằng khiên 12% H trong 6 giây. Hao 35 R, hồi 36 giây. |

Thối Tán Dược Lý Sơ Biên là công pháp sản xuất. Bậc 1 giảm 4% thời gian đơn mới. Bậc 2 mở Thanh Trần hỗ trợ 22% với phụ phí 10% nếu công thức cơ sở đang ở mức 20%. Bậc 3 chọn giảm thời gian tổng lên 6% hoặc giảm phụ phí của biến thể xuống 5%. Mẻ đã bắt đầu giữ thông số lúc đặt.

Cửu Phong Giữ Lời Biên còn một thông số “8 R efficiency” chưa có phép tính rõ trong nguồn. Giá trị hộ Hỏa của Thiên Môn Hỏa Tức Biên và giới hạn giảm hồi chiêu chung cũng cần cấu hình chạy thực để chốt.

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 13.13. Chín mươi tư trang bị Cầu Ma

Trạng thái nguồn: Đặc tả thiết kế.

Có 16 món cơ bản và tinh chế, sáu bộ đủ tám vị trí cùng 30 món lẻ G01–G30. Người chơi dùng tám vị trí vũ khí, áo, đầu, hộ tay, đai, giày, nhẫn và ngọc bội.

#### Ngân sách chỉ số theo vị trí

| Vị trí | Chỉ số gốc |
| --- | --- |
| Vũ khí | 1,00 GB |
| Áo | 0,55 GD + 0,25 GH |
| Đầu | 0,25 GD + 0,15 GH |
| Hộ tay | 0,15 GB + 0,20 GD |
| Đai | 0,25 GH + 0,10 GR |
| Giày | 0,20 GD + 0,10 GH |
| Nhẫn | 0,20 GB + 0,15 GR |
| Ngọc bội | 0,20 GH + 0,15 GD |

GB, GD, GH và GR lần lượt là ngân sách công kích, phòng ngự, sinh lực và Man lực gốc của nhóm tiến trình. Cường hóa tăng phần chỉ số gốc. Hiệu ứng có điều kiện dùng hệ số và hồi nội bộ riêng.

#### 16 món cơ bản và tinh chế

| Trang bị | Vị trí | Trần cường hóa | Nhận diện |
| --- | --- | --- | --- |
| Cốt đao tập luyện | Vũ khí | +5 | lưỡi xương mờ, chuôi gỗ buộc da |
| Cốt đao tập luyện — bản tinh chế | Vũ khí | +10 | lưỡi xương mờ, chuôi gỗ buộc da. giữ mẫu nhưng vật liệu chắc hơn, vết khắc hoàn thiện |
| Áo vải Ô Sơn | Áo | +5 | vải xanh xám thô, vá gọn, đai dây |
| Áo vải Ô Sơn — bản tinh chế | Áo | +10 | vải xanh xám thô, vá gọn, đai dây. giữ mẫu nhưng vật liệu chắc hơn, vết khắc hoàn thiện |
| Băng trán vải | Đầu | +5 | vải sẫm, nút thắt lệch, không kim quan |
| Băng trán vải — bản tinh chế | Đầu | +10 | vải sẫm, nút thắt lệch, không kim quan. giữ mẫu nhưng vật liệu chắc hơn, vết khắc hoàn thiện |
| Hộ cổ tay da | Hộ tay | +5 | da nâu cũ, đường khâu rõ |
| Hộ cổ tay da — bản tinh chế | Hộ tay | +10 | da nâu cũ, đường khâu rõ. giữ mẫu nhưng vật liệu chắc hơn, vết khắc hoàn thiện |
| Đai đựng dược | Đai | +5 | đai vải với hai túi thuốc nhỏ |
| Đai đựng dược — bản tinh chế | Đai | +10 | đai vải với hai túi thuốc nhỏ. giữ mẫu nhưng vật liệu chắc hơn, vết khắc hoàn thiện |
| Giày đi núi | Giày | +5 | da mềm tối, đế bện chắc |
| Giày đi núi — bản tinh chế | Giày | +10 | da mềm tối, đế bện chắc. giữ mẫu nhưng vật liệu chắc hơn, vết khắc hoàn thiện |
| Vòng tay xương | Nhẫn | +5 | vòng xương đơn, lỗ xỏ dây |
| Vòng tay xương — bản tinh chế | Nhẫn | +10 | vòng xương đơn, lỗ xỏ dây. giữ mẫu nhưng vật liệu chắc hơn, vết khắc hoàn thiện |
| Mảnh khắc hộ thân | Ngọc bội | +5 | mảnh đá dẹt với vết khắc chưa thành Man Văn |
| Mảnh khắc hộ thân — bản tinh chế | Ngọc bội | +10 | mảnh đá dẹt với vết khắc chưa thành Man Văn. giữ mẫu nhưng vật liệu chắc hơn, vết khắc hoàn thiện |

#### Sáu bộ trang bị

| Bộ | Hai món | Bốn món | Sáu món | Trần |
| --- | --- | --- | --- | --- |
| Y phục luyện hàn | +3% chỉ số theo vai trò | +3% chỉ số phụ | Đỡ đúng dấu báo tạo khiên 6% H, hồi nội bộ 20 giây. | +10 |
| Hành trang chiến tuyến | +3% chỉ số theo vai trò | +3% chỉ số phụ | Chặn đòn vào mục tiêu bảo vệ hoàn 5 R, hồi nội bộ 12 giây. | +12 |
| Hành trang khảo cứu Cửu Âm | +3% chỉ số theo vai trò | +3% chỉ số phụ | Giải đúng dấu tăng 8% sát thương đòn kế, hồi nội bộ 18 giây. | +14 |
| Hành trang phế địa | +3% chỉ số theo vai trò | +3% chỉ số phụ | Sau bị gián đoạn, giảm 20% thời gian gián đoạn kế tiếp trong 10 giây. Hồi nội bộ 20 giây. | +15 |
| Y phục du hành tinh hải | +3% chỉ số theo vai trò | +3% chỉ số phụ | Đánh nguồn trường lực hoàn 6 R, hồi nội bộ 15 giây. | +18 |
| Pháp y khảo nghiệm Cổ Táng | +3% chỉ số theo vai trò | +3% chỉ số phụ | Đổi quy tắc mục tiêu tăng 8% phá thế trong 4 giây. Hồi nội bộ 20 giây. | +20 |

#### 48 định nghĩa trong sáu bộ

| Bộ | Vị trí | Dạng vật |
| --- | --- | --- |
| Y phục luyện hàn | Vũ khí | Đao ngắn lưỡi xám |
| Y phục luyện hàn | Áo | Áo dày cổ kín |
| Y phục luyện hàn | Đầu | Băng đầu |
| Y phục luyện hàn | Hộ tay | Hộ tay da |
| Y phục luyện hàn | Đai | Túi giữ nhiệt |
| Y phục luyện hàn | Giày | Giày đế bện |
| Y phục luyện hàn | Nhẫn | Vòng cốt |
| Y phục luyện hàn | Ngọc bội | Đá trắng có rãnh |
| Hành trang chiến tuyến | Vũ khí | Thương thực dụng |
| Hành trang chiến tuyến | Áo | Giáp miếng |
| Hành trang chiến tuyến | Đầu | Mũ vải |
| Hành trang chiến tuyến | Hộ tay | Hộ tay tấm đồng |
| Hành trang chiến tuyến | Đai | Đai ngăn vật tư |
| Hành trang chiến tuyến | Giày | Giày bọc chân |
| Hành trang chiến tuyến | Nhẫn | Vòng đồng trơn |
| Hành trang chiến tuyến | Ngọc bội | Ký hiệu tuyến |
| Hành trang khảo cứu Cửu Âm | Vũ khí | Cốt kiếm dẹt |
| Hành trang khảo cứu Cửu Âm | Áo | Áo nhiều túi |
| Hành trang khảo cứu Cửu Âm | Đầu | Kẹp đá |
| Hành trang khảo cứu Cửu Âm | Hộ tay | Hộ tay ống bọc |
| Hành trang khảo cứu Cửu Âm | Đai | Đai niêm mẫu |
| Hành trang khảo cứu Cửu Âm | Giày | Giày da đen |
| Hành trang khảo cứu Cửu Âm | Nhẫn | Vòng vân ngà |
| Hành trang khảo cứu Cửu Âm | Ngọc bội | Khế phiến |
| Hành trang phế địa | Vũ khí | Vũ khí sắt mẻ đã sửa |
| Hành trang phế địa | Áo | Áo bọc vai |
| Hành trang phế địa | Đầu | Vải quấn bụi |
| Hành trang phế địa | Hộ tay | Hộ tay lam thạch |
| Hành trang phế địa | Đai | Đai cuộn dây |
| Hành trang phế địa | Giày | Giày gót gia cố |
| Hành trang phế địa | Nhẫn | Vòng thạch lam |
| Hành trang phế địa | Ngọc bội | Túi hạt đá |
| Y phục du hành tinh hải | Vũ khí | Lưỡi thẳng |
| Y phục du hành tinh hải | Áo | Áo gọn di chuyển |
| Y phục du hành tinh hải | Đầu | Trâm đôi |
| Y phục du hành tinh hải | Hộ tay | Hộ tay rãnh dẫn |
| Y phục du hành tinh hải | Đai | Đai khóa neo |
| Y phục du hành tinh hải | Giày | Giày cổ thấp |
| Y phục du hành tinh hải | Nhẫn | Hai vòng gắn thành một món |
| Y phục du hành tinh hải | Ngọc bội | Ba hạt đá chung dây |
| Pháp y khảo nghiệm Cổ Táng | Vũ khí | Kiếm đường nét gọn |
| Pháp y khảo nghiệm Cổ Táng | Áo | Áo nếp đứng |
| Pháp y khảo nghiệm Cổ Táng | Đầu | Trâm đá |
| Pháp y khảo nghiệm Cổ Táng | Hộ tay | Hộ tay vuông mảnh |
| Pháp y khảo nghiệm Cổ Táng | Đai | Đai khuy phẳng |
| Pháp y khảo nghiệm Cổ Táng | Giày | Giày vải da |
| Pháp y khảo nghiệm Cổ Táng | Nhẫn | Vòng khuyết một nét |
| Pháp y khảo nghiệm Cổ Táng | Ngọc bội | Dấu quy tắc rời |

#### 30 món G01–G30

| Mã và tên | Vị trí | Nhóm | Nguồn bản vẽ | Hiệu ứng | Nhận diện |
| --- | --- | --- | --- | --- | --- |
| G01 Nam Thần Vũ Tỏa | Vũ khí | B02 | M03 | Tăng 3% sát thương lên mục tiêu mang dấu ướt. | Cốt đao cong ngắn, rãnh thoát mưa |
| G02 Hàm Sơn Bộ Hành Ngoa | Giày | B02 | M14 | Tăng 3 điểm phần trăm kháng chậm. | Giày da đế bện và cọc bám nhỏ |
| G03 Thiên Hàn Noãn Mạch Đai | Đai | B02 | Thiên Hàn Động | Giảm 4% chi phí Man lực ở môi trường hàn. | Đai vải ngà, hai ống giữ nhiệt |
| G04 An Đông Thạch Văn Trâm | Đầu | B02 | An Đông | Tăng 2 điểm phần trăm chính xác. | Trâm đá dẹt giữ tóc |
| G05 Man Văn Hộ Ấn Bội | Ngọc bội | B02 | Khai Trần và bài Man Văn | Lần đầu khiên Man Văn vỡ, tạo khiên bằng 2% sinh lực tối đa. Hồi nội bộ 30 giây. | Thạch bội có khe đặt dấu |
| G06 Khảo Dược Tế Tác Hoàn | Nhẫn | B02 | M03 | Tăng 3% Man lực tối đa. | Vòng đồng ba gờ nhỏ |
| G07 Thiên Lam Trụ Tuyến Giáp | Áo | B03 | M04 | Giảm 3% sát thương lên đối tượng đang được chủ nhân bảo vệ. | Giáp da và tấm đồng trên áo màu đất |
| G08 Nhan Trì Dẫn Cốt Uyển | Hộ tay | B03 | Nhan Trì | Tăng 3% sát thương phá thế. | Hộ tay cốt, dây nâu đỏ |
| G09 Cửu Âm Giữ Khế Quan | Đầu | B03 | M05 | Tăng 3 điểm phần trăm kháng suy hồn. | Băng đầu mực có phiến khắc khế |
| G10 Vu Thành Niêm Mẫu Đai | Đai | B03 | Vu Thành, khu hồng thạch | Giảm 3% thời gian chịu sát thương duy trì. | Đai túi mẫu gốm có nắp |
| G11 Trấn Bộ Cốt Nhận | Vũ khí | B03 | Thử Âm linh | Sau khi đỡ đúng báo hiệu, đòn kế được thêm 5 điểm phá thế. Hồi nội bộ 18 giây. | Đao ngắn bản rộng |
| G12 Táng Cốt Hồi Lộ Ngoa | Giày | B03 | Táng Cốt | Tăng 3 điểm phần trăm kháng đẩy lùi. | Giày da trắng xám, bọc chân ngà |
| G13 Tử Hải Neo Phong Bội | Ngọc bội | B04 | M06 | Tăng 3% lượng ổn định neo nhận được. | Đá neo có dây biển, mép xước |
| G14 Cửu Phong Thủ Dạ Y | Áo | B04 | Cửu Phong | Tăng 3% sinh lực theo ngân sách trang bị. | Áo mực nhẹ có lớp ấm |
| G15 Đông Hoang Chuyển Mùa Uyển | Hộ tay | B04 | M16 | Giảm 3% thời gian duy trì hiệu ứng bất lợi theo mùa. | Hộ tay bốn miếng gỗ khác vân |
| G16 Nam Trạch Hành Ảnh Hoàn | Nhẫn | B04 | Nam Trạch | Tăng 3 điểm phần trăm kháng chậm. | Vòng ngọc tối có khe khuyết |
| G17 Man Hồn Tụ Tượng Quan | Đầu | B04 | Man Hồn | Hoàn 2 Man lực khi dùng Man Hồn – hiện tượng, tối đa một lần mỗi 24 giây. Lượng hoàn giới hạn bởi chi phí đã trả. | Vành cốt thưa và hồn ảnh rời |
| G18 Thương Hải Đoạn Lưu Nhận | Vũ khí | B04 | M06 | Tăng 3% sát thương lên nguồn trường lực. | Lưỡi đá xám bạc, chuôi buộc sợi |
| G19 Xích Hỏa Lam Tích Giáp | Áo | B05 | M07 | Tăng 3% phòng ngự. | Áo gia cố lam thạch ở vai, khuỷu |
| G20 Phế Địa Tiết Lực Đai | Đai | B05 | M07 | Giảm 3% chi phí khi Man lực dưới 25%. | Đai vải bụi đỏ và hai túi nhỏ |
| G21 Lục Phong Phân Kết Uyển | Hộ tay | B05 | M17 | Tăng 3% hiệu quả phá phong ấn. | Hộ tay sáu khuy khác sắc |
| G22 Tây Hoàn Hộ Ý Bội | Ngọc bội | B05 | Vành ngoài Tây Hoàn, trước Mệnh Giới | Tăng 3 điểm phần trăm kháng hỗn loạn. | Bia đá nhỏ gãy một cạnh |
| G23 Cấm Lộ Phá Ngưng Thương | Vũ khí | B05 | M17 | Sau ngắt niệm hợp lệ, đòn kế cộng 0,1 B sát thương thô cố định, hồi nội bộ 20 giây. B là ký hiệu chưa được định nghĩa rõ trong tài liệu. | Thương sắt ngắn, mũi ba cạnh, rãnh phong |
| G24 Xích Hỏa Tàng Nhiệt Ngoa | Giày | B05 | M07 | Giảm 3% sát thương Hỏa từ môi trường. | Giày da tối có tấm lam che mu |
| G25 Hắc Mặc Hộ Hàng Đai | Đai | B07 | M09 | Tăng 3% hiệu quả khiên cho mục tiêu nhiệm vụ. | Đai tám mắt giữ thùng niêm |
| G26 Tinh Hải Phân Quang Trâm | Đầu | B07 | M10 | Tăng 2 điểm phần trăm chính xác. | Trâm đá đen, hai tấm phản quang mờ |
| G27 Hồng Lô Tị Diễm Y | Áo | B07 | Đệ Ngũ Hồng Lô | Tăng 3 điểm phần trăm kháng Hỏa. | Áo mực mép đỏ tro, tấm chịu nhiệt |
| G28 Du Tinh Định Hướng Ngoa | Giày | B07 | M09 | Tăng 3 điểm phần trăm kháng cưỡng chế di chuyển. | Giày đá và da, cổ thấp, đai đứng |
| G29 Tinh Hải Thủ Mạch Hoàn | Nhẫn | B07 | M10 | Hoàn 5 Man lực khi bị hút lực lần đầu, hồi nội bộ 30 giây. | Vòng xám rãnh sóng, điểm ngọc xanh |
| G30 Ngoại Lò Giữ Neo Bội | Ngọc bội | B07 | Đệ Ngũ Hồng Lô | Tăng 3% thời gian khiên của chủ nhân, tối đa thêm 0,3 giây. | Ba đá nối thành một bộ bội |

Bản vẽ mở bằng lần vượt đầu của nguồn tương ứng. Chế tạo món thường cần 3 dấu khảo chứng, 16 vật tư và 3 U cùng nhóm, thời gian 20 phút. G05, G11, G17, G23 và G29 cần 4 dấu, 24 vật tư và 4 U. Người chơi chọn sẵn món chế tạo. Đồ khóa khi trang bị, vật liệu theo trạng thái nguồn, đồ từ hồi ức có ràng buộc riêng.

#### Trần cường hóa các món G

| Nhóm | Trần |
| --- | --- |
| B02 | +10 |
| B03 | +12 |
| B04 | +14 |
| B05 | +15 |
| B07 | +18 |

Ba mươi món G là trang bị lẻ. Khi thay món thuộc bộ, số món và mốc hiệu ứng bộ được tính lại. Các nhãn phẩm chất là Tinh chế, Hiếm và Đặc tuyển. Chỉ số cụ thể cho mốc hai món và bốn món của từng bộ, cùng biến B của G23, cần cấu hình chi tiết để chốt.

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 13.14. Kinh tế, thu thập, dược và nơi trú

Trạng thái nguồn: Đặc tả thiết kế.

Tiền và vật tư có phạm vi theo thế giới và nhóm vùng. Thạch tệ dùng ở đầu hành trình, tinh thạch dùng theo tuyến tinh không. Điểm lĩnh hội là tiến độ nghiên cứu.

#### Mười hai tài nguyên và vật phẩm nền

| Tên | Vai trò |
| --- | --- |
| Thạch tệ Cầu Ma | Đơn vị trao đổi đầu Man tộc, sổ riêng với ví Tiên Nghịch. |
| Tinh thạch Cầu Ma | Tài nguyên/trao đổi giai đoạn tinh không. không tỷ giá tự động với thạch tệ. |
| Lô thảo dược đã giám định | Gộp nguyên liệu về UI. tên lô là ký hiệu game, không tên dược liệu tác giả. |
| Khoáng liệu bản địa | Trừu tượng sản xuất của game, không giả làm kỳ vật nguyên tác. |
| Vật liệu từ chuyến săn | Chi tiết thịt/da/xương theo loài đã khai báo, không rơi từ tất cả nhân vật. |
| Ô Long Tiên | Nhận qua điều kiện mưa tại tuyến hái dược. giữ nguồn sinh cảnh. |
| Thanh Trần Tán | Hỗ trợ hiệu quả vật dùng kèm. không dùng độc lập để cộng tu vi. |
| Sơn Linh Dược | Hỗ trợ tu luyện. công thức XP/band là của game. |
| Nam Ly Dược | Phục hồi tổn thương. không đan nhảy cảnh giới. |
| Vật tư nơi trú | Nguyên liệu gameplay cho kho/lò/trú sở. không tiền thứ ba. |
| Điểm lĩnh hội bản địa | Đơn vị UI cho nghiên cứu, không tiền có thể mua bán. |
| Mảnh vật đen — hồ sơ hồi ức | Vật đặc biệt của tuyến Tô Minh: người chơi trải nghiệm qua truyền thừa. không mỗi người một bản thể nguyên tác. |

#### Mười nhóm vùng và đơn vị tham chiếu U

| Nhóm | Phạm vi | 1 U |
| --- | --- | --- |
| B01 | Ô Sơn | 100 thạch tệ |
| B02 | Hàm Sơn / Thiên Hàn | 300 thạch tệ |
| B03 | Cửu Âm / Man–Vu | 700 thạch tệ |
| B04 | Man Hồn / Tử Hải | 1.500 thạch tệ |
| B05 | Phế địa | 50 tinh thạch |
| B06 | Tây Hoàn | 120 tinh thạch |
| B07 | Tinh Hải / Hồng Lô | 300 tinh thạch |
| B08 | Đạo Thần / Chúng Linh | 650 tinh thạch |
| B09 | Tang Tương | 1.200 tinh thạch |
| B10 | Cổ Táng | 2.000 tinh thạch |

U là cách ghi phí bằng tiền tương ứng của nhóm. Vật tư tinh luyện và dấu khảo chứng cũng mang nhóm B01–B10. Dấu khảo chứng có ràng buộc và chỉ dùng cho quyền của nhóm thích hợp. Nguồn ở nhóm thấp phục vụ đồ cùng nhóm.

#### Thu thập và thưởng các khu M

| Hoạt động | Phần thưởng thiết kế |
| --- | --- |
| Chu kỳ thu thập 5 phút | 2% U tiền và 1 vật tư đúng nhóm. Lượng tu luyện dùng hệ số hoạt động bản địa. |
| Kết toán thắng bí cảnh có thưởng | 30% U tiền, 4 vật tư, 1 dấu khảo chứng cùng nhóm, trừ một lượt thưởng. |
| Vượt lần đầu | 1 U và 8 vật tư, cùng quyền nghiên cứu đã chỉ định. |
| Thưởng bổ sung theo chu kỳ hoặc lượt | 65% không thêm, 25% thêm 2 vật tư, 8% thêm 5, 2% thêm 10. Tổng tỷ lệ 100%. |
| Gắn kết quả | Kết quả gắn với chu kỳ hoặc lượt đã chốt. Nhận lại sau mất mạng dùng cùng biên nhận. |

#### Giá trị thưởng mẫu của bốn bí cảnh nền

| Bí cảnh | Giá trị tiền mẫu | Vật liệu săn |
| --- | --- | --- |
| Hang Nguyệt Dực | 40 | 4 |
| Mộng trận Cửu Phong | 80 | 6 |
| Di tích Cửu Âm | 120 | 8 |
| Đệ Ngũ Hồng Lô | 180 | 10 |

Bảng giá trị tiền mẫu của bốn bí cảnh cần ánh xạ theo ví và đường cong từng vùng, đặc biệt ở Đệ Ngũ Hồng Lô. Sản lượng theo phần trăm U cần quy tắc số lẻ và làm tròn của máy chủ.

#### Bốn công thức đầu

| Thành phẩm | Mốc mở | Nguyên liệu | Phí và thời gian | Tác dụng |
| --- | --- | --- | --- | --- |
| Thanh Trần Tán | Chương 01 | 3 × Lô thảo dược đã giám định | 10 thạch tệ / 90 giây | Dùng kèm một liều tương thích, tăng 20% giá trị hữu ích gốc của liều đó. |
| Sơn Linh Dược | Chương 03 | 5 × Lô thảo dược đã giám định | 30 thạch tệ / 180 giây | Cộng lượng tiến độ bằng 15 phút tốc độ Ngưng Huyết nền đã chốt lúc chế tạo. |
| Nam Ly Dược | Chương 04 | 5 × Lô thảo dược đã giám định | 30 thạch tệ / 180 giây | Giảm một đơn vị tổn thương hoặc hồi 20% H ngoài trận. |
| Vật tư nơi trú | Chương 01 | 5 × Vật liệu từ chuyến săn | 5 thạch tệ / 60 giây | Sản xuất một vật tư nơi trú từ vật liệu săn. |

Mỗi công thức mẫu tạo một món, tỷ lệ thành công 100% và giới hạn lặp cấu hình 10. Giá trị thuốc tăng q được chốt lúc chế tạo. Thanh Trần áp một lần lên liều tương thích, theo nhóm hiệu lực của liều. Dược tải, thời hạn thuốc và hồi chiêu tiếp tục theo đồng hồ máy chủ khi chuyển thân.

#### Nơi trú và chi phí đầu

| Hạng mục | Chi phí / khả năng |
| --- | --- |
| Kho địa phương | 50 thạch tệ và 5 vật tư. |
| Lò | 100 thạch tệ và 10 vật tư. |
| Hai vị trí chế tạo | 150 thạch tệ và 15 vật tư. |
| Vườn ươm nơi trú | Từ 2 đến 6 ô. |
| Hoa viên Cửu Phong | Quan sát, chăm cây và nhiệm vụ đồng môn. |
| Phòng dưỡng mẫu Cửu Âm | 2 vị trí. |
| Kho phong kín Tinh Hải | Bảo quản mẫu đã có nguồn. |

Mẫu vườn tạo 6 lô thường sau 4 giờ từ một giống cùng vật tư. Giá và lợi nhuận của chu kỳ này cần cân bằng theo kinh tế máy chủ.

#### Mười hai thao tác nghề và nghiên cứu

| Thao tác | Phạm vi |
| --- | --- |
| Giám định lô | Chỉ áp dụng mẫu hoặc nguồn đã mở trong hành trình. |
| Ươm giống bản địa | Chỉ áp dụng mẫu hoặc nguồn đã mở trong hành trình. |
| Chỉnh lý Long Diệp | Chỉ áp dụng mẫu hoặc nguồn đã mở trong hành trình. |
| Dưỡng Quỷ Linh Hoa | Chỉ áp dụng mẫu hoặc nguồn đã mở trong hành trình. |
| Chuẩn bị Hải tủy | Chỉ áp dụng mẫu hoặc nguồn đã mở trong hành trình. |
| Quản lý Phong Thần Mật | Chỉ áp dụng mẫu hoặc nguồn đã mở trong hành trình. |
| Chuẩn bị vật hộ hỏa | Chỉ áp dụng mẫu hoặc nguồn đã mở trong hành trình. |
| Khảo lõi Tinh Hải | Chỉ áp dụng mẫu hoặc nguồn đã mở trong hành trình. |
| Nghiên cứu Đoạt Linh | Chỉ áp dụng mẫu hoặc nguồn đã mở trong hành trình. |
| Nghiên cứu Nạp Thần / Nghênh Thần | Chỉ áp dụng mẫu hoặc nguồn đã mở trong hành trình. |
| Sửa neo | Chỉ áp dụng mẫu hoặc nguồn đã mở trong hành trình. |
| Khảo Chứng Đạo thụ | Chỉ áp dụng mẫu hoặc nguồn đã mở trong hành trình. |

Hồ sơ nghiên cứu còn thiếu thành phần giữ ở trạng thái nghiên cứu. Mẫu vật giữ đúng một quyền sở hữu trong xử lý nghề. Chợ mở ở Hàm Sơn sau hướng dẫn. Đấu giá cần cả điều kiện chợ và tài khoản, đồng thời kiểm quyền sở hữu và khả năng giao dịch của từng vật.

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 13.15. Tu luyện nền, ngoại tuyến và chu kỳ hoạt động

Trạng thái nguồn: Đặc tả thiết kế.

Mỗi thân đang điều khiển chọn một hoạt động chính gồm hái dược, thu thập chiến đấu hoặc chuyên tu. Thân tạm nghỉ giữ tiến độ đã lưu và các cam kết được kết toán một lần.

#### Thông số và công thức thử

| Thông số | Giá trị |
| --- | --- |
| Tốc độ nền theo huyết tuyến n | 1.200 + 30 × n + floor(n² / 2) đơn vị mỗi giờ. |
| Chi phí tăng từ n lên n + 1 | 40 + 6 × n + floor(n² / 20). |
| Hệ số hái dược | 0,7 tốc độ nền. |
| Hệ số thu thập chiến đấu | 1,0 tốc độ nền. |
| Hệ số chuyên tu | 1,25 tốc độ nền. |
| Chu kỳ Ô Sơn | 5 phút. Hái dược cho 1 lô và 2 thạch tệ, thu thập chiến đấu cho 1 vật tư săn và 2 thạch tệ. Chuyên tu tập trung vào tiến độ. |
| Ngoại tuyến | Giới hạn nền 12 giờ, trần mở rộng 24 giờ theo quyền đã mở. |
| Đổi ngày | 05:00, múi giờ Việt Nam. |
| Mưa Ô Sơn | Ít nhất 10 phút thuận lợi trong mỗi chu kỳ 60 phút, lịch do máy chủ xác định và cho xem trước. |

Tiến độ chia theo các khoảng có cùng cấu hình. Khi đổi huyết tuyến, trang bị, skin hoặc hoạt động, máy chủ quyết toán khoảng cũ rồi áp tốc độ mới. Phần dư thời gian và tài nguyên được giữ. Mốc tu luyện cần thao tác chứng nhận, cửa truyện hoặc thắng lần đầu vẫn cần đúng điều kiện mở.

Các công thức tốc độ và chi phí là đường cong thử nghiệm của thiết kế. Thời gian đạt Khai Trần hoặc hoàn Cầu Ma cần kết quả mô phỏng và dữ liệu vận hành.

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 13.16. Phòng thủ Thiên Lam, chiến tông môn và PvP

Trạng thái nguồn: Đặc tả thiết kế.

Hoạt động chung của Cầu Ma có mục tiêu phòng tuyến và phiên đóng góp cá nhân. Sư môn trong truyện và tông môn do người chơi lập có vai trò riêng.

#### Phòng thủ Thiên Lam

| Nội dung | Quy tắc |
| --- | --- |
| Ba giai đoạn | Phá nguồn can thiệp, giữ ba điểm, rồi đẩy áp lực khỏi tuyến. |
| Tham gia | Mỗi người chơi một phiên cá nhân để đóng góp vào hoạt động chung của máy chủ Cầu Ma. |
| Thưởng | 3 lượt có thưởng mỗi ngày, tích tối đa 6. Mốc cá nhân dựa trên mục tiêu hợp lệ. |
| Sau khi phần chung kết thúc | Lượt dư ảnh được dùng để hoàn mốc cá nhân, còn sát thương chung chỉ ghi theo kết quả đã chốt. |

#### Chiến tông môn

| Hạng mục | Quy tắc đầy đủ |
| --- | --- |
| Bản đồ | Thiên Lam có 13 điểm, Chứng Đạo có 17 điểm. Các doanh trại giữ làm gốc tiếp tế. |
| Mùa | 14 ngày. Đăng ký ngày 1–2, đội 5–20 người, chốt danh sách cuối ngày 2. |
| Vòng | Bắt đầu vào ngày 3, 5, 7, 9, 11 và 13. Mỗi vòng 24 giờ. Tổng kết ngày 14. |
| Hành động | Mỗi người có 6 hành động mỗi vòng, gồm tấn công, trinh sát hoặc sửa. Ngân sách lượt cố định. |
| Đội hình | Một hành trình chỉ tham gia một danh sách cạnh tranh trong cùng cửa sổ. |
| Tấn công | Chọn điểm có đường tiếp cận. Điểm có tuyến tiếp tế về doanh mới sinh điểm theo thời gian. |
| Điểm duy trì | Mỗi 30 phút, điểm ngoài nhận 2, điểm giữa 4, điểm trong 6. |
| Điểm chiếm | Chiếm hợp lệ cộng 5 một lần cho phiên chiếm. Kết quả được ghi theo mục tiêu thật của trận. |
| Phân thắng | So tổng điểm, rồi nội điểm, rồi mục tiêu. Nếu vẫn bằng, hòa. |
| Thưởng mẫu | 120 cống tích cho người đủ điều kiện tham gia. Mỗi vòng thắng thêm 20, hòa thêm 10. Trần 240. |
| Xếp hạng | Thưởng top tập trung ngoại hình. Vật đột phá có nguồn PvE tương ứng. |
| Chốt vòng | Theo giờ kết thúc của máy chủ. Phòng thủ dùng cấu hình có phiên bản và ghi kết quả một lần. |

PvP phân nhóm theo thế giới và cảnh giới địa phương. Mô hình PvP liên truyện cùng tỷ lệ chuyển sức mạnh chưa có cấu hình được xác nhận. Trợ chiến giữa người chơi dùng điều kiện hai thân tương thích hoặc cấu hình mượn đã thiết kế.

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 13.17. Sáu sự kiện và tám skin Cầu Ma

Trạng thái nguồn: Đặc tả thiết kế.

Các sự kiện mở theo đợt. Skin nhận được là vĩnh viễn, điểm của từng nhóm sự kiện được giữ khi đợt đó trở lại và cửa hàng có thêm 7 ngày quyết toán sau thời hạn.

#### Lịch mẫu, điểm và skin

| Sự kiện | Thời lượng | Nguồn điểm | Giá đổi | Skin / hồ sơ chỉ số |
| --- | --- | --- | --- | --- |
| Cửu Phong Cầu Chân | 14 ngày | 7 chương × 30 + 7 bài × 20 + 14 nhiệm vụ ngày × 15 = 560. Phần cố định 350 và 10 ngày đủ 500. | 500 điểm | Tô Minh · Cửu Phong Cầu Chân — style01 |
| Hoa viên ngày về | 7 ngày | 3 nhiệm vụ × 70 + 7 ngày × 30 = 420. | 180 điểm mỗi skin | Nhị sư huynh · Hoa Khai Dạ Tĩnh — style02. Bạch Tố · Tử Hải Chờ Người — style04. |
| Hồng Thạch kỳ hội | 7 ngày | 3 nhiệm vụ × 13 = 39 dấu, 21 vé theo ngày thêm 21 dấu, tổng 60. | 60 dấu | Man sĩ · Hồng Thạch Khảo Cứu — style03 |
| Tử Hải giữ lời | 7 ngày | 3 nhiệm vụ × 70 + 7 ngày × 30 = 420. | 180 điểm mỗi skin | Phương Thương Lan · Tĩnh Hải Quy Tâm — style02. Vũ Huyên · Nam Trạch Phong Miên — style05. |
| Dọc đường Tinh Hải | 10 ngày | 3 nhiệm vụ × 60 + 10 ngày × 18 = 360. | 240 điểm | Hứa Tuệ · Tinh Hải Tri Âm — style04 |
| Chứng Đạo thiên trình | 14 ngày | 7 chương × 30 + 7 bài × 20 + 14 nhiệm vụ ngày × 15 = 560. Phần cố định 350 và 10 ngày đủ 500. | 500 điểm | Tô Minh · Cổ Táng Vấn Đạo — style01 |

Hai sự kiện Tô Minh dùng các bài hồi ức với bộ chỉ số chuẩn hóa. Mỗi quyền nhận skin là duy nhất. Hồ sơ style01–style05 sử dụng cùng bảng hồ sơ skin của game, áp một hồ sơ đang mặc lên thân hiện tại.

#### Hồng Thạch kỳ hội

| Quy tắc | Giá trị |
| --- | --- |
| Giá một lượt | 70 thạch tệ. |
| Vé nhận theo ngày | 3 vé mỗi ngày. |
| Giới hạn | Tối đa 10 lượt mỗi ngày và 70 lượt trong đợt. |
| Dấu đổi | Mỗi lượt nhận 1 dấu. Đổi skin ở mốc 60 dấu. |
| Skin trùng | Chuyển thành 12 vật tư cùng nhóm. |
| Kết quả | Máy chủ chốt kết quả theo lượt. Thao tác mài, đo và diễn hoạt mở mẫu không thay xác suất. |

#### Phần thưởng bổ sung Hồng Thạch

| Kết quả | Tỷ lệ |
| --- | --- |
| 2 vật tư | 56% |
| 5 vật tư | 30% |
| 10 vật tư | 10% |
| Quyền mẫu | 3% |
| Skin sự kiện | 1% |

Mốc đổi 60 dấu là quyền đổi từ số dấu tích lũy. Xác suất nhận skin trong từng lượt vẫn theo bảng. Skin đặc biệt Tô Minh, Vương Lâm và Lý Mộ Uyển dùng nguồn sự kiện riêng. Thông số trên là lịch và giá thiết kế, chưa là lịch mở đợt đang diễn ra.

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 13.18. Mỹ thuật, giao diện và hiệu ứng Cầu Ma

Trạng thái nguồn: Đặc tả thiết kế.

Mỹ thuật 2D cổ phong huyền huyễn bán hiện thực dùng mực xanh đen, ngà, đá lạnh, da, vải cũ và đỏ huyết tiết chế. Ánh sáng mềm từ trên trái. Nhân vật trưởng thành có tỷ lệ tự nhiên, đường nét rõ khi thu nhỏ.

#### Quy cách hình

| Hạng mục | Mục tiêu sản xuất |
| --- | --- |
| Camera chiến đấu | Nhìn ngang hơi ba phần tư, cảm giác trực giao. Đồng minh quay phải, địch quay trái. |
| Nhân vật thường | 512 × 512. Nhân vật chính hoặc hiện vật lớn có thể dùng 1.024 × 1.024 theo hồ sơ. |
| Chân dung | 512 × 768. |
| Icon vật phẩm, công pháp và trang bị | 256 × 256. |
| Trạng thái | 128 × 128. |
| Cảnh nền | 1.920 × 1.080, tỷ lệ 16:9. |
| Tranh chương | 1.600 × 900 theo danh mục nền. |
| Khoảng an toàn | 6–10%, giữ đủ tóc, vũ khí, đuôi và cánh trong hình. |
| Điểm đặt chân | Mục tiêu x = 0,5, y = 0,875, đo lại khi nhập. |
| Cỡ đọc thực | Icon 32–64 px, nhân vật 180–260 px. |
| Lớp riêng | Man Văn, huyết tuyến, hồn ảnh, hiệu ứng và chữ giao diện. |
| Nền nhiều lớp | Trời, xa, giữa, mặt đất và tiền cảnh dùng cùng khung. |

#### Các vùng và dấu hiệu nhận diện

| Vùng | Mỹ thuật và âm thanh |
| --- | --- |
| Ô Sơn và Hắc Viêm | Rừng lạnh, gỗ cũ và đá ướt ở Ô Sơn. Vách bazan, khe địa hỏa và âm đá nứt ở Hắc Viêm. |
| Nam Thần và Thiên Hàn | Rừng mưa, suối và cầu rễ ở Nam Thần. Sắc ngà, lam lạnh và tiếng gió ở Thiên Hàn. |
| Cửu Phong và Thiên Lam | Vật dụng sinh hoạt và khoảng sáng ấm ở Cửu Phong. Đất tro, cờ, trống xa và hiệu cứu viện ở Thiên Lam. |
| Cửu Âm và Tử Hải | Bia, xương ngà và lam đen ở Cửu Âm. Sóng màu mực, bến gỗ và nhạc gợi đường về ở Tử Hải. |
| Phế địa, Tây Hoàn và Tinh Hải | Bụi đỏ và lam thạch ở phế địa. Đồng hoang bia đá và âm trầm ở Tây Hoàn. Các khối đá, khoảng trống và đàn sinh vật xa ở Tinh Hải. |
| Tang Tương và Cổ Táng | Dùng hai hình đối chiếu trên nền rộng ở Tang Tương. Sân khảo nghiệm có cấu trúc rõ và khoảng trống ở Cổ Táng. |

#### 20 họ hiệu ứng

| Họ | Nhận diện |
| --- | --- |
| Tụ huyết tinh tế | Tuyến đỏ ngà với xung nhỏ, dành cho P01 và A02. |
| Địa hỏa giữ nhiệt | Lõi đỏ đất thấp cùng hơi nóng, dành cho M02 và A04. |
| Mưa bảo hộ | Giọt ngọc và vòng chạm nhỏ của A06. |
| Man Văn giữ hình | Nét khắc có đầu nối, lắp theo dấu riêng của nhân vật. |
| Phá chướng | Vết gãy xuyên qua vòng ấn, giữ mục tiêu rõ. |
| Hàn áp | Mảng sương cắt gió có mức chuyển sáng theo áp lực. |
| Khế cốt | Nút liên kết ngà và mảnh dây riêng. |
| Mộng neo | Neo ngọc nằm trong một gợn méo. |
| Hỏa tầng | Đường hỏa đỏ sẫm, lõi bộc phát và đuôi tan riêng. |
| Man Hồn tam hợp | Ba luồng huyết, cốt, hồn đồng tâm và tách lớp. |
| Tử Hải giữ neo | Sóng mực mép ngà đọc rõ trên nền tối. |
| Lục phong mở | Một ấn mở khóa và tia nối, đặt lại ở sáu vị trí bằng mã. |
| Bia ý chí | Vân dẫn trầm cùng điểm hội tụ. |
| Tản tụ | Cát và đá hội về từ ba hướng. |
| Hộ hỏa | Màng chắn cong dạng phiến, mép cháy nhẹ. |
| Tinh đồ | Đường định vị trắng và dấu nguồn. |
| Hoang đỉnh chấn | Xung nặng màu ngà xám, thân đỉnh là vật riêng. |
| Mộc kiếm đoạn ý | Vệt chém tím gỗ, điểm cắt liên kết nhỏ. |
| Đối ảnh Tang Tương | Hai gợn đối xứng lệch dấu, mỗi phía một texture. |
| Quy chân | Hạt sáng lắng lại và các đường dấu rút về. |

#### 12 họ giao diện

| Họ | Cấu trúc |
| --- | --- |
| Bản thể và phân thân | Hai hồ sơ và đường liên hệ, hỗ trợ đổi thân điều khiển. |
| Thẻ khu thu thập | Vùng icon sinh cảnh và trung tâm thoáng. |
| Thẻ bí cảnh và phòng | Sáu bước được dựng động theo dữ liệu. |
| Đồng hành | Chân dung và ký hiệu cốt truyện, hồi ảnh, trợ chiến. |
| Dòng thời gian nhân vật | Các mốc ghi chép theo đúng thời đoạn. |
| Pháp bảo | Một ô vật, mô tả và bậc thành thạo. |
| Công pháp | Ô chính, ô phụ và ký hiệu họ cơ chế. |
| So sánh trang bị | Hai bảng có chữ và dấu ngoài màu để đọc kết quả. |
| Nguồn nguyên liệu | Icon nguồn, khóa và mốc truyện được dựng từ dữ liệu. |
| Hồng thạch | Bàn đá và khung mở mẫu, giá và tỷ lệ hiện từ cấu hình. |
| Sự kiện Tô Minh | Khung hồi ức, tranh chương và vùng đổi skin. |
| Chiến tông môn | Khung bản đồ, điểm chiếm và đường tiếp tế. |

#### 212 hồ sơ yêu cầu hình nền tảng

| Nhóm | Số hồ sơ |
| --- | --- |
| Nhân vật | 20 |
| Chân dung | 12 |
| Cảnh nền | 30 |
| Nhóm lớp nền | 30 |
| Đối thủ | 5 |
| Thành phần thử thách | 11 |
| Đồng hành | 8 |
| Icon kỹ năng | 24 |
| Icon vật phẩm | 12 |
| Icon trang bị | 16 |
| Hiệu ứng | 19 |
| Giao diện | 6 |
| Tranh chương | 19 |

Hồ sơ hình ghi mã, nơi dùng, chủ thể, thời đoạn, hướng, kích thước, độ trong suốt, điểm đặt và nguồn nhận diện. Trạng thái đi từ brief, tạo hình, duyệt hình, tích hợp đến duyệt trong game. Danh mục này ghi yêu cầu sản xuất. Số hồ sơ không tương đương số tệp ảnh đã hoàn tất.

Các texture hiệu ứng có nền alpha thật, lõi, vệt, điểm chạm và mặt nạ khi cần. Bộ khung diễn hoạt giữ cùng tâm và lề. Mã thực thi định số đòn, nhịp sát thương và số mục tiêu. Giao diện chính diện có vùng chữ, số và trạng thái dựng bằng dữ liệu.

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 13.19. Âm nhạc, âm nền và tín hiệu chiến đấu

Trạng thái nguồn: Đặc tả thiết kế.

Bộ yêu cầu âm nền có 42 hồ sơ gồm 12 nhạc, 12 ambience và 18 hiệu ứng một lần. Ngoài ra có 20 họ âm cho từng khu M01–M20, dùng nhạc, môi trường và tín hiệu phù hợp.

#### 42 hồ sơ âm thanh

| Tên | Loại | Độ dài mục tiêu | Chế độ | Mô tả |
| --- | --- | --- | --- | --- |
| Hành trình qua cổng | Nhạc | 90 giây | Lặp | Không gian trung tính giữa hai thế giới, drone nhẹ và chuông mờ. không mang chủ đề chiến thắng Đạp Thiên kéo dài vào Ô Sơn. |
| Lửa Ô Sơn | Nhạc | 120 giây | Lặp | Giai điệu ấm bằng âm sắc huân/xun hoặc sáo trầm nguyên bản, gỗ gõ thưa và hơi gió lạnh. Chủ đề quê nhà, không hành khúc chiến tranh. |
| Huyết nguyệt | Nhạc | 100 giây | Lặp | Nhịp trống thấp, tiếng dây cọ và hơi thở không lời. căng nhưng chừa dải tần cho cue đòn đánh. |
| Mưa Nam Thần | Nhạc | 120 giây | Lặp | Nền mưa xa và giai điệu thưa, cảm giác người lạ trong rừng. không dùng tiếng muỗi/động vật dày gây mệt. |
| Cửu Phong là nhà | Nhạc | 140 giây | Lặp | Biến thể chủ đề quê nhà, có khoảng lặng và âm gỗ ấm. thể hiện tình sư môn, không lãng mạn hóa thành nhạc cưới. |
| Thiên Lam giữ tuyến | Nhạc | 120 giây | Lặp | Ba stem có thể thêm/bớt: nền căng, nhịp phòng thủ, lớp áp lực. chuyển phase không nhảy nhịp. |
| Man Hồn và Tử Hải | Nhạc | 140 giây | Lặp | Âm trầm rộng, tiếng ngân xa, buồn nhưng không ồn. đến đoạn Man Hồn thêm lớp harmonic nâng rõ. |
| Thần Nguyên tinh không | Nhạc | 150 giây | Lặp | Không gian rộng, ít giai điệu, hạt âm rời và âm trầm tiết chế. tránh sci-fi máy móc hiện đại. |
| Ý chí trong dị địa | Nhạc | 120 giây | Lặp | Nhịp chậm đối xứng rồi lệch nhẹ. ba stem tượng trưng neo ký ức, đồng hóa và tự chủ. |
| Tang Tương | Nhạc | 160 giây | Lặp | Chủ đề cánh và hai phía phản chiếu bằng nhạc cụ nguyên bản, sâu nhưng không dồn mọi âm thanh vũ trụ vào cùng lúc. |
| Cổ Táng cảm ngộ | Nhạc | 180 giây | Lặp | Đơn âm phát triển theo chín đoạn biến tấu ngắn. ghép tuần tự, không cần chín bài hát độc lập. |
| Đạo Vô Nhai | Nhạc | 150 giây | Lặp | Kết mở, chủ đề Ô Sơn trở lại ở hình thái tĩnh hơn. tránh fanfare khẳng định xóa hết mất mát của truyện. |
| Bộ lạc quanh lửa | Âm nền | 45 giây | Lặp | Lửa nhỏ, gỗ kêu, vải khẽ động. tiếng người xa không thành câu thoại rõ. |
| Rừng lạnh | Âm nền | 60 giây | Lặp | Gió qua cây, lá và vài tiếng động xa. không vòng lặp chim lặp lộ mỗi 2 giây. |
| Rừng mưa | Âm nền | 60 giây | Lặp | Mưa lên lá lớn và đá, lớp gần/xa riêng để duck khi thoại. |
| Hang địa hỏa | Âm nền | 45 giây | Lặp | Đá tách nhỏ, gió trong khe và lửa âm. không tiếng dung nham nổ liên tục. |
| Hang Nguyệt Dực | Âm nền | 45 giây | Lặp | Cánh dơi/sinh vật hư cấu thưa, âm hang sâu, không jumpscare lớn bất ngờ. |
| Hàm Sơn Xích | Âm nền | 50 giây | Lặp | Dây xích căng và gió núi. giữ âm cue thăng bằng riêng với ambience. |
| Đệ Cửu Phong | Âm nền | 60 giây | Lặp | Gió nhẹ, gỗ, bước chân xa. không rừng âm thanh đông như chợ. |
| Tường Thiên Lam | Âm nền | 45 giây | Lặp | Gió lùa và âm chiến trường xa. lớp chiến đấu gần lấy từ event thật. |
| Tử Hải | Âm nền | 60 giây | Lặp | Mặt nước nặng, ít chim, gió thấp. không tiếng thuyền máy hoặc nhạc có sẵn. |
| Tinh không | Âm nền | 60 giây | Lặp | Nền âm hư cấu có chủ đích, gần như im lặng. không giả đây là âm vật lý truyền trong chân không. |
| Hồng Lô | Âm nền | 45 giây | Lặp | Âm vọng trong cấu trúc lớn, kim loại/đá rung rất thưa. cue cửa mở là một file riêng. |
| Cổ Táng | Âm nền | 60 giây | Lặp | Gió khô và khoảng lặng. không tiếng than khóc khiến người dùng khó nghe thoại. |
| Tụ khí huyết | Hiệu ứng âm | 0.8 giây | Một lần | Nhịp lực ngắn, âm thân gỗ trầm, không tiếng máu chảy tả thực. |
| Huyết tuyến hình thành | Hiệu ứng âm | 1.2 giây | Một lần | Một tiếng ngân tăng rất ngắn rồi ổn định. phân biệt với mở cảnh giới. |
| Đòn khí huyết trúng | Hiệu ứng âm | 0.35 giây | Một lần | Tiếng lực va mềm có transient rõ. làm ba biến thể âm lượng nhất quán. |
| Hỏa Man tụ lửa | Hiệu ứng âm | 0.8 giây | Một lần | Lửa hút vào rồi bùng ngắn. không tiếng sét của Tiên Nghịch. |
| Man Văn hiện | Hiệu ứng âm | 1.5 giây | Một lần | Âm nét khắc và một lớp cộng hưởng, không đọc chú bằng giọng giả. |
| Một Man cốt ổn định | Hiệu ứng âm | 0.9 giây | Một lần | Âm vật liệu ngà/đá trong vang sâu, tránh bẻ xương ghê rợn. |
| Man Hồn hiện tượng | Hiệu ứng âm | 2.8 giây | Một lần | Hai lớp thân/hồn hội, đuôi âm rộng nhưng giảm nhanh để không che trận. |
| Cảnh báo áp lực xích | Hiệu ứng âm | 0.45 giây | Một lần | Ba mức ngắn nhận biết được khi không nhìn màu. không còi báo động hiện đại. |
| Manh mối trong mộng | Hiệu ứng âm | 0.6 giây | Một lần | Âm nhỏ rõ, có biến thể xác nhận. không dùng âm lỗi UI cho tình tiết hư thực. |
| Liên kết duyên bị cắt | Hiệu ứng âm | 0.7 giây | Một lần | Tiếng dây căng rồi đứt, tách khỏi âm kiếm chém. |
| Áp lực đồng hóa | Hiệu ứng âm | 1.1 giây | Một lần | Pulse ý chí trầm ngắn. có mức nhẹ cho reduced motion. |
| Neo giới lực được giữ | Hiệu ứng âm | 0.7 giây | Một lần | Âm giữ vững ngắn, một lần mỗi trạng thái commit. |
| Thăng linh chuyển phase | Hiệu ứng âm | 1.8 giây | Một lần | Âm chuyển hai tầng có phần đuôi bị cắt an toàn khi skip. |
| Cảm ngộ hoàn thành | Hiệu ứng âm | 2.0 giây | Một lần | Một motif vài nốt nguyên bản. không fanfare chiến thắng hàng chục giây. |
| Dùng thuốc phù hợp | Hiệu ứng âm | 0.7 giây | Một lần | Âm mở bình và nhịp dịu, hai event không phát hai lần từ animation callback. |
| Thối Tán hoàn tất | Hiệu ứng âm | 0.8 giây | Một lần | Tiếng vật đặt xuống và nhịp xác nhận ngắn. không nổ lò lớn mỗi job. |
| Cổng chuyển kiếp | Hiệu ứng âm | 2.0 giây | Một lần | Âm mở và đóng cổng có điểm giữa để chuyển mượt. Phát theo giao dịch chuyển thân hoặc mở hành trình đã được máy chủ xác nhận. |
| Hoàn một chương | Hiệu ứng âm | 2.2 giây | Một lần | Stinger ấm ngắn, sắc thái thay đổi theo chương buồn. không luôn reo mừng. |

#### 20 họ âm theo khu

| Khu | Nhận diện âm thanh |
| --- | --- |
| Ô Long Sơn | Mưa thưa, lá, rễ, đá ướt và tín hiệu hái dược ngắn. |
| Hắc Viêm | Hơi nóng, đá nứt trầm, ba lớp nhiệt. |
| Nam Thần | Suối, mưa ấm, cầu rễ và dấu lối an toàn. |
| Thiên Lam | Trống xa, dây cờ, báo cứu viện và mất tiếp tế. |
| Cửu Âm | Gió trầm, đá và dấu khế. |
| Tử Hải | Sóng, gỗ bến, chủ đề nơi về và tín hiệu neo. |
| Xích Hỏa | Gió khô, lam thạch cộng hưởng và mở phong. |
| Tây Hoàn | Nhịp bia trầm, ý chí từ hai phía. |
| Hắc Mặc | Bến, thùng hàng và chân người. |
| Tinh Hải | Khoảng rộng, cát, đá và đàn sinh vật ở xa. |
| Đạo Thần | Ba nguồn trường lực có âm sắc riêng. |
| Thất Nguyệt | Đá, gió và nhịp khảo nghiệm. |
| Phong Quyến | Gió áp lực theo chặng, bước chân đều nhịp. |
| Hàm Sơn tổ địa | Đá và kiếm cộng hưởng, lối kín và ba neo. |
| Thiên Môn | Nhiệt, lửa, khoảng lặng trước áp chế và lớp hồi ức. |
| Tứ Quý | Bốn lớp âm mùa chuyển cùng trạng thái phòng. |
| Lục Đạo Phong | Sáu tín hiệu ngắn cho sáu neo. |
| Nhất bia nhất giới | Phản chiếu nhẹ và tín hiệu neo thật. |
| Tang Tương | Hai chủ đề phản chiếu, điểm lặng khi giữ liên hệ. |
| Cổ Táng tự chứng | Các lớp nhạc rút dần, kết bằng chủ đề hành trình. |

#### Quy cách và vận hành

| Hạng mục | Yêu cầu |
| --- | --- |
| Bản gốc | WAV PCM 48 kHz, 24 bit. |
| Kênh âm | Nhạc và ambience stereo, hiệu ứng một lần dùng mono khi cần định vị. |
| Lặp | Đo điểm đầu và cuối vòng, nối liền mượt. |
| Mức đỉnh | Mục tiêu bàn giao không vượt −1 dBTP, độ lớn cảm nhận kiểm trong game. |
| Trộn âm | Nhạc và ambience hạ khi có thoại hoặc tín hiệu bắt buộc. Có âm lượng riêng cho nhạc, hiệu ứng và ambience. |
| Chuyển thân | Một bộ điều khiển nhạc, chuyển mượt trong 1–2 giây. |
| Tốc độ x2 / x4 | Rút cue hoặc giảm lớp trang trí, giữ sự kiện chiến đấu rõ. |
| Bỏ qua và kết nối lại | Dọn âm dư, vào đúng trạng thái hiện tại. |
| Tệp bàn giao | Bản gốc, bản chạy, nguồn quyền sử dụng, mô tả, điểm lặp và sự kiện phát. |

Định hướng âm sắc gồm huân, sáo trầm, gỗ và trống với chủ đề quê nhà, sư môn, ký ức và ý chí. Codec, mức âm và số hiệu ứng đồng thời cần được chốt sau nghe trên trình duyệt và thiết bị thực.

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

### 13.20. Các thông số còn cần cấu hình chạy thực

Trạng thái nguồn: Đặc tả thiết kế.

Những hồ sơ dưới đây có nội dung thiết kế nhưng còn trường giá trị hoặc điều kiện cần xác nhận từ cấu hình game.

#### Thông số cần chốt

| Nhóm | Nội dung còn thiếu |
| --- | --- |
| Kinh tế | Giá trị cụ thể GB, GD, GH, GR theo nhóm. Quy tắc số lẻ và làm tròn phần trăm U. Giá bán, phân giải và giao dịch địa phương. |
| Bộ trang bị | Chỉ số theo vai trò cho mốc hai món và chỉ số phụ cho mốc bốn món của từng bộ. |
| P21 Cửu Phong Giữ Lời Biên | Phép tính “8 R efficiency”. |
| P18 Thiên Môn Hỏa Tức Biên | Giá trị của hộ Hỏa trong 4 giây. |
| G23 Cấm Lộ Phá Ngưng Thương | Định nghĩa B trong 0,1 B sát thương thô cố định. |
| Giới hạn chiến đấu | Trần giảm hồi chiêu chung, cộng dồn khiên và quy tắc chuyển từng khống chế sang phá thế. |
| Đồng hành theo cảnh | Thông số chiến đấu chi tiết của Oán Ngụy, Minh Long, độc phong mang mật và Nhị sư huynh. |
| Tu linh và tầng cao | Số lần thăng linh tối đa, nhãn tiểu bậc Hiên, cách khóa nhãn Đạo Linh / Đạo Tiên / Đạo Tôn / Đạo Thần theo bản dịch. |
| Pháp khí và nhân vật | Tên Việt của trường thương Life Inequity Spear, Trạch Long Thân và các chi tiết cảnh trao của hồ sơ phỏng hiện có đánh dấu cần đối chiếu. |
| Vận hành | Điều kiện mở PvP thực, lịch đợt sự kiện, quyền mở trần ngoại tuyến và trạng thái tính năng đang bật. |
| Tài nguyên sản xuất | Ảnh, âm thanh, hoạt ảnh và kết quả thử được duyệt trong bản chạy thực. |

Nguồn: [SRC-07](#src-07-đặc-tả-nền-cầu-ma), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma), [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma), [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới).

[Về mục lục](#mục-lục)

## 14. Đồ giám nhân vật, yêu thú, cảnh và vật phẩm

### 14.1. Tu sĩ, NPC và linh thú buổi đầu

Trạng thái nguồn: Hồ sơ hình ảnh và tên gọi.

Nhân vật nhập môn có hai tạo hình nam và nữ. Ba nhân vật đối thoại gồm trưởng lão tông môn, nữ dược sư và lão thợ mộc. Bốn linh thú chiến đấu có hình dáng riêng để nhận diện khi đồng hành.

Đồ giám này ghi tên và mô tả theo hồ sơ hình ảnh dự án. Các dấu hiệu tấn công hoặc trạng thái được mô tả ở mức hồ sơ hình ảnh. Lượng máu, sát thương, tỷ lệ rơi, điều kiện sở hữu và lịch xuất hiện cần dữ liệu gameplay riêng.

#### Nhân vật và chân dung

| Tên | Dấu hiệu nhận biết |
| --- | --- |
| Nam tu sĩ nhập môn | Nam tu sĩ khoảng 23 tuổi, gương mặt điềm tĩnh, tóc đen buộc cao, áo vải xanh xám nhiều lớp gọn gàng, đai da nâu, ngọc bội nhỏ và kiếm sắt giản dị. |
| Nữ tu sĩ nhập môn | Nữ tu sĩ khoảng 22 tuổi, ánh mắt cương nghị, tóc đen búi nửa cài trâm gỗ, áo vải trắng ngà phối xanh mực gọn gàng để chiến đấu, đai vải xanh, kiếm sắt giản dị. |
| Trưởng lão tông môn | Trưởng lão tông môn khoảng 60 tuổi, tóc hoa râm búi gọn, mắt sáng nhưng mệt mỏi, áo xanh mực viền vàng cũ giản dị, tay cầm ngọc giản. Biểu cảm bình tĩnh, từng trải. |
| Nữ dược sư | Nữ dược sư khoảng 35 tuổi, áo vải xanh rêu xắn tay, tạp dề nhuộm màu thảo dược, tóc tết gọn, tay cầm bó linh thảo. Ánh mắt sắc và nụ cười kín đáo. |
| Lão thợ mộc | Lão thợ mộc phàm nhân khoảng 70 tuổi, lưng hơi còng, tay chai sạn cầm bào gỗ, áo nâu vá vai, râu bạc thưa. Vẻ hiền hậu và thoáng buồn. |

#### Bốn linh thú

| Tên | Dấu hiệu nhận biết |
| --- | --- |
| Linh Hồ Vân Vĩ | Hồ ly nhỏ màu trắng ngà, chóp tai xanh xám, một đuôi mềm với dấu vân ngọc ở cuối, mắt trong và cảnh giác. |
| Xích Vũ Hạc | Hạc thân mảnh cao, lông đỏ son chuyển cam ở đầu cánh, mào vàng cổ, chân đen dài, cổ uốn chữ S. Đứng một chân, cánh hơi mở, lông đuôi dài cong sát thân. |
| Huyền Giáp Quy | Rùa già thấp đậm, mai đá xám lam xếp tầng như vảy núi, mép mai bám rêu và vài tinh thể băng nhỏ, đầu nhăn hiền, mắt ngọc lam. Bốn chân trụ vững, đầu ngẩng nhẹ. |
| Lôi Ảnh Báo | Báo đen thon dài cơ bắp, đốm lông là các vệt hình tia sét màu tím lam nhạt, mắt vàng, đuôi dài cong lên sau lưng. Hạ thấp thân trong tư thế sẵn sàng lao. |

Nguồn: [SRC-11](#src-11-sổ-hình-ảnh-của-game).

[Về mục lục](#mục-lục)

### 14.2. Quái thường · Âm Triều Ảnh đến Kính Hải Nữ

Trạng thái nguồn: Hồ sơ hình ảnh và tên gọi.

Danh sách quái thường được sắp theo tên. Hình dáng và vật cầm tay giúp nhận ra yêu thú, tu sĩ đối địch, khôi lỗi và dị tượng khi chiến đấu.

#### Hình dạng của 22 đối thủ

| Tên | Dấu hiệu nhận biết |
| --- | --- |
| Âm Triều Ảnh | Bóng nước hình người mảnh màu đen lam, thân như sóng dựng đứng, hai tay là hai lưỡi sóng mỏng sắc, bên trong lấm tấm điểm sao mờ. |
| Băng Lân Xà | Rắn thân dày cuộn hai vòng, vảy lam nhạt viền trắng như phiến băng xếp lớp, mào gai băng sau đầu, miệng hé thấy hơi lạnh. |
| Bào Tử Nga | Bướm đêm lớn, cánh nâu rêu có hoa văn mắt giả màu ngọc mờ, thân phủ lông tơ, râu lược dài. |
| Căn Yêu | Sinh vật bốn chân kết từ rễ cây xoắn, thân gầy, lưng mọc chồi non xanh, đầu như gốc rễ có hốc sáng vàng lục, hai roi rễ dài vươn trước. |
| Chiến Hồn | Hồn lính bán trong suốt màu đỏ gỉ, giáp da rách, không có chân mà tan thành khói, hai tay cầm song kiếm gãy mũi. |
| Cốt Tiễn Thủ | Bộ xương cung thủ, giáp ngực da mục, mũ sắt méo, giương cung dài, mũi tên có đầu sáng đỏ cam. |
| Đàm Thi | Thi quỷ gầy gò còng lưng, da xám lục loang bùn, tay dài quá gối với móng đen, quần áo vải mục. |
| Đằng yêu | Hình người gầy kết từ dây leo xanh sẫm và rễ khô, lõi ngực có đốm sáng xanh nhạt, tay là những dây roi dài. |
| Đạo Văn Thú | Kỳ lân nhỏ thân mực đen, trên da chạy các vạch văn tự trừu tượng sáng vàng, sừng đơn tụ sáng trắng. |
| Điện Vệ | Vệ binh thiên điện giáp vàng nhạt đã xỉn và sứt, mũ trụ chóp nhọn, áo choàng trắng ngà rách, khiên tròn khắc mây và trường đao. |
| Đoạn Tắc Linh | Khối đa diện đá đen lơ lửng với mặt nạ đá trắng ở giữa, quanh là các mảnh vuông xếp thành tường chắn phía trước. |
| Hàn Giáp Giải | Cua khổng lồ mai dày xám lam phủ sương muối, một càng to như khiên che trước thân, càng kia nhỏ sắc. |
| Hàn Vụ Bức | Dơi lớn sải cánh rộng, lông trắng xám, màng cánh xanh băng trong mờ có gân sẫm, tai nhọn dài, nanh nhỏ phủ sương giá. |
| Hỏa Tích | Thằn lằn thân dài, da đen than nứt lộ khe sáng cam như than hồng, diềm cổ xòe, họng phồng sáng chuẩn bị phun lửa. |
| Hư Ảnh Kỵ | Kỵ sĩ và ngựa đều là bóng đen viền sáng tím, thân bị cắt lệch thành ba lát so le như ảnh vỡ, tay cầm trường thương mảnh. |
| Hư Khuyển | Chó săn gầy cao chân, thân đen tím như bầu trời đêm có lấm tấm sao, không có mắt, hàm dài răng trắng bạc, đuôi tan thành khói sao. |
| Huyền Uyên Xà | Rắn đen dài không mắt, vảy hút sáng, dọc thân các đốm sao tím. Miệng mở không có răng mà là xoáy tối. |
| Huyết Kỳ Thủ | Lính vong linh to con mặc giáp nửa thân gỉ, hai tay dựng cây chiến kỳ đỏ sẫm rách tả tơi cao quá đầu. Chân cờ cắm xuống đất, dải cờ quấn quanh tay như đang truyền máu. |
| Không Minh Thú | Thú hình hươu không sừng, thân trong vắt như pha lê rỗng chỉ có đường viền sáng, bên trong phản chiếu cảnh ngược. Đứng nghiêng tĩnh lặng. |
| Khuy Thiên Nhãn | Một con mắt khổng lồ lơ lửng trong vòng đá vỡ xoay quanh, tròng mắt là xoáy tinh vân, phía dưới rủ các dây thần kinh sáng như tua. |
| Kiếp Hỏa Linh | Ngọn lửa xám trắng hình người thon, lõi đen, hai tay là hai lưỡi lửa mảnh, tàn tro bay ngược lên trên. |
| Kính Hải Nữ | Nữ nhân ngư áo lụa trắng lam trôi như trong nước, tóc dài bồng bềnh, hai tay nâng một tấm gương nước tròn phát sáng. |

Nguồn: [SRC-11](#src-11-sổ-hình-ảnh-của-game).

[Về mục lục](#mục-lục)

### 14.3. Quái thường · Kính Tăng đến Quang Diễm Linh

Trạng thái nguồn: Hồ sơ hình ảnh và tên gọi.

Danh sách quái thường được sắp theo tên. Hình dáng và vật cầm tay giúp nhận ra yêu thú, tu sĩ đối địch, khôi lỗi và dị tượng khi chiến đấu.

#### Hình dạng của 22 đối thủ

| Tên | Dấu hiệu nhận biết |
| --- | --- |
| Kính Tăng | Tu sĩ đầu trọc áo xám tro, mắt bịt dải vải, hai tay nâng trước ngực một tấm gương đồng tròn lớn bằng nửa thân. |
| Liệt Dương Điểu | Chim ba chân lông vàng cam rực, lông đuôi dài như tia nắng, mỏ đen, mắt trắng chói. |
| Liệt Không Trùng | Sâu khổng lồ thân đốt đen bóng chui ra từ một vết nứt không gian, đầu là vòng hàm ba cánh mở rộng, dựng cao chuẩn bị bổ xuống. |
| Liệt Ngân Hồn | Hồn người mảnh như một vết nứt sáng bạc dựng đứng, quanh là mảnh vụn đá trôi, hai tay dài mảnh như dây hút về phía trước. |
| Linh Tắc Sư | Sư tử đá nhỏ lơ lửng kiểu tượng trấn môn, bờm xoắn cuộn, miệng ngậm một viên ngọc bịt kín tiếng, mắt nhắm. |
| Lôi Trảo Ưng | Ưng lớn lông nâu sẫm, đầu cánh và đuôi chuyển tím lam, vuốt vàng to bất thường có vệt sáng lam ở móng. |
| Lợn rừng da đá | Lợn rừng da như đá phiến xám, vai u lớn, hai nanh cong mẻ, lưng mọc rêu và vài mảnh đá. |
| Lưu Ly Vệ | Vệ binh bằng lưu ly trong suốt lam lục, bên trong rỗng có nước chuyển động, mũ trụ kín, tay cầm chuông ngọc không lưỡi. |
| Mộc Bì Khôi | Khôi lỗi gỗ thấp đậm, thân là khúc cây cổ thụ vỏ nứt sâu phủ rêu, một tay to bằng gốc cây, tay kia mang tấm vỏ cây dày như khiên. |
| Nghi Ảnh | Bóng người xám khói không mặt, thân trên rõ dần tan xuống dưới, hai tay ôm đầu, quanh miệng là những vòng khói như lời nói bị bóp nghẹt. |
| Ngọc Khôi Lỗi | Khôi lỗi hình người bằng ngọc lục nhạt đục, khớp nối vàng cổ, thân dày vuông vức, ngực khảm phù văn mờ, nhiều vết nứt. |
| Nguyệt Ảnh Hồn | Hồn nữ mảnh mai bán trong suốt màu bạc lam, áo dài tay rộng tan dần thành khói ở gấu, tóc bay, mặt chỉ có đường nét mờ, tay giương cung ánh trăng không dây. |
| Nhai Viên | Vượn núi lông nâu xám, tay rất dài, ôm một tảng đá vách núi to giơ quá đầu chuẩn bị giáng xuống. |
| Nhận Khôi Lỗi | Khôi lỗi gỗ sơn đen khớp đồng, thân mảnh, bốn tay mỗi tay một lưỡi đao mỏng, mặt nạ trắng không biểu cảm nứt một đường. |
| Nhện rừng | Nhện rừng lớn cỡ con chó, thân nâu rêu, bụng có hoa văn ngọc mờ, tám chân mảnh có khớp rõ, hai nanh xanh nhạt. |
| Phế Khư Ảnh | Bóng người mảnh khảnh màu chàm sẫm, viền thân tan như mực loang, mắt là hai vệt trắng, một tay cầm đoản kiếm ngọc gãy. |
| Phế Thành Vệ | Vệ binh giáp nặng cổ xưa, giáp sắt xám xanh gỉ sét sứt mẻ, mũ trụ kín mặt chỉ hở khe mắt sáng bạc, khiên tháp cao nứt và chùy ngắn. |
| Phế Tinh Khôi | Khôi lỗi sứt mẻ bằng kim loại sao xám gỉ, mất một tay, lõi ngực là ngôi sao tắt leo lét, khói tro bay ra từ khớp. |
| Phong Thạch Khôi | Khôi lỗi đá núi xám tím, các khối đá lơ lửng ghép lỏng quanh lõi ngực sáng lam, vai rộng, hai tay đá to. |
| Phù Không Hạc | Hạc trắng thân bán trong suốt, lông cánh là các phiến sáng mỏng, mỏ dài sáng trắng, chân tan thành sương. |
| Phù Linh | Tinh linh nhỏ kết từ ba lá bùa giấy vàng cũ xoay quanh một đốm lửa cam, nét bùa đỏ son là các vạch trừu tượng không phải chữ đọc được. |
| Quang Diễm Linh | Tinh linh lửa trắng vàng hình người nhỏ không chân, lõi ngực rỗng tối như đang hút sáng vào, hai tay dài như lưỡi lửa vươn ra. |

Nguồn: [SRC-11](#src-11-sổ-hình-ảnh-của-game).

[Về mục lục](#mục-lục)

### 14.4. Quái thường · Quỷ Đăng đến Yêu lang

Trạng thái nguồn: Hồ sơ hình ảnh và tên gọi.

Danh sách quái thường được sắp theo tên. Hình dáng và vật cầm tay giúp nhận ra yêu thú, tu sĩ đối địch, khôi lỗi và dị tượng khi chiến đấu.

#### Hình dạng của 22 đối thủ

| Tên | Dấu hiệu nhận biết |
| --- | --- |
| Quỷ Đăng | Lồng đèn giấy cũ rách lơ lửng, bên trong là ngọn lửa hồn xanh lục có hình mặt mờ, tua vải dài bên dưới như tay. |
| Sa Phỉ | Cướp sa mạc gầy nhanh nhẹn, khăn quấn đầu và mặt màu đỏ sẫm, áo choàng ngắn màu cát rách mép, hai tay hai đoản đao cong. |
| Sơn tặc | Sơn tặc trưởng thành, áo vải thô nâu sẫm, khăn che nửa mặt, giáp da vai, cầm trường đao cũ sứt mẻ. |
| Thạch vệ | Tượng đá hình người thấp đậm, vai rộng, mặt là phiến đá khắc đơn giản, tay cầm khiên đá tròn nứt, khe nứt ánh ngọc mờ. |
| Thiên Lộ Ảnh | Bóng một lữ khách trùm áo choàng trắng xám, nón lá, không lộ mặt, ngón tay đặt lên môi ra dấu im lặng. |
| Thực Thạch Vệ | Tượng vệ binh bằng đá trắng ngà bóng như gương, cạnh vát phẳng phản chiếu ánh sáng, không mặt, tay cầm khiên phẳng sáng loáng hướng về người chơi. |
| Tinh Sư | Pháp sư gầy áo chàm sẫm thêu chòm sao bạc, mũ cao, mặt che mạng mỏng, hai tay nâng một hồn thiên nghi nhỏ bằng đồng đang sáng. |
| Tịnh Thủy Giao | Giao long nhỏ không sừng, vảy trong như thủy tinh lam nhạt nhìn thấy xương sáng bên trong, thân cuộn quanh một quả cầu nước làm khiên. |
| Tinh Uyên Vệ | Vệ binh giáp đen khảm sao, vai giáp rất lớn, cầm chùy cán dài đầu là khối thiên thạch, giơ cao hai tay chuẩn bị giáng. |
| Tinh Vân Lang | Sói thân kết từ mây tinh vân tím lam, khung xương sáng là các điểm sao nối nhau như chòm sao, mắt trắng. |
| Toái Tinh Thú | Thú bốn chân thân ghép từ mảnh tinh thể vỡ sắc cạnh màu tím khói, các mặt phẳng bóng như gương, lõi sáng trắng lộ qua khe. |
| Tuyết Viên | Vượn tuyết vai rất rộng, lông trắng dày, mặt và bàn tay da xám lam, hai tay nắm chặt giơ cao quá đầu chuẩn bị giáng chùy. |
| U Minh Điệt | Đỉa khổng lồ thân dày bóng nhớt màu đen tím, bụng đỏ sẫm, miệng tròn nhiều vòng răng. |
| U Quang Ngư | Cá biển sâu lơ lửng trong không trung, thân đen dẹt, hàm răng kim, cần câu trên đầu treo một quả cầu sáng trắng lam chói. |
| Vấn Đạo Giả | Tu sĩ trung niên áo vải trắng giản dị ngồi xếp bằng lơ lửng, trước mặt là một mặt nước phẳng dựng đứng như gương. |
| Vẫn Thạch Quy | Rùa mai là một khối thiên thạch đen rỗ cháy sém, khe nứt sáng cam, bốn chân có vuốt dài sắc bất thường, đầu nhỏ nhanh nhẹn vươn ra cắn. |
| Vân Xà | Rắn dài mảnh như dải mây, vảy trắng xám chuyển lam, bờm lông tơ như mây dọc sống lưng, không cánh, thân uốn lượn lơ lửng. |
| Vô Danh Kiếm Linh | Một thanh cổ kiếm sứt mẻ lơ lửng tự cầm lấy mình bằng một bàn tay khói, quanh lưỡi kiếm các sợi sáng đỏ nhạt hút vào. |
| Vô Diện Tăng | Tăng nhân cao gầy áo đen dài, đầu trọc, mặt phẳng trơn không ngũ quan, hai bàn tay khô héo chắp trước ngực tỏa khói xám làm héo úa. |
| Vô Thanh Vệ | Vệ binh đá trắng xám không miệng, giáp trơn không hoa văn, khiên chữ nhật lớn và kiếm thẳng. Mọi đường nét tĩnh và vuông. |
| Xích Sa Hạt | Bọ cạp cỡ con bê, giáp đỏ gạch dày nhiều đốt, hai càng to, đuôi cong cao quá lưng với ngòi đen tím nhỏ giọt độc. |
| Yêu lang | Yêu lang màu xám lam, thân thon cơ bắp, bờm hơi dựng, mắt ngọc nhạt, vuốt sẫm, vài vệt linh văn rất tiết chế trên vai. |

Nguồn: [SRC-11](#src-11-sổ-hình-ảnh-của-game).

[Về mục lục](#mục-lục)

### 14.5. Boss khu vực và boss thế giới

Trạng thái nguồn: Hồ sơ hình ảnh và tên gọi.

Những chi tiết như phiến băng quanh cổ Hàn Vụ Xà Mẫu, hạch ngọc trên ngực Trấn Sơn Thạch Linh hay thân cây rỗng của Cổ Mộc Tâm Ma giúp nhận ra đúng đối thủ.

#### 22 boss

| Tên | Dấu hiệu nhận biết |
| --- | --- |
| Âm Hư Hải Chủ | Thủy quái vương nửa người nửa giao long, thân trên là nam nhân da xám lam tóc dài như rong, mũ miện san hô đen, cầm đinh ba. Thân dưới là đuôi giao long cuộn. Vai có vòng nước đen xoáy lấm tấm sao. Mắt sáng trắng khi cuồng nộ. |
| Cổ Mộc Thụ Yêu | Cây cổ thụ sống khổng lồ, thân nghiêng, mặt người già khắc trong vỏ cây, hai cành lớn làm tay, tán lá sẫm thưa. Hốc giữa ngực chứa hạch nhựa hổ phách phát sáng, được mô tả là nguồn tự hồi. Rễ lớn bám tỏa hai bên. |
| Dương Thực Đảo Vương | Cự nhân đá vàng nhạt bán trong suốt, nửa thân là đá thật nửa thân còn là ánh sáng chưa đặc lại, vương miện tia nắng, ngực có lõi mặt trời nhỏ. Một tay nâng đèn mặt trời hút sáng, tay còn lại buông dài hóa tro. |
| Hàn Vụ Xà Mẫu | Mãng xà khổng lồ, nửa thân trước dựng cao, vảy trắng lam, cổ bành như mang rắn hổ kết bằng các phiến băng trong suốt tạo thành lớp khiên, vương miện gai băng, mắt lam lạnh. Thân sau cuộn quanh cụm tinh thể băng. |
| Huyết Sa Tướng Quân | Tướng quân vong linh cưỡi trên xác chiến mã giáp sắt, giáp đen đỏ nhiều lớp, mũ trụ có sừng gãy một bên, áo choàng rách. Cầm trường kích lưỡi rộng chĩa xuống, sau lưng cắm ba lá cờ lệnh rách. |
| Không Huyền Uyên Chủ | Thực thể khoác áo choàng là chính vực sao. Bên trong áo không có thân mà là khoảng không sâu hút với một con mắt sáng duy nhất. Vai mang giáp gồm các vành sao xoay, một tay xương dài cầm lưỡi hái mảnh. |
| Không Kiếp Đài Chủ | Đạo nhân ngồi tĩnh tọa trên đài đá tròn, áo bào xám tro, tóc búi, mặt bình thản mắt nhắm. Sau lưng chín vòng tro tàn của chín kiếp xếp như hào quang, trước mặt một tấm gương đá đen lơ lửng. |
| Không Linh Đảo Tôn | Lão nhân tóc râu trắng dài ngồi câu trên một hòn đảo nhỏ lơ lửng có một cây tùng, áo vải thô xám, cần câu thả dây sáng xuống hư không. Dây câu hút linh lực. Sau vẻ ngoài hiền là một bóng đổ lớn, dị dạng. |
| Không Niết Liệt Chủ | Cự nhân thân nứt toác nhiều đường, trong khe nứt là hư không tím sẫm lấm tấm sao. Đầu đội mũ sừng, hai tay cầm hai nửa của một thanh cự kiếm gãy nối nhau bằng tia sáng. |
| Khuy Niết Tinh Quân | Tinh quân cao gầy áo bào dệt từ bầu trời sao, mặt che sau một đĩa tinh bàn tròn đục lỗ, sau lưng vòng hào quang gồm bảy mảnh tinh thể xếp thành giáp, hai tay cầm thước sao dài như kiếm. |
| Lạc Hà Lôi Bằng | Đại bàng khổng lồ có sải cánh rộng, lông đen tím, lông ống cánh viền sáng lam trắng, mào lông dựng, mỏ và vuốt vàng cổ. Hai cánh giương, thân chúi và mắt sáng trắng báo bão sét. |
| Tàn Nguyệt Thủ Tướng | Tướng quân vong linh cao lớn, giáp vảy bạc xỉn phủ áo choàng rách màu chàm, mũ trụ có mào hình trăng khuyết, mặt là bóng tối với hai mắt bạc. Đại đao cong như trăng khuyết giơ chéo sau vai báo động tác kết liễu. |
| Thiên Khuyết Điện Chủ | Chủ điện uy nghi ngồi trên ngai đá mây vỡ lơ lửng, long bào trắng vàng cổ nhiều lớp, mũ miện có rèm ngọc che nửa mặt, bốn tay cầm kiếm, ấn ngọc, cờ lệnh và hồn thiên nghi. |
| Thủ Lộ Nhân | Người gác đường cao lớn khoác áo tơi dài màu tro, nón rộng vành, mặt khuất trong bóng chỉ thấy cằm râu bạc. Đứng chắn giữa một bậc thềm đá, hai tay chống một cây trượng gỗ thô. Sau lưng có bốn món binh khí cắm đất gồm kiếm, kích, đỉnh nhỏ và gương. |
| Tiên Linh Tàn Niệm | Hư ảnh một tiên nhân ngồi kiết già lơ lửng, đạo bào trắng ngà rộng, tóc dài bạc, khuôn mặt bị che bởi quầng sáng nhạt. Sáu mảnh ngọc bia xoay quanh thành lớp bảo vệ cần phá. Sau lưng có cổ kiếm dựng đứng. |
| Tịnh Niết Cung Chủ | Nữ cung chủ đoan nghiêm ngồi trên đài sen nước, xiêm y trắng lam nhiều tầng tan thành dòng nước ở gấu, mũ phượng ngọc, mắt nhắm. Gương nước trước ngực gắn với phản đòn, quanh thân có sáu cánh băng. |
| Toái Niết Tinh Hài | Bộ hài cốt khổng lồ của một tinh thú, xương bằng tinh thể tím đen, giữa lồng ngực treo một ngôi sao vỡ làm đôi vẫn cháy, các mảnh xương vụn trôi quanh như vành đai. |
| Trấn Sơn Thạch Linh | Cự tượng đá cổ cao lớn, thân ghép từ phiến đá núi phủ rêu, hai tay to như cột, ngực có hạch ngọc xanh phát sáng nhẹ, vai mang mảnh cổng đá vỡ. |
| U Minh Thủ Hồn | Người giữ đầm cao gầy trùm áo tơi rơm và nón rộng vành che kín mặt, đứng trên mũi một con thuyền nan mục. Nâng sào treo đèn hồn màu lục gắn với cơ chế hút hồn. |
| Vấn Tâm Phán Quan | Phán quan cao lớn áo quan dài màu chàm đen viền bạc, mũ cánh chuồn cổ, mặt là mặt nạ gương phẳng không có ngũ quan. Cầm cuộn sổ mở và bút lông lớn như kích, sau lưng treo ba gương băng. |
| Vụ Lang Vương | Sói đầu đàn to gấp đôi yêu lang thường, lông xám bạc, bờm dài như sương, một mắt sẹo, nanh lớn lộ rõ, linh văn ngọc chạy dọc sống lưng. Hạ thấp thân trước khi vồ, lấy vai và chân trước làm điểm báo động tác. |
| Xích Sa Bạo Quân | Chiến tướng khổng lồ nửa người nửa bọ cạp. Thân trên là người vạm vỡ mặc giáp đồng đỏ gỉ, mũ trụ có sừng, tay cầm đại phủ. Thân dưới là thân bọ cạp sáu chân với đuôi ngòi lớn vươn cao sau vai. Khe giáp ánh cam là dấu hiệu cuồng nộ được mô tả trong hồ sơ. |

#### 3 boss thế giới

| Tên | Dấu hiệu nhận biết |
| --- | --- |
| Cổ Mộc Tâm Ma | Thân cây vạn năm rỗng ruột, trong hốc là một trái tim gỗ đen đập với khuôn mặt méo mó hiện trên đó, rễ đen vươn như tay, tán cây khô không lá treo các lồng đèn bào tử tím. |
| Hư Không Thôn Thú | Cự thú thân như cá voi không mắt lơ lửng, da đen tím lấm tấm sao, hàm khổng lồ nhiều lớp răng mở ra một xoáy hư không, hai chi trước là vuốt lưỡi liềm dài. Lưng có gai tinh thể. |
| Lôi Uyên Giao | Giao long khổng lồ vươn nửa thân lên từ vực, vảy đen lam, bờm và râu là tia sáng lam trắng, sừng nhánh như san hô sét, miệng há tụ cầu sét. |

Nguồn: [SRC-11](#src-11-sổ-hình-ảnh-của-game).

[Về mục lục](#mục-lục)

### 14.6. Hóa thân thí luyện và đại kiếp

Trạng thái nguồn: Hồ sơ hình ảnh và tên gọi.

Trong bản mô tả hình ảnh, có thử thách mang hình dáng của chính tu sĩ, cũng có thử thách hiện thành cánh cổng, cơn lốc hay những thân ảnh phàm nhân.

#### 15 đối thủ thí luyện

| Tên | Dấu hiệu nhận biết |
| --- | --- |
| Âm Hư Thí Luyện Ảnh | Bóng tu sĩ màu đen lam phủ lớp giáp băng mỏng, cầm trường kiếm bóng, quanh chân nước đen. |
| Đan Hỏa Phản Phệ | Ngọn lửa đan vàng cam hình thú dữ bốc lên từ một lò đan đồng nứt, mắt trắng, vuốt lửa vươn ra. |
| Đạo Kính Ảnh | Hình người bằng gương bạc lỏng, bề mặt phản chiếu, dáng tu sĩ đứng thế thủ kiếm. Đường nét tối giản, không mặt, vài mảnh gương vỡ trôi quanh vai. Hình tượng này dùng cho những trận đối đầu với chính mình. |
| Đạp Thiên Thí Luyện Ảnh | Bóng tu sĩ áo trắng xám rất giản dị, gần như người thật nhưng không có bóng đổ và không có mặt. Một tay nâng ngọn đèn nhỏ. |
| Dương Thực Thí Luyện Ảnh | Bóng tu sĩ bằng ánh sáng vàng nhạt nửa đặc nửa rỗng, ngực mang gương sáng, tay kết ấn. |
| Hồng Trần Chấp Niệm | Bóng mờ gồm ba dáng người phàm chồng lên nhau kết bằng khói đỏ nâu, tay níu về phía trước, quanh là những sợi chỉ đỏ quấn. |
| Không Huyền Thí Luyện Ảnh | Bóng tu sĩ áo choàng vực sao, bên trong áo là khoảng tối có một con mắt sáng, tay cầm kiếm đen. |
| Không Kiếp Thí Luyện Ảnh | Bóng tu sĩ bằng tro xám đang cháy âm ỉ, tàn tro bay ngược lên, vai quấn sét xám trắng. |
| Không Linh Thí Luyện Ảnh | Bóng tu sĩ chỉ có đường viền sáng trắng, bên trong trong suốt, trước ngực một vòng gương. |
| Không Niết Thí Luyện Ảnh | Bóng tu sĩ đen viền tím bị cắt lệch thành lát so le, khoác giáp mảnh hư không, cầm kiếm gãy. |
| Khuy Niết Thí Luyện Ảnh | Bóng tu sĩ dệt từ tinh vân tím lam, các điểm sao nối thành kinh mạch, tay cầm kiếm sao. |
| Tâm Ma | Bản sao tối của tu sĩ người chơi. Cùng dáng người và kiểu áo với người chơi nhưng toàn thân màu mực đen tím, mắt đỏ son, tóc xõa, viền thân bốc khói đen. Cầm kiếm bóng tối. |
| Tiên Linh Thí Khôi | Khôi lỗi ngọc trắng cao thanh mảnh hơn Ngọc Khôi Lỗi, khớp vàng, ngực khảm gương ngọc tròn, tay cầm kiếm ngọc. Thủ thế chuẩn mực như người dạy kiếm. |
| Tịnh Niết Thí Luyện Ảnh | Bóng tu sĩ bằng nước trong, tóc và tay áo như dòng chảy, vai quấn tia sét mảnh. |
| Toái Niết Thí Luyện Ảnh | Bóng tu sĩ thân tinh thể nứt vỡ màu tím khói, một tay nâng lồng đèn sao tắt. |

#### Ba hình tượng cửa ải

| Tên | Dấu hiệu nhận biết |
| --- | --- |
| Chứng Đạo Ảnh | Một cánh cổng đá cao đơn sơ lơ lửng, trong khung cổng là dáng một người mặc áo trắng quay lưng lại nửa bước, ánh sáng nhạt tràn qua khe cổng. |
| Huyền Kiếp | Hóa thân của thiên kiếp. Một vòng xoáy mây đen đứng thẳng có chín vòng đồng tâm, ở giữa là một con mắt trời lạnh lùng. Từ vành ngoài vươn xuống chín sợi xích sáng mang chín màu nguyên tố. |
| Thiên Nhân Ngũ Suy | Hình tượng một thiên nhân đang suy tàn. Dáng người cao ngồi lơ lửng, hoa đội đầu héo rũ, xiêm y trắng ngả ố và rách dần, da nứt như sứ, hào quang sau lưng tắt mất nửa vòng, năm cánh hoa úa trôi quanh. |

Nguồn: [SRC-11](#src-11-sổ-hình-ảnh-của-game).

[Về mục lục](#mục-lục)

### 14.7. Đồ giám 25 cảnh chiến đấu

Trạng thái nguồn: Hồ sơ hình ảnh và tên gọi.

Các cảnh chiến đấu có dấu hiệu địa hình và kiến trúc riêng, từ bìa rừng Thanh Khê đến Thiên Uyên và Đạp Thiên Chi Lộ. Mô tả giúp nhận ra khu vực trên màn hình game.

#### Bối cảnh chiến đấu, đấu trường và cửa ải

| Tên | Dấu hiệu nhận biết |
| --- | --- |
| Âm Hư Hải Vực | Mặt biển đen phẳng lặng dưới bầu trời không trăng, sao chìm sáng lờ mờ dưới mặt nước, sàn đấu là dải đá ngầm nổi. Xa xa các cột nước đen dựng đứng. |
| Bìa rừng Thanh Khê | Suối nhỏ, bãi cỏ phẳng, rừng trúc và cây cổ thụ trong sương mỏng, xa có mái nhà thôn và núi mờ. |
| Cổ Mộc Cấm Địa | Rừng cổ thụ khổng lồ, thân cây to như tháp phủ rêu, rễ nổi, dây phong ấn bằng thừng cũ treo bùa giấy rách giữa các thân cây. Ánh sáng lục lọt qua tán dày, bào tử sáng lơ lửng. |
| Đạp Thiên Chi Lộ | Con đường bậc thang đá trắng rộng chạy ngang rồi vươn lên xa vào ánh sáng nhạt, hai bên là khoảng không trắng xám không có gì, vài bậc đá vỡ trôi. |
| Đấu trường | Sân đấu tròn lát đá xám trong một tông môn, lan can đá thấp, khán đài bậc thang trống ở hậu cảnh, cờ phướn ngọc lam và đỏ son hai bên, hai trống lớn. Nắng chiều xiên. |
| Dương Thực Tinh Đảo | Mặt một hòn đảo đá vàng nhạt lơ lửng, các đảo khác trôi ở xa nối nhau bằng cầu ánh sáng, một ngôi sao trắng chói thấp sát chân trời, bóng đổ gắt và dài. |
| Hàn Vụ Cốc | Thung lũng hẹp giữa hai vách đá xám lam, sương lạnh trôi ngang tầm gối, mặt đất tuyết mỏng lẫn đá, xa xa hồ băng và các cột tinh thể băng lam nhạt. Trời trắng xám. |
| Huyết Sa Chiến Trường | Bãi chiến trường cũ cát đỏ sẫm, giáo gãy và cờ rách cắm rải rác ở hậu cảnh, bánh xe chiến xa vỡ, trời đỏ đục chiều tà, khói mỏng. |
| Không Huyền Tinh Uyên | Gờ đá hẹp bên miệng một vực sao không đáy, bên dưới là xoáy sao chậm, vách vực có các bậc đá xoắn ốc đi xuống, ánh sáng hắt từ dưới lên. |
| Không Kiếp Đạo Đài | Đài đá tròn rộng trơn nhẵn giữa khoảng không xám, chín cột đá thấp quanh rìa, tro mịn rơi rất chậm, không gió, không mây. |
| Không Linh Phù Đảo | Bãi cỏ sáng nhạt trên một đảo nổi yên bình, cây tùng và thác nước đổ vào hư không, nhiều đảo nhỏ trôi xa dần trong sương trắng. |
| Không Niết Liệt Cốc | Hẻm đá đen hai bên, không gian phía sau bị nứt thành các mảng so le như kính vỡ lộ hư không tím sẫm, đá vụn trôi ngược lên. |
| Khuy Niết Tinh Vực | Bệ đá phẳng trôi giữa dải tinh vân tím lam hồng, bụi sao trôi ngang, vài thiên thạch nhỏ ở xa, với dải sáng ngang đường chân trời. |
| Lạc Hà Sơn Mạch | Sống núi đá trơ trọi trên tầng mây, các đỉnh nhọn xa xa, mây dông tím sẫm cuộn, vài tia chớp nhỏ trong mây ở rất xa, ráng chiều cam mỏng sát chân trời. |
| Tàn Nguyệt Cổ Thành | Quảng trường lát đá nứt trong một tòa thành đổ, tường thành sập và cổng vòm gãy ở hậu cảnh, trăng khuyết lớn mờ sau mây mỏng, ánh bạc lam. |
| Thí Luyện Đài | Không gian nội tâm dùng cho thử thách đột phá. Sàn nước nông phẳng như gương phản chiếu, một vòng trận pháp sáng nhạt dưới mặt nước, hậu cảnh là màn sương mực loãng với vài cột đá mờ. |
| Thiên Khuyết Cổ Điện | Sân đá trắng trên tầng mây, cổng lầu hai tầng và hành lang cột vàng nhạt đã bạc màu ở hậu cảnh, cầu đá gãy vươn ra mây, trời xanh thẳm lấm tấm sao ban ngày. |
| Thiên Uyên | Miệng một vực lớn giữa núi, bờ vực đá rộng làm sàn đấu, mây dông xoáy phía trên, ánh sáng lạnh rọi từ tâm xoáy xuống, cột đá khắc phong ấn gãy đổ quanh bờ. |
| Tiên Linh Phế Khư | Sân điện tông môn đổ nát lát ngọc thạch nứt, cột ngọc gãy, bia đá vỡ, bậc thềm dẫn lên điện chính sụp mái ở xa, linh quang trắng lục nhạt còn vương như sương. |
| Tịnh Niết Thủy Cung | Đại sảnh cung điện dưới nước trong vắt, sàn ngọc lam, cột lưu ly, vòm trần thấy mặt biển sao phía trên, các tia sáng xuyên xuống, san hô trắng. |
| Toái Niết Phế Tinh | Bề mặt một ngôi sao vỡ. Nền đá đen nứt lộ khe sáng tím, các mảng vỏ sao trôi lơ lửng ở hậu cảnh, lõi sao vỡ đôi còn cháy ở xa. |
| U Minh Đàm | Đầm lầy tĩnh lặng, mặt nước đen phẳng như gương, bờ đất bùn nổi làm sàn đấu, cây chết trơ cành, sương lục mỏng, vài đốm lửa ma xanh ở rất xa. |
| Vấn Tâm Nhai | Mỏm đá bằng trên vách núi dựng đứng, một cây tùng cô độc, biển mây bên dưới, vách đối diện khắc lờ mờ các vạch cổ, trời rạng đông xám hồng. |
| Vân Thạch Sơn | Trời lạnh sáng dịu, núi tầng tầng xa trong sương, cổng đá cổ ở trung cảnh, sân đá phẳng cạnh cổng cổ. |
| Xích Sa Hoang Nguyên | Hoang mạc cát đỏ gạch, cồn cát lượn thấp, vài trụ đá phong hóa và xương thú lớn nửa vùi ở xa, trời vàng cam bụi, hơi nóng làm nhòe đường chân trời. |

Nguồn: [SRC-11](#src-11-sổ-hình-ảnh-của-game).

[Về mục lục](#mục-lục)

### 14.8. Nguyên liệu, đan dược và trang bị cơ bản

Trạng thái nguồn: Hồ sơ hình ảnh và tên gọi.

Các biểu tượng biểu thị tiền và điểm, trang bị, đan dược, vật liệu vùng và chứng vật của boss. Tên trong bảng được giữ theo hồ sơ dự án. Cột trạng thái ghi nhận mức hoàn thiện của hình ảnh tại nguồn.

#### Đơn vị tiền và điểm

| Tên | Dấu hiệu nhận biết |
| --- | --- |
| Linh thạch | Một viên linh thạch xanh ngọc bán trong, dạng tinh thể tự nhiên có mặt vỡ rõ, ánh sáng phát từ lõi rất nhẹ. |
| Điểm đấu trường | Đồng thẻ bài tròn bằng đồng đỏ, mặt khắc nổi hai thanh kiếm bắt chéo, dây tua đỏ son. |
| Điểm cảm ngộ | Một ngọn đèn dầu nhỏ bằng đồng với ngọn lửa trắng ngà hình giọt nước, quanh lửa một vòng sáng mảnh. |
| Cống hiến tông môn | Lệnh bài ngọc lam hình chữ nhật bo góc, khắc nổi hình núi ba đỉnh, dây tua vàng cổ. |

#### Biểu tượng trang bị

| Tên | Dấu hiệu nhận biết |
| --- | --- |
| Vũ khí | Một thanh kiếm thẳng lưỡi mảnh, chuôi quấn vải, đặt chéo. |
| Pháp y | Một bộ pháp y gấp gọn, cổ áo giao lĩnh, viền đơn giản. |
| Mũ và trâm | Một chiếc quan nhỏ buộc tóc kèm trâm. |
| Hộ oản | Một đôi hộ oản da có đai buộc. |
| Đai lưng | Một chiếc đai lưng cuộn tròn, khóa kim loại cũ. |
| Giày | Một đôi giày vải cổ cao mũi hơi cong. |
| Nhẫn | Một chiếc nhẫn trơn có một mặt đá nhỏ. |
| Ngọc bội | Một miếng ngọc bội tròn dẹt có dây tua. |
| Trận kỳ | Lá cờ tam giác nhỏ màu chàm trên cán ngắn có mũi nhọn để cắm đất, giữa cờ một vòng tròn trận pháp trừu tượng. |
| Quyền sáo | Một đôi găng sắt bọc tới cổ tay đặt chồng chéo, khớp ngón nổi, đai da. |
| Hồn đăng | Đèn lồng kim loại sáu mặt có quai xách, bên trong đốm lửa lam nhạt. |
| Pháp trượng | Trượng gỗ sẫm dài đặt chéo, đầu trượng ôm một viên châu lam, hai vòng đồng. |

#### Vật phẩm có tên và mẫu hình cơ bản

| Tên | Dấu hiệu nhận biết | Trạng thái theo hồ sơ hình ảnh |
| --- | --- | --- |
| Bạo Quân Tâm | Khối hạch hình trái tim bằng đá đỏ sẫm bọc mảnh giáp đồng gỉ, khe nứt sáng cam. | Đã ghi nhận tích hợp |
| Cổ Mộc Chi | Khối nhựa cây hổ phách sẫm còn dính mẩu vỏ cây, bên trong một chiếc lá nhỏ. | Đã ghi nhận tích hợp |
| Da thú | Một tấm da thú xám nâu cuộn lỏng, buộc dây gai, mép lông lộ ra. | Đã ghi nhận tích hợp |
| Đại Tụ Linh Đan | Viên đan lớn hơn màu ngọc lam đậm trong hộp gỗ sơn viền vàng cổ, hai vòng đan văn, làn linh khí rõ hơn Tụ Linh Đan. | Đã ghi nhận tích hợp |
| Đan đột phá Trúc Cơ | Một viên đan vàng cổ có ba đường vân xoáy, tỏa khí ngọc rất nhẹ, trông quý hơn hẳn Dưỡng Khí Đan. | Đã ghi nhận tích hợp |
| Dưỡng Khí Đan | Một viên đan tròn màu trắng ngà có vân xanh nhạt, đặt trên mảnh lá khô nhỏ. | Đã ghi nhận tích hợp |
| Hạch đá | Một hạch đá tròn nứt vỡ, lõi ngọc xanh sáng dịu lộ qua khe nứt. | Đã ghi nhận tích hợp |
| Hàn Tinh | Cụm ba tinh thể băng lam nhạt mọc từ một mẩu đá xám, mặt cắt sắc, lõi sáng trắng. | Đã ghi nhận tích hợp |
| Hộ Thân Trận Bàn | Đĩa trận nhỏ bằng sắt xám khảm đồng, mặt khắc vòng tròn đồng tâm và bốn chốt ngọc lam ở bốn hướng. | Đã lập yêu cầu vẽ |
| Hóa Thần Đan | Đan đột phá. Viên đan tím nhạt trên đế ngọc nhỏ, ba vòng đan văn, làn khói hình xoắn ốc. | Đã ghi nhận tích hợp |
| Hồi Nguyên Đan | Viên đan lục ngọc ấm trong hộp gỗ nhỏ mở nắp, một vòng đan văn, quanh viên đan một làn khí lục nhạt xoắn lên. | Đã lập yêu cầu vẽ |
| Hồn Lộ | Lọ sứ nhỏ cổ thon đựng sương lục nhạt phát sáng, nút gỗ, một giọt đọng ở miệng lọ. | Đã ghi nhận tích hợp |
| Huyết Thiết | Thỏi sắt thô đen với vân đỏ sẫm ngấm vào như mạch máu. | Đã ghi nhận tích hợp |
| Kết Kim Đan | Đan đột phá. Viên đan vàng kim trên đế ngọc nhỏ, ba vòng đan văn, làn linh khí mỏng. | Đã ghi nhận tích hợp |
| Linh thảo | Một gốc linh thảo ba lá xanh ngọc, gân lá sáng nhạt, rễ còn dính chút đất. | Đã ghi nhận tích hợp |
| Lôi Bằng Hạch | Viên hạch tím đen hình trứng, bên trong một tia sét lam trắng bị giam. | Đã ghi nhận tích hợp |
| Lôi Vũ | Một chiếc lông vũ lớn đen tím, sống lông sáng lam trắng, đầu lông toé hai tia điện rất nhỏ. | Đã ghi nhận tích hợp |
| Mảnh bản nguyên | Mảnh tinh thể không đều trong suốt, bên trong năm sợi sáng năm màu xoắn vào nhau. | Đã ghi nhận tích hợp |
| Nanh sói | Một chiếc nanh sói lớn màu ngà, cong, gốc nanh có linh văn ngọc mờ. | Đã ghi nhận tích hợp |
| Ngưng Anh Đan | Đan đột phá. Viên đan đỏ son nhạt trên đế ngọc nhỏ, ba vòng đan văn, bên trong thấp thoáng bóng một hài nhi ngồi rất nhỏ và trừu tượng. | Đã ghi nhận tích hợp |
| Phán Quan Kính | Gương đồng tròn nhỏ có tay cầm, mặt gương nứt một đường, viền chàm bạc. | Đã ghi nhận tích hợp |
| Tàn Nguyệt Phiến | Mảnh đá mỏng hình trăng khuyết màu bạc lam, mép vỡ, mặt phẳng ánh trăng. | Đã ghi nhận tích hợp |
| Tàn Niệm Ấn | Mảnh ngọc bia trắng ngà vỡ, trên mặt một phù văn trừu tượng sáng lục nhạt. | Đã ghi nhận tích hợp |
| Thiên Khuyết Thược | Chìa khóa cổ dài bằng vàng nhạt, đầu chìa hình đám mây, thân khảm một hạt ngọc lam. | Đã ghi nhận tích hợp |
| Thiết khoáng | Một khối thiết khoáng xám sẫm góc cạnh, có vân kim loại ánh lam. | Đã ghi nhận tích hợp |
| Thủ Hồn Đăng | Lồng đèn nhỏ bằng đồng xanh gỉ, bên trong đốm lửa hồn lục, quai cong. | Đã ghi nhận tích hợp |
| Thủ Tướng Ấn | Ấn tín bằng bạc xỉn, núm ấn hình trăng khuyết, mặt ấn quay nghiêng khuất. | Đã ghi nhận tích hợp |
| Thụ Yêu Chủng | Hạt cây to bằng nắm tay vỏ nâu sần, nứt một đường lộ mầm xanh lục sáng. | Đã ghi nhận tích hợp |
| Tị Lôi Phù | Lá bùa giấy vàng hình chữ nhật đứng, giữa vẽ một vòng tròn bao tia sét bị khóa bằng nét son trừu tượng, góc dưới buộc sợi chỉ lam. | Đã lập yêu cầu vẽ |
| Tiên Linh Đan | Đan đột phá. Viên đan trắng lục như ngọc trên đế ngọc nhỏ, ba vòng đan văn, hào quang trắng rất mỏng. | Đã ghi nhận tích hợp |
| Tiên Linh Ngọc | Miếng ngọc lục nhạt hình giọt nước, trong mờ, quầng sáng trắng rất mỏng sát mép. | Đã ghi nhận tích hợp |
| Tinh Thần Phiến | Mảnh sao rơi hình đa giác lệch màu chàm, mặt cắt lấm tấm điểm sáng vàng. | Đã ghi nhận tích hợp |
| Tụ Linh Đan | Viên đan lục nhạt trong một hộp gỗ nhỏ mở nắp, một vòng đan văn. | Đã ghi nhận tích hợp |
| Tướng Quân Kỳ | Lá cờ lệnh tam giác đỏ sẫm rách mép cuộn một phần quanh cán gãy, hoa văn trơn. | Đã ghi nhận tích hợp |
| Vấn Đỉnh Đan | Đan đột phá. Viên đan chàm sẫm điểm vàng trên đế ngọc nhỏ, ba vòng đan văn, đỉnh viên đan có một điểm sáng. | Đã ghi nhận tích hợp |
| Vấn Tâm Thạch | Viên đá xám tròn nhẵn như đá suối, giữa có một lỗ thủng tròn nhìn xuyên qua. | Đã ghi nhận tích hợp |
| Xà Mẫu Lân | Một chiếc vảy rắn lớn trắng lam hình khiên, mép trong suốt như băng. | Đã ghi nhận tích hợp |
| Xích Sa | Túi vải nhỏ mở miệng đựng cát đỏ gạch, vài hạt sáng cam như than hồng rơi ra. | Đã ghi nhận tích hợp |

Nguồn: [SRC-11](#src-11-sổ-hình-ảnh-của-game).

[Về mục lục](#mục-lục)

### 14.9. Chiêu thức và kỹ năng pháp bảo

Trạng thái nguồn: Hồ sơ hình ảnh và tên gọi.

Màu và hình giúp đọc nhanh bộ kỹ năng. Hồn Ấn có ngọn lửa xanh trong vòng tròn, Phá Trận Quyền là nắm đấm xuyên khiên, còn Thiên Lôi Giáng là cột sét từ trên cao.

#### 26 biểu tượng chiêu thức

| Tên | Dấu hiệu nhận biết |
| --- | --- |
| Cấm Ấn | Lá bùa giấy vàng dán chéo, trên bùa một vòng phong ấn đỏ son trừu tượng. |
| Chấn Sơn | Bàn chân dậm xuống đất, mặt đất nứt tỏa ra ba đường và đá bật lên. |
| Dẫn Điện | Ba điểm sáng nối với nhau bằng dây sét mảnh thành hình tam giác. |
| Dẫn Hồn | Bàn tay mảnh dẫn một đốm hồn lục nhạt có đuôi dài uốn lượn. |
| Đòn đánh cơ bản | Một đường chém đơn ngắn màu trắng ngà. |
| Hộ Mạch | Dáng người ngồi thiền tối giản, kinh mạch sáng lục chạy dọc thân. |
| Hồi Phong | Một vòng kiếm quang quét ngang hình lưỡi liềm rộng, gợi gió xoáy gợi đòn diện rộng. |
| Hồn Ấn | Dấu ấn tròn màu lục lam có hình ngọn lửa hồn ở giữa, in chìm lên nền tối. |
| Hồn Bạo | Đốm hồn nổ tung thành vòng sáng lục trắng với các mảnh hồn văng ra. |
| Kiếm Ấn | Một dấu ấn hình mũi kiếm khắc trong vòng tròn mảnh, phát sáng ngọc để đánh dấu mục tiêu. |
| Liên Hoàn Cấm | Ba lá bùa nối nhau bằng xích sáng thành vòng. |
| Lôi Tiễn | Một mũi tên bằng sét lam trắng bay chéo, đuôi phân nhánh ngắn. |
| Lôi Võng | Tấm lưới sét mắt cáo chụp xuống, các nút lưới sáng. |
| Nhất Tuyến Trảm | Một đường chém thẳng, sáng trắng ngà viền đỏ son rất mảnh gợi đòn kết liễu. |
| Nhiếp Phách | Bàn tay ma nắm chặt, giữa các ngón rò rỉ khói hồn bị bóp nghẹt. |
| Phá Cấm Bạo | Vòng trận pháp vỡ tung từ tâm, mảnh bùa cháy bay ra. |
| Phá Giáp | Mũi kiếm đâm vỡ một tấm giáp đá, mảnh vỡ bật ra gợi phá phòng ngự. |
| Phá Trận Quyền | Nắm đấm bọc sáng vàng cổ đấm vỡ một tấm khiên tròn. |
| Phản Chấn | Tấm khiên tròn có gai, một mũi tên đập vào bật ngược lại. |
| Phi Kiếm | Một thanh phi kiếm bạc ngọc lao chéo từ trái dưới lên phải trên, một vệt kiếm khí đơn rõ phía sau. |
| Phong Mạch | Hai sợi xích sáng lam bắt chéo khóa một điểm sáng ở giữa. |
| Thiên Lôi Giáng | Một cột sét lớn giáng thẳng từ mây xuống, chân cột tóe sáng. |
| Thiết Cốt | Cánh tay gập khoe cơ, bên trong thấy khung xương bằng sắt xám ánh kim. |
| Tĩnh Điện Hộ Thể | Quả cầu khiên trong suốt lam nhạt, mặt ngoài chạy các tia điện nhỏ. |
| Tụ Linh Trận | Trận đồ tròn nhìn hơi nghiêng với bốn cờ nhỏ ở bốn góc, linh khí bốc lên từ tâm. |
| U Ảnh | Bóng người mờ màu chàm bám sau lưng một hình người nhỏ sáng hơn. |

#### 5 kỹ năng pháp bảo

| Tên kỹ năng | Dấu hiệu nhận biết | Trạng thái theo hồ sơ hình ảnh |
| --- | --- | --- |
| Dẫn Hồn Chiếu | Chiếc đèn lồng ở tâm tỏa các đốm hồn lục lam bay ra theo vòng xoáy. | Đã lập yêu cầu vẽ |
| Kiếm Hoàn Trảm | Vòng tròn gồm nhiều lưỡi kiếm sáng lam tỏa ra từ một quả cầu nhỏ ở tâm. | Đã ghi nhận tích hợp |
| Lôi Châu Chấn | Viên châu tím ở tâm phóng các nhánh sét ra tám hướng. | Đã ghi nhận tích hợp |
| Trấn Ấn | Chiếc ấn vuông đen khổng lồ giáng thẳng từ trên xuống, bên dưới vòng chấn động vàng cổ. | Đã ghi nhận tích hợp |
| Trận Bàn Phong Cấm | Đĩa trận chín ô phóng chín sợi xích sáng tỏa ra khóa xuống. | Đã lập yêu cầu vẽ |

Nguồn: [SRC-11](#src-11-sổ-hình-ảnh-của-game).

[Về mục lục](#mục-lục)

### 14.10. Nội tại, ý cảnh và trạng thái chiến đấu

Trạng thái nguồn: Hồ sơ hình ảnh và tên gọi.

Một số tên xuất hiện ở cả nút thi triển lẫn thanh trạng thái. Chẳng hạn, Tụ Linh Trận dùng hình bốn lá cờ trên nút thi triển và hình mũi tên hướng lên ở biểu tượng trạng thái.

#### 15 nội tại

| Tên | Dấu hiệu nhận biết |
| --- | --- |
| Âm Hồn | Vầng trăng khuyết tối ôm một đốm hồn nhỏ. |
| Bất Động | Ngọn núi đá vững chãi, quanh chân núi gió và sóng rẽ sang hai bên. |
| Cấm Văn | Ngòi bút lông vẽ dở một vòng phong ấn đỏ son. |
| Cố Trận | Bốn cọc đá cắm quanh một nền vuông, nối nhau bằng tường sáng mỏng. |
| Cường Thể | Thân trên cơ bắp cách điệu màu đồng với quầng đỏ son ấm ở ngực. |
| Dư Chấn | Vòng chấn động đồng tâm lan ra từ một điểm nứt, vòng ngoài vỡ thành mảnh. |
| Hồn Lực | Ngọn lửa hồn lục lam cháy ổn định trong lòng hai bàn tay khum. |
| Kiếm Tâm | Một thanh kiếm thẳng đứng xuyên qua vòng tròn sáng, mũi kiếm lóe. |
| Kiếm Thể | Bóng người ngồi tĩnh tọa, một thanh kiếm dựng thẳng trùng với sống lưng gợi thân thể hòa với kiếm. |
| Lôi Tâm | Trái tim cách điệu bằng ngọc tím với một tia sét xuyên giữa. |
| Phản Kích | Bốn vạch chém xếp hàng, vạch thứ tư lớn và sáng vàng hơn hẳn. |
| Tật Phong | Ba vệt gió cong song song cuốn theo một chiếc lá. |
| Trận Tâm | La bàn trận pháp tròn nhiều vòng đồng tâm, tâm là một hạt ngọc lam. |
| Truy Hồn | Mũi kim dài kéo theo sợi chỉ sáng lục xuyên qua một đốm hồn. |
| Tụ Điện | Bình gốm cổ thắt eo chứa đầy tia sáng lam xoáy. |

#### Bốn ý cảnh

| Tên | Dấu hiệu nhận biết |
| --- | --- |
| Chân Giả ý cảnh | Hai khuôn mặt nạ chồng lệch, một đặc một trong suốt, cùng một đường nét. |
| Nhân Quả ý cảnh | Hai vòng khuyên móc vào nhau, một sáng một tối, một sợi chỉ đỏ mảnh xuyên qua cả hai. |
| Sát Lục ý cảnh | Lưỡi kiếm đỏ sẫm dựng đứng, quanh là mười vệt khí đỏ xếp thành vầng. |
| Sinh Tử ý cảnh | Vòng tròn chia đôi. Nửa là cành non nở hoa, nửa là cành khô trơ. Hai nửa nối liền thành một cành. |

#### 23 biểu tượng trạng thái

| Tên | Dấu hiệu nhận biết |
| --- | --- |
| Ảo ảnh | Hai bóng người chồng lệch nhau, một nét liền một nét đứt. |
| Cấm Ấn | Lá bùa chữ nhật đứng có một vòng tròn ở giữa. |
| Cấm kỹ năng | Hình môi khép với một vạch chéo đè lên. |
| Chảy máu | Một giọt máu đỏ son với vết cắt chéo. |
| Choáng | Ba ngôi sao nhỏ xoay vòng. |
| Cuồng nộ | Đầu sói há miệng với hai vệt đỏ. |
| Dấu kiếm | Dấu mũi kiếm nhỏ trong vòng tròn. |
| Đóng băng | Bông tuyết sáu cánh nét dày màu lam trắng. |
| Hồi phục | Một mầm lá với dấu cộng nhỏ. |
| Hồn Ấn | Đốm lửa hồn nằm trong một vòng tròn. |
| Khiên | Tấm khiên tròn nguyên vẹn màu ngọc. |
| Làm chậm | Bàn chân bị sợi tơ quấn. |
| Nghiệp | Hai vòng khuyên móc vào nhau. |
| Nhiễm điện | Tia sét gãy khúc hình chữ Z. |
| Phá giáp | Tấm khiên nứt đôi. |
| Phản Chấn | Khiên tròn có bốn gai nhọn chĩa ra. |
| Sát khí | Lưỡi kiếm ngắn với ba vệt khí bốc lên. |
| Suy hồn | Đốm lửa hồn rũ xuống với mũi tên chỉ xuống. |
| Thiết Cốt | Khúc xương chéo bằng kim loại có ánh sáng ở khớp. |
| Thiêu đốt | Ngọn lửa ba lưỡi cam đỏ. |
| Tĩnh điện | Vòng tròn khiên với hai tia điện nhỏ bên trong. |
| Tụ Linh Trận | Vòng trận pháp tròn với mũi tên chỉ lên ở tâm. |
| U Ảnh | Bóng ma nhỏ có hai mắt tròn và đuôi nhọn. |

Nguồn: [SRC-11](#src-11-sổ-hình-ảnh-của-game).

[Về mục lục](#mục-lục)

## 15. Từ điển thuật ngữ

### 15.1. Từ điển tu tiên

Trạng thái nguồn: Cẩm nang.

Tra thuật ngữ đang thấy trong game hoặc khi đọc các bảng thiết kế.

| Thuật ngữ | Ý nghĩa trong Vấn Đạo |
| --- | --- |
| Tu vi | Tiến độ tích lũy để tu luyện và đột phá. |
| Linh lực | Năng lượng thi triển kỹ năng trong chiến đấu. |
| Linh thạch | Tài nguyên kinh tế dùng trong chế tạo, nâng cấp và giao dịch. |
| Linh điền | Khu trồng dược liệu trong động phủ. |
| Điểm Cảm Ngộ | Tài nguyên phát triển ý cảnh, bản nguyên và các mốc của hệ Linh Căn theo đặc tả. Ngộ Đạo là hoạt động/hệ thống, không là một ví tiền khác. |
| Thiên tư | Gồm căn cốt, ngộ tính, đạo tâm và cơ duyên trong thiết kế gốc. |
| Công pháp | Phương pháp tu và cấu hình chiến đấu chính hoặc phụ. |
| Kinh mạch | Mạng phát triển nhân vật ở Tiên Nghịch, gồm 12 chính mạch và 8 kỳ mạch trong đặc tả. |
| Pháp bảo | Bảo vật có cơ chế kích hoạt hoặc hiệu ứng riêng. |
| Linh thú | Bạn đồng hành chiến đấu của tu sĩ. Thiết kế khởi đầu cho xuất chiến một con. |
| Đạo Lữ | Mối quan hệ có thể cung cấp trợ chiến theo chế độ. |
| Khôi lỗi | Nhóm nội dung được nhắc trong giới thiệu nhân vật. Nguồn dùng cho bản wiki này chưa đủ để liệt kê các khôi lỗi người chơi thực sự có thể sở hữu. |
| Bản nguyên | Nhánh tu hành cao tầng có thể nghiên cứu và tổ hợp. |
| Bản thể / phân thân | Hai thân gắn với Tiên Nghịch và Cầu Ma trong thiết kế du giới, mỗi thân giữ tiến độ của mình. |
| Bí cảnh | Thử thách có cấu trúc phòng và điều kiện nhận thưởng. |
| Farm | Lặp hoạt động ở một vùng để tích lũy tài nguyên. |
| Hồi chiêu (CD) | Thời gian cần chờ trước khi dùng lại kỹ năng hoặc hiệu ứng. |
| PvE / PvP | Đánh địch do game điều khiển / giao đấu với người chơi. |
| HP / Máu / Sinh lực | Lượng sinh lực. Khi bằng 0, kết quả hạ gục hoặc thất bại được xử lý theo hoạt động. |
| MP / Mana | Tài nguyên thi triển thông thường; trong Tiên Nghịch tương ứng linh lực. |
| ATK / A | Chỉ số công được kỹ năng sử dụng; cần đọc chú giải của bảng, vì công vật lý và công pháp thuật có thể tách riêng. |
| H | HP tối đa hoặc cơ sở sinh lực được quy định trong bảng hiệu ứng; không mặc định là máu hiện tại. |
| DOT | Sát thương theo thời gian. |
| Proc | Hiệu ứng phát sinh khi thỏa điều kiện kích hoạt. |
| Bound / Vật phẩm khóa | Món bị giới hạn giao dịch theo nguồn nhận và quy tắc của game. |
| Bản thể Tiên Nghịch | Nhân vật gốc giữ thành quả của chặng Tiên Nghịch khi tạo phân thân du giới. |
| Phân thân Cầu Ma | Nhân vật điều khiển tại Cầu Ma, có tiến độ Man tu riêng. |
| Ma Chướng | Tài nguyên/trạng thái của Ma Tu liên quan khả năng duy trì sát thương; cần bổ sung theo quy tắc đã nêu ngày 10/11. |
| Man tu | Hệ phát triển của Cầu Ma, dùng các cơ chế như huyết tuyến, Man văn và Man Hồn. |
| Linh căn | Một trong năm tiến độ Kim, Mộc, Thủy, Hỏa, Thổ của hệ Ngũ Hành. |
| Thiên Nghịch Châu | Lõi phát triển tăng hiệu quả phần chỉ số linh căn và mở đường cộng hưởng theo đặc tả. |
| Căn phái sinh | Lôi, Băng, Phong, Âm, Dương; các lựa chọn cộng hưởng, không tự đồng nghĩa với bản nguyên cùng tên. |
| Phong bế | Tiến độ được giữ nhưng phần hiệu lực chiến đấu có điều kiện tạm thời bằng 0. |
| Điểm phần trăm | Mức cộng trực tiếp vào một tỷ lệ. Ví dụ 150% cộng 7,5 điểm phần trăm thành 157,5%. |
| bp | Đơn vị cơ sở của tỷ lệ: 100 bp = 1%; khi cộng vào tỷ lệ, 100 bp tương ứng 1 điểm phần trăm. |

Nguồn: [SRC-01](#src-01-cẩm-nang-người-chơi), [SRC-02](#src-02-đặc-tả-nền-của-game), [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch), [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma), [SRC-12](#src-12-đặc-tả-ngũ-hành-linh-căn--thiên-nghịch-châu).

[Về mục lục](#mục-lục)

## 16. Timeline cập nhật và thay đổi tính năng

### 16.1. Timeline cập nhật và thay đổi tính năng

Trạng thái nguồn: Nhật ký có nguồn.

Timeline ghi từng mốc có nguồn: ngày lập đặc tả, quyết định về tính năng, thông báo bảo trì và lịch sự kiện. Các mốc thiết kế không tự đồng nghĩa với một lần phát hành trên máy chủ. Mốc 30/11 được giữ để người đọc biết lịch sự kiện đang diễn ra.

#### Các mốc theo thời gian

| Ngày / giờ Việt Nam | Hệ thống | Nội dung cập nhật hoặc thay đổi | Tính chất mốc | Nguồn |
| --- | --- | --- | --- | --- |
| 09/10/2026 | Khung game và Tiên Nghịch | Đặc tả nền xác lập tu sĩ, năm hướng tu, tự chiến, tiến độ từ Ngưng Khí đến Đạp Thiên, hoạt động offline, động phủ, nghề và kinh tế. | Ngày ghi đặc tả. | [SRC-02](#src-02-đặc-tả-nền-của-game) |
| 13/10/2026 | Hồ sơ hình ảnh | Ghi sổ tài sản nhân vật, quái, boss, bối cảnh, vật phẩm, kỹ năng và trạng thái, kèm trạng thái từng asset. | Ngày hồ sơ asset; không thay cho ngày mở tính năng. | [SRC-11](#src-11-sổ-hình-ảnh-của-game) |
| 14/10/2026 | Mở rộng tiến trình Tiên Nghịch | Đặc tả 16 chương chính tuyến, 20 kinh mạch, công pháp và 60 kỹ năng; mở rộng ý cảnh, bản nguyên và các tổ hợp. | Đặc tả thiết kế. | [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch) |
| 14/10/2026 | Linh thú, trang bị, nghề và PvE | Đặc tả linh thú và tiến hóa, khu săn, 100 trang bị, 100 công thức, 24 pháp bảo, 12 bí cảnh/72 phòng, boss và các tuyến Cổ Thần. | Đặc tả thiết kế. | [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch) |
| 14/10/2026 | Tông môn, Chiến Tuyến và đấu giá | Đặc tả 13 điểm Chiến Tuyến, đường tiếp tế, vòng tranh điểm và quy tắc đấu giá. | Đặc tả thiết kế. | [SRC-03](#src-03-đặc-tả-hệ-thống-và-danh-mục-tiên-nghịch) |
| 15/10/2026 | Ngoại trang và sự kiện | Đặc tả danh mục 36 ngoại trang, các hành trình sự kiện, Thiên Cơ Bảo Luân và bảng vật phẩm giới hạn. | Đặc tả thiết kế. | [SRC-04](#src-04-đặc-tả-sự-kiện-ngoại-trang-và-thiên-cơ-bảo-luân) |
| 19/10/2026 | Cầu Ma | Hồ sơ Man tu, huyết tuyến, bộ lạc, đồng hành, trang bị, kỹ năng, bí cảnh, chế tạo và nội dung âm thanh/hình ảnh. | Đặc tả thiết kế. | [SRC-07](#src-07-đặc-tả-nền-cầu-ma); [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma); [SRC-09](#src-09-hồ-sơ-mỹ-thuật-cầu-ma); [SRC-10](#src-10-hồ-sơ-âm-thanh-cầu-ma) |
| 19/10/2026 | Phân thân du giới | Chủ dự án chốt giữ bản thể Tiên Nghịch và cho chuyển quyền điều khiển giữa bản thể/phân thân; phân thân bắt đầu Ngưng Huyết tầng 1, một thân chạy hoạt động chính tại một thời điểm. | Quyết định chủ dự án. | [CTX-10](#ctx-10-quyết-định-phân-thân-du-giới); [SRC-08](#src-08-đặc-tả-hợp-nhất-cầu-ma) |
| 21/10/2026 | Pháp bảo Tiên Nghịch | Lập danh mục 180 ứng viên theo 12 bậc và 30 món siêu hiếm cho nội dung vòng quay; có hồ sơ hình tượng riêng. | Danh mục đề xuất. | [SRC-05](#src-05-hồ-sơ-pháp-bảo-tiên-nghịch-và-vòng-quay); [SRC-06](#src-06-hồ-sơ-hình-tượng-pháp-bảo) |
| 02/11/2026 | Giới thiệu và lộ trình thế giới | Nêu tên Vấn Đạo: Nghịch Mệnh, cách chơi trình duyệt và hành trình sáu thế giới bắt đầu từ Tiên Nghịch, tiếp đến Cầu Ma. | Nội dung giới thiệu dự án. | [SRC-01](#src-01-cẩm-nang-người-chơi); [CTX-11A](#ctx-11a-giới-thiệu-tông-môn-bảo-trì-và-cộng-đồng) |
| 03/11/2026 | Cẩm nang trang bị và hướng dẫn | Tập hợp hướng dẫn người chơi về cảnh giới, trang bị, đan dược, Điểm Cảm Ngộ và hoạt động. | Ngày tài liệu cẩm nang. | [SRC-01](#src-01-cẩm-nang-người-chơi) |
| 04/11/2026, 19:00 | Bang hội và bang chiến | Thông báo bảo trì dự kiến khoảng 30 phút để xử lý nội dung nâng cấp bang hội/bang chiến. | Lịch bảo trì đã nêu. | [CTX-11A](#ctx-11a-giới-thiệu-tông-môn-bảo-trì-và-cộng-đồng) |
| 05/11/2026 | Hoạt động tông môn và bang | Nêu Tỉ Võ Tông Môn, online thành viên, bảng xếp hạng bang, đổi Ấn và lựa chọn Bí Cảnh Sáu Phòng. | Nội dung cập nhật được thông báo. | [CTX-11A](#ctx-11a-giới-thiệu-tông-môn-bảo-trì-và-cộng-đồng) |
| 06/11/2026, 19:45–21:00 | Xác thực, Đan Hội và cân bằng | Thông báo bảo trì có thể kéo dài; nội dung gồm xác thực Discord để nhập code, Đan Hội, cân bằng chỉ số và sửa lỗi. | Khung giờ bảo trì đã nêu. | [CTX-11A](#ctx-11a-giới-thiệu-tông-môn-bảo-trì-và-cộng-đồng) |
| 07/11/2026 | Chính sách cộng đồng | Nêu game miễn phí, không nhận Donate/Boost. | Thông báo dự án. | [CTX-11A](#ctx-11a-giới-thiệu-tông-môn-bảo-trì-và-cộng-đồng) |
| 09/11/2026 | Vòng quay giới hạn | Mốc dự kiến cho vòng quay siêu cấp giới hạn; giờ và bảng thưởng cuối cùng chưa có trong nguồn đã truy xuất. | Thông báo dự kiến. | [CTX-11B](#ctx-11b-ma-tu-chợ-và-trợ-chiến-pvp) |
| 10/11/2026 | Ma Tu / Ma Chướng | Yêu cầu bổ sung Ma Chướng trong quá trình farm để duy trì sát thương, áp dụng cả PvP; cần thể hiện rõ quan hệ tài nguyên và sát thương. | Quyết định về cơ chế. | [CTX-11B](#ctx-11b-ma-tu-chợ-và-trợ-chiến-pvp) |
| 11/11/2026 | Ma Tu, Cổ Thần và Luyện Thể | Nội dung cập nhật giao diện Ma Tu/Cổ Thần, Luyện Sát Khí tối đa 4 lần, công pháp Đạp Thiên cho mọi môn phái và kỹ năng Luyện Thể cộng theo % Máu. | Nội dung cập nhật được nêu. | [CTX-11B](#ctx-11b-ma-tu-chợ-và-trợ-chiến-pvp) |
| 12/11/2026 | Chợ và bot cộng đồng | Nêu thuế Chợ 30%; giới thiệu Event Thiên Nghịch và Bot Thiên Đạo Hạ Cấp. | Thông báo dự án. | [CTX-11B](#ctx-11b-ma-tu-chợ-và-trợ-chiến-pvp) |
| 13/11/2026 | Trợ chiến Đạo Lữ trong PvP | Quy định Đấu Trường không dùng Đạo Lữ; Tông Môn Tỉ Võ được dùng Đạo Lữ. | Quy tắc chủ dự án xác nhận. | [CTX-11B](#ctx-11b-ma-tu-chợ-và-trợ-chiến-pvp) |
| 14/11/2026 | Thiên Đạo | Nội dung thông báo chỉ nâng sức mạnh Thiên Đạo; không có quyết định tăng sức mạnh chung cho người chơi trong thông điệp này. | Thông báo dự án. | [CTX-11C](#ctx-11c-thiên-đạo-kết-thúc-sự-kiện-giá-và-chuẩn-bị-noel) |
| 15/11/2026, 21:00 | Đan Hội Vân Tông | Thông báo giờ kết thúc và nhắc dùng Đan để đổi quà. | Mốc đóng được thông báo. | [CTX-11C](#ctx-11c-thiên-đạo-kết-thúc-sự-kiện-giá-và-chuẩn-bị-noel) |
| 15/11/2026 | Vòng Xoay Nghịch Mệnh | Yêu cầu thông báo sự kiện kết thúc. | Thông báo kết thúc; chưa có giờ chính xác. | [CTX-11C](#ctx-11c-thiên-đạo-kết-thúc-sự-kiện-giá-và-chuẩn-bị-noel) |
| 16/11/2026 | Chuẩn bị sự kiện và giao dịch | Nêu chuẩn bị sự kiện sắp tới, nội dung Noel và hạn chế giao dịch bất thường giữa đạo hữu. | Nội dung yêu cầu cập nhật. | [CTX-11C](#ctx-11c-thiên-đạo-kết-thúc-sự-kiện-giá-và-chuẩn-bị-noel) |
| 16/11/2026 | Giá theo phẩm trang bị | Yêu cầu phân giá từ Phàm tới Đạo với Đạo cao nhất 55.000.000 linh thạch; các giá phẩm còn lại chưa được xác nhận trong nguồn. | Yêu cầu cân bằng giá. | [CTX-11C](#ctx-11c-thiên-đạo-kết-thúc-sự-kiện-giá-và-chuẩn-bị-noel) |
| 17/11/2026 | Nội quy phát ngôn | Nêu mute channel 1 ngày đối với phát ngôn trù ẻo/xúc phạm đội ngũ phát triển. | Quy định cộng đồng được nêu. | [CTX-11D](#ctx-11d-nội-quy-và-event-chiến-tuyến) |
| 17/11/2026 | Thông báo Event Chiến Tuyến | Công bố đợt 18–22/11, giftcode riêng cho Top 1–3 và code an ủi cho hạng còn lại; nội dung quà không công bố. | Thông báo sự kiện. | [CTX-11D](#ctx-11d-nội-quy-và-event-chiến-tuyến) |
| 18/11/2026, 00:00 | Event Chiến Tuyến | Bắt đầu cửa sổ thời gian của đợt sự kiện. | Mốc mở theo lịch. | [CTX-11D](#ctx-11d-nội-quy-và-event-chiến-tuyến) |
| 20/11/2026 | Thông báo Black Friday / Hắc Thị | Nêu mở 3 ngày từ 21/11, tái mở mỗi 2 tuần, bật mí vật phẩm khi mở. | Thông báo sự kiện. | [CTX-11E](#ctx-11e-black-friday-và-thánh-thụ-giáng-sinh) |
| 21/11/2026, buổi sáng | Máy chủ | Thông báo tạm ngưng để đi lại dây điện, không có giờ đóng/mở cụ thể trong nguồn. | Thông báo bảo trì hạ tầng. | [CTX-11E](#ctx-11e-black-friday-và-thánh-thụ-giáng-sinh) |
| 21–23/11/2026 | Black Friday / Hắc Thị | Cửa sổ ba ngày của đợt đã thông báo; không gán danh sách vật phẩm hoặc giá chưa công bố. | Mốc sự kiện theo lịch. | [CTX-11E](#ctx-11e-black-friday-và-thánh-thụ-giáng-sinh) |
| 22/11/2026, 21:00 | Event Chiến Tuyến | Kết thúc cửa sổ thời gian đã thông báo. | Mốc đóng theo lịch. | [CTX-11D](#ctx-11d-nội-quy-và-event-chiến-tuyến) |
| 22/11/2026 | Thánh Thụ Giáng Sinh – Ban Phước | Chốt 20 phần thưởng: nhóm 1–5 mỗi 0,2%, 6–10 mỗi 1%, 11–15 mỗi 5%, 16–20 mỗi 13,8%; không giới hạn lượt/ngày. | Thể lệ được chốt. | [CTX-11E](#ctx-11e-black-friday-và-thánh-thụ-giáng-sinh) |
| 23/11/2026, 00:30 | Thánh Thụ Giáng Sinh – Ban Phước | Mở cửa sổ sự kiện, dự kiến đóng 23:50 ngày 30/11. | Mốc mở theo lịch. | [CTX-11E](#ctx-11e-black-friday-và-thánh-thụ-giáng-sinh) |
| 23/11/2026 | Ngũ Hành Linh Căn · Thiên Nghịch Châu | Đặc tả năm linh căn cấp riêng, lõi châu 0–10, thăng bậc theo căn yếu nhất, vũ khí truyền thừa tông môn, liên kết tương sinh/phái sinh, vật liệu và Cảm Ngộ. | Đặc tả bổ sung; chưa là bằng chứng đã triển khai. | [SRC-12](#src-12-đặc-tả-ngũ-hành-linh-căn--thiên-nghịch-châu); [SRC-13](#src-13-hồ-sơ-hình-tượng-linh-căn-và-thiên-nghịch-châu) |
| 23/11/2026 | Nguồn rơi Tinh Túy | Chủ dự án yêu cầu nội dung bắt đầu từ Nguyên Anh, loại các bản đồ không phù hợp mốc này và đặt tỷ lệ rơi khó dưới 30%; chưa có bảng xác suất chi tiết theo vùng được xác nhận. | Yêu cầu điều chỉnh cân bằng. | [CTX-11F](#ctx-11f-tinh-túy-và-phân-vùng-cảnh-giới) |
| 25/11/2026 | Phân vùng cảnh giới | Yêu cầu mỗi ba đại cảnh giới thành một vùng; cùng vùng mới giao dịch, luận bàn, chiến trường và tông môn chiến. | Quyết định chủ dự án; chưa có ngày triển khai. | [CTX-11F](#ctx-11f-tinh-túy-và-phân-vùng-cảnh-giới) |
| 25/11/2026 | Cửa xuống vùng thấp mỗi tuần | Bổ sung mỗi tuần một lần cho cảnh giới cao xuống vùng thấp tham gia bốn nhóm tương tác nói trên. | Quyết định chủ dự án; lịch chi tiết chưa được nêu. | [CTX-11F](#ctx-11f-tinh-túy-và-phân-vùng-cảnh-giới) |
| 30/11/2026, 23:50 | Thánh Thụ Giáng Sinh – Ban Phước | Mốc kết thúc đã được công bố. Tại ngày chốt wiki 27/11, đây vẫn là mốc tương lai. | Lịch đóng sắp tới. | [CTX-11E](#ctx-11e-black-friday-và-thánh-thụ-giáng-sinh) |

## 17. Nguồn tư liệu và phạm vi đối chiếu

Các tài liệu dưới đây là nguồn cho cơ chế và danh mục. Wiki sử dụng dữ liệu văn bản trong các hồ sơ đã đọc. Những phép cộng tổng chi phí và tổng xác suất được tính từ công thức, bảng giá hoặc tỷ lệ ghi trong nguồn.

### SRC-01. Cẩm nang người chơi

Ngày tài liệu: 03/11/2026.

Hướng dẫn nhập môn, trang bị, đan dược, Điểm Cảm Ngộ, PvP và lộ trình sáu thế giới.

[Mở tài liệu nguồn](https://chatgpt.com/library?file_id=libfile_48c9ab42ab888191bf95e0b4ad58ef4c&account_id=personal)

### SRC-02. Đặc tả nền của game

Ngày tài liệu: 09/10/2026.

Vòng chơi trình duyệt, tự chiến, nhân vật, cảnh giới, hoạt động ngoại tuyến, kinh tế, động phủ, nghề, cộng đồng và yêu cầu nền.

[Mở tài liệu nguồn](https://chatgpt.com/library?file_id=libfile_efc0f732b2248191897d793e3edef201&account_id=personal)

### SRC-03. Đặc tả hệ thống và danh mục Tiên Nghịch

Ngày tài liệu: 14/10/2026.

Chính tuyến, đột phá, kinh mạch, công pháp, trang bị, công thức, ý cảnh, bản nguyên, linh thú, đạo hữu, pháp bảo, bí cảnh, boss, Cổ Thần, Chiến Tuyến và đấu giá.

[Mở tài liệu nguồn](https://chatgpt.com/library?file_id=libfile_2e565fa5bfbc8191a825c78c812ed507&account_id=personal)

### SRC-04. Đặc tả sự kiện, ngoại trang và Thiên Cơ Bảo Luân

Ngày tài liệu: 15/10/2026.

Danh mục ngoại trang và bộ chỉ số; các hành trình sự kiện, điểm đổi, boss sự kiện, xác suất Bảo Luân và vật phẩm giới hạn.

[Mở tài liệu nguồn](https://chatgpt.com/library?file_id=libfile_5e8e708a1af88191b2cf84b22d9ce358&account_id=personal)

### SRC-05. Hồ sơ pháp bảo Tiên Nghịch và vòng quay

Ngày tài liệu: 21/10/2026.

Danh mục pháp bảo ứng viên 12 bậc, 180 tên đề xuất và 30 món siêu hiếm; yêu cầu triển khai vòng quay.

[Mở tài liệu nguồn](https://chatgpt.com/library?file_id=libfile_78e954a4eb7c8191b543b468f00a7b49&account_id=personal)

### SRC-06. Hồ sơ hình tượng pháp bảo

Ngày tài liệu: 21/10/2026.

Mô tả hình tượng, nhận diện và đối chiếu pháp bảo.

[Mở tài liệu nguồn](https://chatgpt.com/library?file_id=libfile_452d2e70bb588191a93d682750bb585b&account_id=personal)

### SRC-07. Đặc tả nền Cầu Ma

Ngày tài liệu: 19/10/2026.

Phân thân, Man tu, huyết tuyến, bộ lạc, bản đồ và những danh mục nền của thế giới Cầu Ma.

[Mở tài liệu nguồn](https://chatgpt.com/library?file_id=libfile_fde9879973b88191b0a109a51687e54a&account_id=personal)

### SRC-08. Đặc tả hợp nhất Cầu Ma

Ngày tài liệu: 19/10/2026.

Bộ thiết kế chi tiết được đọc trực tiếp: phân thân và điều khiển thân, chương truyện, bản đồ, bí cảnh, đồng hành, kỹ năng, công pháp, trang bị, pháp khí, vật liệu, kinh tế và hoạt động Cầu Ma.

[Mở tài liệu nguồn](https://docs.google.com/document/d/1nfpM-xjeaBOY72Lc-axoYvjbuwmwjN5OhJZ5f7RjYvs/edit)

### SRC-09. Hồ sơ mỹ thuật Cầu Ma

Ngày tài liệu: 19/10/2026.

Mô tả nhân vật, địa điểm, vật phẩm, hình thái Man tu và dấu hiệu nhận diện.

[Mở tài liệu nguồn](https://docs.google.com/document/d/1cYfq0jsCC11e9FL4dNRsBCnj1jZLD1SP86aHHecexKU/edit)

### SRC-10. Hồ sơ âm thanh Cầu Ma

Ngày tài liệu: 19/10/2026.

Nhạc nền, không khí, hiệu ứng âm thanh và vai trò cảnh báo của âm thanh.

[Mở tài liệu nguồn](https://chatgpt.com/library?file_id=libfile_dbb80666bd788191be4455e480446175&account_id=personal)

### SRC-11. Sổ hình ảnh của game

Ngày tài liệu: Hồ sơ ngày 13/10/2026.

Tên nhân vật, quái, boss, cảnh, trang bị, vật phẩm, kỹ năng và trạng thái; mô tả nhận diện và tình trạng từng tài sản hình ảnh.

[Mở tài liệu nguồn](https://chatgpt.com/library?file_id=libfile_3daceb6a794881918de26b95a3ed12b9&account_id=personal)

### SRC-12. Đặc tả Ngũ Hành Linh Căn · Thiên Nghịch Châu`

Ngày tài liệu: 23/11/2026.

Cấp căn, bậc châu, mở khóa, vũ khí truyền thừa, công thức chỉ số, cộng hưởng, phái sinh, chi phí, vật liệu, recipe, nhiệm vụ và các giới hạn. Tài liệu ghi rõ đây là đặc tả bổ sung, chưa phải code đã triển khai.

[Mở tài liệu nguồn](https://chatgpt.com/library?file_id=libfile_1c216a43a7848191a1cc796b9decdf1a&account_id=personal)

### SRC-13. Hồ sơ hình tượng Linh Căn và Thiên Nghịch Châu

Ngày tài liệu: 23/11/2026.

47 yêu cầu hình ảnh gồm 45 tài sản dự kiến dùng trong game và 2 bản bố trí giao diện; trạng thái là bản mô tả yêu cầu.

[Mở tài liệu nguồn](https://chatgpt.com/library?file_id=libfile_352fee49e3a88191894fbaa523895134&account_id=personal)

### Các quyết định và thông báo trong trao đổi dự án

Các mục CTX dưới đây được đối chiếu từ trao đổi của chủ dự án, theo ngày. Chúng ghi nội dung người dùng chốt hoặc yêu cầu công bố; không biến gợi ý của trợ lý thành xác nhận phát hành. Nguồn truy xuất không cung cấp đường dẫn mở trực tiếp từng thông điệp nên không gán liên kết hội thoại giả.

#### CTX-10. Quyết định phân thân du giới

Thời gian: 19–21/10/2026. Chủ dự án yêu cầu giữ bản thể Tiên Nghịch và cho chuyển điều khiển sau khi tạo phân thân Cầu Ma. Ngày 21/10 còn có yêu cầu giao diện bản đồ tương ứng cấu trúc quen thuộc, với hình tượng Cầu Ma riêng.

#### CTX-11A. Giới thiệu, tông môn, bảo trì và cộng đồng

Thời gian: 02–07/11/2026. Các trao đổi về tên game và sáu thế giới; bảo trì 04/11; nội dung tông môn/bang hội 05/11; xác thực Discord, Đan Hội và bảo trì 06/11; miễn phí và không nhận Donate/Boost ngày 07/11.

#### CTX-11B. Ma Tu, Chợ và trợ chiến PvP

Thời gian: 09–13/11/2026. Thông báo vòng quay giới hạn; quyết định duy trì sát thương bằng bổ sung Ma Chướng ngày 10/11; nội dung Ma Tu/Cổ Thần/Luyện Thể và Luyện Sát Khí ngày 11/11; thuế Chợ 30% và hai bot ngày 12/11; quy định Đạo Lữ trong Đấu Trường và Tỉ Võ ngày 13/11.

#### CTX-11C. Thiên Đạo, kết thúc sự kiện, giá và chuẩn bị Noel

Thời gian: 14–16/11/2026. Thông báo Thiên Đạo ngày 14/11; Đan Hội kết thúc 21:00 ngày 15/11 và thông báo kết thúc Vòng Xoay Nghịch Mệnh; chuẩn bị sự kiện, hạn chế giao dịch bất thường và mức giá Đạo cao nhất 55 triệu linh thạch ngày 16/11. Thảo luận cân bằng PvP trong khoảng này chưa cung cấp thông số triển khai đã chốt.

#### CTX-11D. Nội quy và Event Chiến Tuyến

Thời gian: 17/11/2026. Yêu cầu mute channel 1 ngày cho phát ngôn trù ẻo/xúc phạm đội ngũ. Sự kiện Chiến Tuyến từ 00:00 ngày 18/11 đến 21:00 ngày 22/11; giftcode riêng cho Top 1–3, code an ủi cho hạng còn lại và không công bố vật phẩm bên trong code.

#### CTX-11E. Black Friday và Thánh Thụ Giáng Sinh

Thời gian: 20–22/11/2026. Black Friday mở ba ngày từ 21/11, lặp mỗi hai tuần; máy chủ tạm ngưng sáng 21/11 để đi lại dây điện. Thánh Thụ Giáng Sinh – Ban Phước từ 00:30 ngày 23/11 đến 23:50 ngày 30/11, 20 quà theo bốn nhóm tỷ lệ 0,2%/1%/5%/13,8% mỗi món, không giới hạn lượt/ngày.

#### CTX-11F. Tinh Túy và phân vùng cảnh giới

Thời gian: 23–25/11/2026. Ngày 23/11, yêu cầu hệ Linh Căn/Thiên Nghịch Châu và yêu cầu nguồn Tinh Túy phù hợp mốc Nguyên Anh, tỷ lệ rơi dưới 30%. Ngày 25/11, mỗi ba đại cảnh giới thành một vùng cho giao dịch, luận bàn, chiến trường, tông môn chiến; mỗi tuần một lần cho cảnh giới cao xuống vùng thấp.

### Giới hạn thông tin còn cần nguồn vận hành

Chưa có bản mã nguồn hoặc dữ liệu máy chủ đang vận hành được cung cấp để kiểm định toàn bộ bảng cân bằng, tỷ lệ rơi và trạng thái mở tính năng. Những trường còn thiếu được đánh dấu ngay trong bài: bảng rơi Tinh Túy theo vùng, lịch phân vùng theo cảnh giới, tên và số lượng 20 quà Giáng Sinh, các giá theo phẩm còn lại, lệnh bot đầy đủ, mã quà còn hiệu lực và cơ chế của bốn thế giới sau Cầu Ma. Không có ngày triển khai được xác nhận cho một hệ chỉ có đặc tả.