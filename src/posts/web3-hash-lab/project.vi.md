---
title: "Web3 Hash Lab"
introduction: "Ghi chú tương tác về cách hoạt động của blockchain, mật mã học và điện toán lượng tử. Mỗi ý tưởng đều được minh họa bằng một demo riêng."
summary: "Ghi chú tương tác về cách hoạt động của blockchain, mật mã học và điện toán lượng tử. Mỗi ý tưởng đều được minh họa bằng một demo riêng."
seoTitle: "Web3 Hash Lab: demo tương tác về blockchain"
mainTag: dự án cá nhân
tags:
  - Tương tác
  - Mật mã học
  - Blockchain
  - Điện toán lượng tử
  - React
---

## Mục tiêu và yêu cầu

Mọi thứ bắt đầu từ [demo blockchain của Anders Brownworth](https://andersbrownworth.com/blockchain/). Tôi dựng lại nó từng bước để hiểu bên trong blockchain hoạt động ra sao, và các câu hỏi cứ mọc ra như đầu con rắn Hydra: chặt một đầu lại mọc ra ba đầu. Vì sao một cặp khóa lại an toàn? Nó dựa trên loại mật mã nào? Máy tính lượng tử sẽ phá được những gì?

Mỗi câu hỏi trở thành một phần mới của trang web. Tôi bắt đầu từ tháng 2 năm 2026 và bổ sung dần từ đó đến nay.

Yêu cầu ban đầu:

- Mỗi ý tưởng có một demo ngay bên cạnh, thay đổi gì là thấy ngay kết quả
- Dùng mã băm thật và cặp khóa thật
- Trang vẫn chạy nhanh khi nội dung ngày càng nhiều

## Bên trong có gì

Phần blockchain cho phép người xem đào một khối, rồi sửa một khối cũ và thấy cả chuỗi phía sau bị phá vỡ. Người xem cũng có thể tạo cặp khóa, ký một giao dịch và kiểm tra chữ ký. Cặp khóa là thật, còn chữ ký được đơn giản hóa cho dễ hiểu.

![blockchain phân tán với ba nút](/images/work/web3-hash-lab/distributed-chain.webp "Mỗi nút giữ một bản sao riêng, nên chuỗi bị sửa không còn khớp với các bản khác")

Phần toán học đi từ phép chia lấy dư và số nguyên tố đến các định lý đằng sau cặp khóa, kèm các công cụ tính toán nhỏ để thử nghiệm.

![vòng xoắn số nguyên tố](/images/work/web3-hash-lab/prime-spiral.webp "Các số nguyên tố nổi bật khi viết dãy số nguyên theo vòng xoắn")

Phần mật mã học cho thấy Diffie-Hellman, RSA, đường cong elliptic và AES hoạt động thế nào. Trong một demo, hai người thống nhất một bí mật chung bằng cách pha màu. Ở một demo khác, hai điểm trên đường cong cộng lại thành điểm thứ ba.

![trao đổi khóa Diffie-Hellman](/images/work/web3-hash-lab/diffie-hellman.webp "Hai bên nhận được cùng một màu và cùng một con số")

Phần lượng tử đã phát triển thành một khóa học đầy đủ gồm 24 chương. Nội dung dựa theo [khóa học video của John Watrous](https://www.youtube.com/playlist?list=PLOFEBzvs-VvqKKMXX4vbi4EB1uaErFMSO) và có thêm các demo, như trình chỉnh sửa mạch kéo thả và phần hướng dẫn từng bước về dịch chuyển lượng tử.

![mạch dịch chuyển lượng tử](/images/work/web3-hash-lab/teleportation.webp "Dịch chuyển lượng tử với phần giải thích từng bước")

## Công nghệ sử dụng

| Công cụ                                                                                                                                                       | Dùng để làm gì                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| [![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=000&style=flat-square)](https://react.dev/)                                          | Mọi bảng tương tác, mạch và công cụ tính toán, cùng React Router cho các trang |
| [![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=fff&style=flat-square)](https://vitejs.dev/)                                            | Build trang web và biến mỗi trang thành HTML tĩnh                              |
| [![KaTeX](https://img.shields.io/badge/KaTeX-008080?style=flat-square)](https://katex.org/)                                                                   | Công thức, KaTeX vẽ trong trình duyệt từ mã TeX                                |
| [![HeroUI](https://img.shields.io/badge/HeroUI-000?style=flat-square)](https://www.heroui.com/)                                                               | Ô nhập, nút, accordion và tab hỗ trợ khả năng tiếp cận                         |
| [![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=fff&style=flat-square)](https://tailwindcss.com/)              | Bố cục và giao diện                                                            |
| [![JSXGraph](https://img.shields.io/badge/JSXGraph-555?style=flat-square)](https://jsxgraph.org/)                                                             | Đồ thị và hình học tương tác                                                   |
| [![Web Workers](https://img.shields.io/badge/Web%20Workers-555?style=flat-square)](https://developer.mozilla.org/docs/Web/API/Web_Workers_API)                | Đào khối, phân tích thừa số và các demo nặng chạy ngoài luồng chính            |
| [![Node test runner](https://img.shields.io/badge/Node%20test%20runner-393?logo=nodedotjs&logoColor=fff&style=flat-square)](https://nodejs.org/api/test.html) | Test cho phần toán của các demo                                                |
| [![Netlify](https://img.shields.io/badge/Netlify-00C7B7?logo=netlify&logoColor=fff&style=flat-square)](https://www.netlify.com/)                              | Hosting                                                                        |

## Thách thức và giải pháp

> Thách thức 1: Giữ cho trang dài vẫn nhanh

Khóa học lượng tử dài, có nhiều công thức và demo. Những phần ở phía dưới trang chỉ được hiển thị khi người đọc cuộn đến gần, nhờ đó thời gian dựng bố cục ban đầu giảm từ 576 ms xuống 66 ms.

Các demo nặng, như đào khối, chạy trong web worker, nên trang vẫn phản hồi tốt trong lúc chúng tính toán.

> Thách thức 2: Để công cụ tìm kiếm thấy hết nội dung

Công cụ tìm kiếm không bấm nút hay mở các bảng thu gọn, nên mọi nội dung cần được tìm thấy phải có sẵn trong HTML ngay từ đầu. Khi build, mọi trang đều được render sẵn thành HTML tĩnh.

Nhưng HTML cũng không thể dài mãi: Google chỉ đọc 2 MB đầu tiên của một trang. Trang lớn nhất của khóa học lượng tử từng nặng 5,3 MB, chủ yếu vì công thức. Giờ HTML chỉ chứa mã TeX của công thức, KaTeX vẽ chúng trong trình duyệt, và trang chỉ còn 1,35 MB. Nếu có trang nào vượt quá 2 MB, quá trình build sẽ dừng lại.

## Tổng kết 🍬

### Kết quả

Từ một demo ban đầu, trang web nay có tám trang, từ một mã băm đơn giản đến sửa lỗi lượng tử. Mỗi trang đều có bản Markdown, nên các công cụ AI cũng đọc được phần ghi chú.

### Bài học rút ra

Gần một năm làm việc và suy nghĩ, và đây là dự án mà tôi tự hào. Bài học lớn nhất: chỉ khi tự tay xây dựng, ta mới thật sự hiểu một chủ đề khó. Khi demo tính đúng và các bài test xác nhận điều đó, tôi biết mình đã hiểu.
