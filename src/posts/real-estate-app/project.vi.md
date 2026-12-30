---
title: "VietLand: rao bán đất chính chủ"
introduction: "Trang web nơi các chủ đất tại Việt Nam bán trực tiếp lô đất của mình, có hình ảnh, bản đồ và biểu mẫu liên hệ. Xây dựng năm 2023 bằng Astro, React và Contentful, làm lại năm 2026 bằng Astro thuần."
seoTitle: "VietLand: website rao bán đất làm bằng Astro"
seoDescription: "Trang web nơi các chủ đất tại Việt Nam bán trực tiếp lô đất của mình, có hình ảnh, bản đồ và biểu mẫu liên hệ. Làm lại năm 2026 bằng Astro thuần."
mainTag: dự án freelance
tags:
  - Astro
  - React
  - TypeScript
  - Tailwind
---

## Mục tiêu và yêu cầu

Trên VietLand, chủ đất tự bán lô đất của mình. Người mua cần thấy ngay giá, diện tích, vị trí và hình ảnh của từng lô, rồi liên hệ chỉ với vài lần chạm. Ở Việt Nam, đa số người dùng lướt web bằng điện thoại.

Yêu cầu ban đầu:

- Trang tin đăng và tìm kiếm quen thuộc với người mua đã dùng các trang bất động sản lớn ở Việt Nam
- Tải nhanh trên điện thoại tầm trung
- Cập nhật tin đăng mà không cần lập trình viên
- Chi phí vận hành gần như bằng không, không phải thuê hay bảo trì máy chủ

## Phiên bản 1 (2023)

Phiên bản đầu gồm các trang tĩnh do Astro tạo ra. Render phía máy chủ thì phải trả tiền cho backend, còn render phía trình duyệt thì chậm hơn trên điện thoại và khó được công cụ tìm kiếm lập chỉ mục hơn. React chỉ được tải ở trang tìm kiếm, nơi nó xử lý bộ lọc và kết quả. Tin đăng được lưu trong Contentful, một CMS trực tuyến có gói miễn phí, và Netlify build lại trang mỗi khi nội dung thay đổi.

Bản thiết kế cuối cùng của v1 vẫn xem được tại [v1.viet-land.vn](https://v1.viet-land.vn/).

### Công nghệ sử dụng

| Công cụ                                                                                                                                          | Dùng để làm gì                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| [![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=fff&style=flat-square)](https://astro.build/)                           | Các trang tĩnh được tạo từ tin đăng                                   |
| [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff&style=flat-square)](https://www.typescriptlang.org/) | Trang tìm kiếm, bản đồ và mô hình dữ liệu cho Contentful              |
| [![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=000&style=flat-square)](https://reactjs.org/)                           | Bộ lọc và kết quả trên trang tìm kiếm                                 |
| [![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=fff&style=flat-square)](https://tailwindcss.com/) | Giao diện ưu tiên điện thoại                                          |
| [![Contentful](https://img.shields.io/badge/Contentful-2478CC?logo=contentful&logoColor=fff&style=flat-square)](https://www.contentful.com/)     | Chỉnh sửa nội dung và API ảnh trả về kích thước phù hợp từng màn hình |
| [![Leaflet](https://img.shields.io/badge/Leaflet-199900?logo=leaflet&logoColor=fff&style=flat-square)](https://leafletjs.com/)                   | Bản đồ tương tác trên trang tìm kiếm                                  |
| [![Netlify](https://img.shields.io/badge/Netlify-00C7B7?logo=netlify&logoColor=fff&style=flat-square)](https://www.netlify.com/)                 | Hosting và bản xem trước                                              |
| [![Figma](https://img.shields.io/badge/Figma-F24E1E?logo=figma&logoColor=fff&style=flat-square)](https://www.figma.com/)                         | Wireframe và bản thiết kế, gửi cho các chủ đất góp ý                  |

Tệp [package.json](https://github.com/AnnaBurd/web-real-estate/blob/main/package.json) trong kho mã công khai ghi phiên bản cụ thể của từng thư viện.

### Thách thức và giải pháp

> Thách thức 1: Giao diện mà người mua trong nước đã quen dùng

[Batdongsan]: https://batdongsan.com.vn/ban-dat-dat-nen
[Nhà Tốt]: https://www.nhatot.com/mua-ban-dat
[Alonhadat]: https://alonhadat.com.vn/

Tôi bắt đầu bằng việc xem kỹ các trang bất động sản lớn ở Việt Nam: [Batdongsan], [Nhà Tốt] và [Alonhadat]. Trang tin đăng của họ có cùng một cấu trúc: mỗi lô đất là một thẻ với ảnh, giá, diện tích và địa chỉ, kèm bộ lọc để thu hẹp tìm kiếm.

![Tin đăng trên Batdongsan](/images/work/real-estate-app/examples/ex1-listing.png "Tin đăng trên Batdongsan")
![Tin đăng trên Nhà Tốt](/images/work/real-estate-app/examples/ex2-listing.png "Tin đăng trên Nhà Tốt")
![Tin đăng trên Alonhadat](/images/work/real-estate-app/examples/ex3-listing.png "Tin đăng trên Alonhadat")

[Wireframe](https://www.figma.com/file/K40aNBOOoKdEaAuXSuK0UF/Panorama?type=design&node-id=270-6&mode=design) giữ cấu trúc đó và thêm những gì các chủ đất yêu cầu, như bản đồ riêng và slider các lô đất nổi bật. Thiết kế là phần tốn thời gian nhất: qua ba phiên bản, bản nào các chủ đất cũng xem thử trực tuyến, và bản thứ ba được đưa vào sử dụng.

> Thách thức 2: Nhanh trên điện thoại

Năm 2023, điện thoại chiếm [khoảng 84% lưu lượng internet tại Việt Nam](https://www.statista.com/statistics/804083/share-of-internet-traffic-by-device-vietnam/), nên mỗi component được làm cho màn hình điện thoại trước rồi mới điều chỉnh cho màn hình lớn hơn. Trang tĩnh không phải render lại cho mỗi lượt truy cập, và API ảnh của Contentful trả về ảnh có kích thước gần với mức màn hình cần. Từ tháng 12 năm 2023, GitHub Actions chạy Lighthouse trên bản xem trước của mỗi pull request và đăng điểm số vào phần bình luận.

![giao diện trên các màn hình kích thước khác nhau](/images/work/real-estate-app/responsive-mockup-v1.webp "Giao diện trên các màn hình kích thước khác nhau")

![điểm Lighthouse của phiên bản 1 trên điện thoại: hiệu suất 93, khả năng tiếp cận 84, phương pháp hay nhất 100, SEO 100 {300x100}](/images/work/real-estate-app/lighthouse-score.jpg "Điểm hiệu suất Lighthouse của v1 trên di động")

> Thách thức 3: Chỉnh sửa không cần lập trình viên

Tin đăng được chỉnh sửa trong Contentful qua các biểu mẫu thông thường, kể cả văn bản có định dạng, và thay đổi xuất hiện trên trang sau lần build tiếp theo.

![trình biên tập nội dung](/images/work/real-estate-app/content-editor.jpg "Trình biên tập nội dung")

## Phiên bản 2 (2026)

Năm 2026, tôi làm lại trang web cho hình thức chủ đất bán trực tiếp và bỏ đi phần lớn công nghệ cũ:

- Tin đăng được chuyển từ Contentful sang các tệp markdown trong kho mã bằng một script chạy một lần. Tin ít khi thay đổi và tôi tự cập nhật, nên không còn lý do để giữ tài khoản CMS. Khi build, Astro đối chiếu từng tệp với schema có kiểu dữ liệu. Nếu thiếu giá hoặc sai đơn vị diện tích, quá trình build sẽ dừng và lỗi không lên được trang.
- React và Tailwind được thay bằng component Astro thông thường, design token CSS và phông chữ tự host. Các trang gần như không tải JavaScript.
- Các chủ đất không còn muốn để thông tin liên hệ cá nhân trên trang, nên giờ người mua liên hệ qua biểu mẫu có ô đồng ý xử lý dữ liệu. Một hàm Netlify chuyển từng yêu cầu đến Telegram, và nếu gửi không được, biểu mẫu sẽ mở email với cùng nội dung.
- Bản đồ trên trang tin đăng chỉ hiển thị khu vực quanh lô đất, không hiển thị vị trí chính xác. Một script che thông tin cá nhân của chủ đất trên ảnh giấy tờ.
- Trang web được tối ưu cho tìm kiếm qua trợ lý AI: có tệp mục lục `llms.txt` và bản Markdown của từng tin đăng và bài hướng dẫn. Các bài hướng dẫn trả lời những câu người mua hay hỏi, ví dụ cách kiểm tra sổ đỏ hay cách xác minh ai là chủ thật sự của lô đất.

Phiên bản mới đang chạy tại [viet-land.vn](https://viet-land.vn/).

![phiên bản 2 trên các màn hình kích thước khác nhau](/images/work/real-estate-app/responsive-mockup-v2.webp "Phiên bản 2 trên các màn hình kích thước khác nhau")

![điểm Google PageSpeed Insights của phiên bản 2 trên điện thoại, tháng 12 năm 2026: hiệu suất 94, khả năng tiếp cận 92, phương pháp hay nhất 100, SEO 100 {400x82}](/images/work/real-estate-app/lighthouse-score-v2.png "Điểm của v2 trên di động, tháng 12 năm 2026")

## Tổng kết 🍬

### Kết quả

Phiên bản 1 hoạt động từ năm 2023. Phiên bản 2 ra mắt giữa năm 2026, hiện có tám lô đất và mười bài hướng dẫn cho người mua. Nhiều năm liền, trang gần như không có khách từ công cụ tìm kiếm. Từ khi làm lại, nhiều người đã tìm thấy trang qua Google, chủ yếu nhờ các bài hướng dẫn.

### Bài học rút ra

Trong quá trình làm, ưu tiên của các chủ đất thay đổi và chúng tôi đã điều chỉnh theo. Một số tính năng của v1 sau đó được bỏ đi, còn một số tính năng mới được thêm vào ở giai đoạn cuối.

Ở v1, tôi chọn công cụ theo dõi uptime thay cho bộ kiểm thử tự động, và với một trang tĩnh nhỏ ít thay đổi thì như vậy là đủ. Khi làm lại trang, các bài test đó đằng nào cũng phải viết lại. Ở v2 tôi giữ số thư viện phụ thuộc ở mức thấp, và trang web gần như không cần bảo trì.
