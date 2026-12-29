---
title: "Sunny Clock"
introduction: "Trò chơi Android không cần mạng, giúp trẻ học xem và chỉnh đồng hồ kim. Làm bằng Godot 4, với mười một màn chơi và một màn thưởng, nhân vật chuyển động và một câu chuyện xuyên suốt."
summary: "Trò chơi Android không cần mạng, giúp trẻ học xem và chỉnh đồng hồ kim. Làm bằng Godot 4, với mười một màn chơi và một màn thưởng, nhân vật chuyển động và một câu chuyện xuyên suốt."
previewUrl: https://sunnyclock.annaburd.me/vi/
seoTitle: "Sunny Clock: game giáo dục làm bằng Godot 4"
seoDescription: "Trò chơi Android không cần mạng, giúp trẻ học xem và chỉnh đồng hồ kim. Làm bằng Godot 4, có mười một màn chơi, một màn thưởng và một câu chuyện xuyên suốt."
mainTag: dự án cá nhân
tags:
  - Godot 4
  - GDScript
  - Android
  - Thiết kế trò chơi
  - Bản địa hóa
---

## Mục tiêu và yêu cầu

Ứng dụng cho trẻ em thì nhiều. Nhưng thử tìm một ứng dụng không quảng cáo, không có kiểu "mua kim cương để mở rương", không "chơi miễn phí ba màn rồi nhờ bố mẹ mua tiếp", mà nội dung học lại được kiểm tra kỹ xem, khó lắm. Vì vậy, khi đến lúc dạy bé xem đồng hồ, tôi nghĩ: sao mình không tự làm luôn?

Yêu cầu ban đầu:

- Dạy đọc và chỉnh giờ theo từng bước, từ lắp mặt đồng hồ đến cả câu như "chỉnh đồng hồ đến 6 giờ 15 phút"
- Chạy hoàn toàn không cần mạng, không tài khoản, quảng cáo, theo dõi hay mua hàng
- Khi trẻ làm sai, trò chơi đưa ra gợi ý rõ hơn sau mỗi lần thử
- Lồng tiếng mọi hướng dẫn bằng ba ngôn ngữ để trẻ chưa biết đọc vẫn chơi được

## Thiết kế trò chơi

Đầu chuyến đi, chiếc đồng hồ dẫn đường của Gấu bung ra từng mảnh, và bé lắp lại đồng hồ cùng Sunny. Cả trò chơi là một chuyến đi bộ đường dài từ sáng đến đêm. Mỗi màn trong 11 màn là một điểm dừng trên đường mòn và dạy một bước, từ lắp mặt đồng hồ đến chỉnh đồng hồ theo giờ được đọc lên. Mỗi màn mở ra màn tiếp theo, và màn thưởng mở khi bé đi hết đường mòn.

![các màn lắp đồng hồ, đọc 15 phút và đếm phút](/images/work/sunny-clock/build-read-count.jpg "Lắp đồng hồ, đọc giờ 15 phút và giờ kém 15, đếm chấm phút")

## Công nghệ sử dụng

| Công cụ                                                                                                                                                           | Dùng để làm gì                                                                              |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| [![Godot 4.7](https://img.shields.io/badge/Godot%204.7-478CBF?logo=godotengine&logoColor=fff&style=flat-square)](https://godotengine.org/)                        | Engine trò chơi, các cảnh, khung xương nhân vật và bản xuất Android                         |
| [![GDScript](https://img.shields.io/badge/GDScript-355570?style=flat-square)](https://docs.godotengine.org/)                                                      | Logic trò chơi: quy tắc đồng hồ, chương trình học, tính sao, lưu tiến trình và các màn hình |
| [![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=fff&style=flat-square)](https://www.python.org/)                                      | Các script ghép hình nhiều lớp của màn chơi, khung xương nhân vật và tạo giọng đọc          |
| [![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=fff&style=flat-square)](https://astro.build/)                                            | Trang giới thiệu bằng ba ngôn ngữ                                                           |
| [![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?logo=githubactions&logoColor=fff&style=flat-square)](https://github.com/features/actions) | CI nhập tài nguyên, kiểm tra nội dung sinh tự động và chạy bộ test headless                 |

## Thách thức và giải pháp

> Thách thức 1: Làm cả một trò chơi từng bước một

Cốt truyện trước, rồi đến bản demo thô, sau cùng mới là hình ảnh, giọng đọc và trau chuốt. Tôi bắt đầu bằng React nhưng sớm chuyển sang Godot 4, vì nó xử lý cảm ứng và nhân vật chuyển động tốt hơn nhiều.

Trò chơi cỡ này mà không có quy tắc thì sẽ rối ngay. Mỗi màn hình có một ghi chú thiết kế, mỗi nhiệm vụ có nhánh riêng, được xem lại và chạy đủ bộ kiểm thử rồi mới thành một commit. Bộ kiểm thử Godot chạy không giao diện trong CI, kiểm tra logic đồng hồ, nội dung và toàn bộ luồng chơi của từng màn. Sau mỗi thay đổi về hình ảnh, một script xuất ảnh mọi màn hình bằng cả ba ngôn ngữ để tôi xem lại cạnh nhau.

> Thách thức 2: Làm cho nhân vật sống động

Không phải việc gì cũng giải quyết được bằng code, nên tôi học dùng các công cụ thiết kế. Tôi vẽ đồng hồ trong Photoshop và Gấu trong Affinity thành các tệp nhiều lớp, rồi các script cắt chúng thành những phần mà trò chơi làm chuyển động.

![đường mòn, đèn lồng và cổng](/images/work/sunny-clock/trail-map.jpg "Bản đồ đường mòn và hai màn chơi")

## Trang giới thiệu

Trang web làm bằng Astro với ba ngôn ngữ, nhân vật chuyển động dựa trên rig của chính trò chơi. Trang đã hoạt động tại [sunnyclock.annaburd.me](https://sunnyclock.annaburd.me/vi/).

## Tổng kết 🍬

### Kết quả

Trò chơi đã hoàn thiện và đang được chơi thử: 11 màn, một màn thưởng và một câu chuyện bằng ba ngôn ngữ. Không quảng cáo, không mua hàng, không theo dõi. Trò chơi thậm chí không xin quyền truy cập internet.

### Vì sao tôi làm trò chơi này

Tôi yêu hai điều: giúp trẻ em học và làm phần mềm, và Sunny Clock là nơi hai điều đó gặp nhau. Tôi làm trò chơi cho những em nhỏ thân thiết với mình, và đứa trẻ trong tôi đã vui trong từng phút làm việc. Giờ đây trò chơi dành cho bất kỳ em bé nào muốn học xem đồng hồ. Trong trò chơi chỉ có học và chơi.
