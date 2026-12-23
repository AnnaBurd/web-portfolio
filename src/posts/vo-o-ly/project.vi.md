---
title: "Vở ô ly: phiếu tập viết"
introduction: "Công cụ luyện viết cho học sinh lớp 1. Nhập một từ, một câu hay một bài thơ bất kỳ rồi in phiếu tập tô theo mẫu chữ chính thức của Bộ Giáo dục."
summary: "Công cụ luyện viết cho học sinh lớp 1. Nhập một từ, một câu hay một bài thơ bất kỳ rồi in phiếu tập tô theo mẫu chữ chính thức của Bộ Giáo dục."
mainTag: dự án cá nhân
tags:
  - SvelteKit
  - Kiểu chữ
  - IndexedDB
  - Vitest
  - Playwright
---

## Mục tiêu và yêu cầu

Với học sinh lớp 1, tập viết chữ tiếng Việt thật sự khó. Những cuốn vở tập viết tôi tìm được ở hiệu sách tăng độ khó rất nhanh và hầu như không hướng dẫn cách nối các chữ. Vì vậy, các em viết xong một chữ thì không biết đưa bút đi đâu tiếp, rồi cứ vòng đi vòng lại hoặc thử hết hướng này đến hướng khác.

Điều giúp ích là cho các em tô những gì chính mình thích: bài hát, đồng dao, thậm chí cả truyện ma. In ra rồi tô theo từng dòng, không nhấc bút. Cách làm đơn giản nhưng hiệu quả. Tôi làm ứng dụng này để in những phiếu như thế: chữ theo đúng mẫu của Bộ Giáo dục và nối với nhau như cách học sinh được dạy ở trường.

Yêu cầu ban đầu:

- Tạo phiếu tô chữ từ bất kỳ nội dung nào
- In dòng kẻ ô ly như trong vở học sinh, đúng tỉ lệ trên giấy A4
- Theo mẫu chữ của Bộ Giáo dục (Quyết định 31/2002/QĐ-BGD&ĐT) về chiều cao và tỉ lệ chữ
- Nối các chữ trong từ đúng như cách dạy ở trường

## Tính năng

Ứng dụng in phiếu tô chữ từ nội dung bạn tự nhập hoặc từ thư viện chọn lọc gồm câu đố, đồng dao và ca dao, xếp theo độ khó và chủ đề. Có thể tùy chỉnh dòng kẻ, cỡ chữ, phông chữ và kiểu chữ để tô. Vì là ứng dụng web nên không cần cài đặt gì.

![trang tạo phiếu](/images/work/vo-o-ly/worksheet.jpg "Trang tạo phiếu với một bài đồng dao trên dòng kẻ 5 ô ly")

Về sau, có một câu hỏi cứ lặp lại: "Chữ này viết thế nào?" Vì vậy tôi thêm chế độ thứ hai, dành cho điện thoại. Chế độ này hiển thị bất kỳ từ nào to hết màn hình trên dòng kẻ ô ly để các em nhìn theo mà viết.

![từ trên điện thoại](/images/work/vo-o-ly/word-phones.webp "Ba từ trên dòng kẻ ô ly, hiển thị trên điện thoại")

## Cách làm

Tôi bắt đầu từ chính chữ viết tay: mẫu chữ chính thức quy định những gì, vở học sinh khác nhau ra sao và có những phông chữ nào. Tôi ghi lại các kết quả và quyết định, rồi xây dựng ứng dụng theo từng giai đoạn nhỏ, giai đoạn nào cũng kết thúc khi kiểm tra kiểu và test đều đạt.

Trong code, quy tắc chữ viết, phông chữ và dòng kẻ được tách riêng. Thêm hay thay một phông chỉ cần đổi dữ liệu, còn code vẽ chữ giữ nguyên.

## Công nghệ sử dụng

Với ứng dụng này, dùng công nghệ nào không quan trọng bằng việc phát triển nhanh và dễ. Tôi chọn công cụ theo tiêu chí đó.

| Công cụ                                                                                                                                  | Dùng để làm gì                                                                            |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| [![Svelte 5](https://img.shields.io/badge/Svelte%205-FF3E00?logo=svelte&logoColor=fff&style=flat-square)](https://svelte.dev/)           | Component và trạng thái cho trang tạo phiếu, Font Lab và thư viện                         |
| [![SvelteKit](https://img.shields.io/badge/SvelteKit-FF3E00?logo=svelte&logoColor=fff&style=flat-square)](https://kit.svelte.dev/)       | Định tuyến và bản build tĩnh hoàn toàn, không có máy chủ                                  |
| [![fontkit](https://img.shields.io/badge/fontkit-555?style=flat-square)](https://github.com/foliojs/fontkit)                             | Đọc thông số, bộ ký tự và đường nét của phông, chạy trong web worker để trang không bị đơ |
| [![IndexedDB](https://img.shields.io/badge/IndexedDB-555?style=flat-square)](https://github.com/jakearchibald/idb)                       | Lưu phông chữ tải lên và văn bản riêng trong trình duyệt                                  |
| [![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=fff&style=flat-square)](https://vitest.dev/)                 | Unit test, gồm cả việc kiểm tra các chỗ nối chữ                                           |
| [![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=fff&style=flat-square)](https://playwright.dev/) | Test E2E và kiểm tra bản in                                                               |
| [![Netlify](https://img.shields.io/badge/Netlify-00C7B7?logo=netlify&logoColor=fff&style=flat-square)](https://www.netlify.com/)         | Hosting                                                                                   |

## Thách thức và giải pháp

> Thách thức 1: Phông chữ không tự nối nét

Phông chữ giống chữ viết ở trường nhất lại không nối các chữ với nhau: trong một từ, chúng đứng rời hoặc nối sai chỗ. Thật ra các dạng chữ nối vẫn có sẵn bên trong phông. Tôi tìm hiểu cách chúng được lưu và viết quy tắc khi nào dùng dạng nào.

Tôi đối chiếu các quy tắc với hai cuốn vở tập viết in, trong đó có vở chính thức của lớp 1. Test tự động kiểm tra chỗ nối trong gần 300 từ: nét bút phải rời chữ này đúng chỗ chữ sau bắt đầu. Để so sánh các phông và kiểm tra chỗ nối bằng mắt, tôi làm một trang riêng là Font Lab.

![Font Lab với chỗ nối và đường mẫu](/images/work/vo-o-ly/font-lab.jpg "Font Lab: màu xen kẽ cho thấy chỗ các chữ nối nhau, đường mẫu đánh dấu chiều cao cần đạt")

> Thách thức 2: Chữ đúng chiều cao trên đúng loại giấy

Mẫu chữ chính thức quy định chiều cao của từng chữ theo ô ly. Ở lớp 1, chữ a cao 2 ô, chữ b cao 5 ô. Tôi chỉnh các phông cho khớp với dòng kẻ, và mọi thứ được vẽ theo milimét. Cuối mỗi trang in có vạch 1 cm, nên ai cũng có thể dùng thước để kiểm tra tỉ lệ.

## Tổng kết 🍬

### Kết quả

Ứng dụng đã giúp con tôi, đang học lớp 1, luyện viết: bài tập viết ở nhà trước đây mất 1,5 tiếng vật lộn, nay chỉ còn 25 phút nhẹ nhàng.

Những người khác cũng đã tìm thấy ứng dụng qua công cụ tìm kiếm và bắt đầu sử dụng, không cần quảng cáo.

### Bài học rút ra

Ghi lại phần tìm hiểu và các quyết định trước khi viết mã rất đáng công. Phần lớn câu hỏi khó đều xoay quanh chữ viết. Khi một cuốn vở in khác với bản đầu tiên, tôi biết điều đó liên quan đến quyết định nào và có thể nhanh chóng đổi hướng.

### Đóng góp lại cho cộng đồng

Tôi thường dùng các dự án mã nguồn mở mà người khác làm ra cho mọi người. Ai cần cũng có thể dùng ứng dụng này, đó là đóng góp nhỏ của tôi.
