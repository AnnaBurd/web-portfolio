---
title: "Ứng dụng AI dịch tài liệu địa chất"
ogTitle:
  - "Ứng dụng AI"
  - "dịch tài liệu"
  - "địa chất"
introduction: "Ứng dụng web dịch tài liệu địa chất dầu khí từ tiếng Nga sang tiếng Việt và ngược lại, kể cả tệp DOCX. Ứng dụng được xây dựng năm 2023 và nâng cấp năm 2026, dùng mô hình ngôn ngữ và bộ dữ liệu bản dịch mẫu riêng để dịch đúng thuật ngữ."
summary: "Ứng dụng web dịch tài liệu địa chất dầu khí từ tiếng Nga sang tiếng Việt và ngược lại, kể cả tệp DOCX. Xây dựng bằng React, Express, MongoDB và các mô hình ngôn ngữ có thể đổi nhà cung cấp."
seoDescription: "Ứng dụng web dịch tài liệu địa chất dầu khí từ tiếng Nga sang tiếng Việt và ngược lại, kể cả tệp DOCX. Xây dựng bằng React, Express, MongoDB và LLM."
mainTag: dự án cá nhân
tags:
  - Ứng dụng web
  - React
  - Node.js
  - MongoDB
  - LLM
  - TypeScript
  - Tailwind
---

[logo]: https://raw.githubusercontent.com/AnnaBurd/translator-app-ts-front/492b9d9e7c1deacd02e615f8c5ffb2988676da7e/public/icon.svg "Logo ứng dụng dịch"

## Mục tiêu và yêu cầu

Năm 2023, các công cụ dịch thông dụng xử lý tốt văn bản đời thường nhưng dịch sai thuật ngữ địa chất dầu khí, nên bản dịch phải sửa tay rất nhiều. Ứng dụng này dịch các tài liệu đó và giữ thuật ngữ chuyên ngành thống nhất.

Yêu cầu:

- Thuật ngữ địa chất dầu khí chính xác
- Mỗi người dùng chỉ xem được tài liệu của mình
- Tệp DOCX giữ nguyên bố cục trang
- Giao diện đơn giản cho người dùng ở mọi mức độ thành thạo máy tính
- Tài khoản người dùng, vai trò và hạn mức do quản trị viên quản lý

## Cách hoạt động

### Dịch thuật

Tôi xây dựng một bộ cặp câu Nga–Việt từ các tài liệu địa chất, trích xuất bằng macro VBA và script JS rồi làm sạch thủ công. Các cặp câu được lưu dưới dạng embedding trong MongoDB Atlas, và Atlas Vector Search tìm ra những cặp gần nhất. Với mỗi đoạn văn, API đưa các cặp câu đó cùng một bảng thuật ngữ ngắn vào prompt, để mô hình dùng đúng các thuật ngữ đó.

Các yêu cầu tới mô hình đi qua một hàng đợi có giới hạn tần suất, và được tự động thử lại với thời gian chờ tăng dần khi nhà cung cấp từ chối vì vượt giới hạn. Ứng dụng gọi mô hình qua một client tương thích với API của OpenAI, nên có thể chuyển giữa Gemini, OpenAI và các nhà cung cấp khác mà không cần sửa mã.

![Văn bản tiếng Việt và bản dịch tiếng Nga trong trình soạn thảo](/images/work/translator-app/editor.jpg)

### Tệp DOCX

Trình duyệt giải nén tài liệu và đọc XML của nó theo từng đoạn. Bản dịch được ghi lại vào đúng vị trí cũ trong XML, nên kiểu đoạn văn và bố cục trang vẫn giữ nguyên.

### Tài khoản

API Express lưu người dùng và tài liệu trong MongoDB. Đăng nhập dùng access token và refresh token JWT, các route được phân quyền theo vai trò, email đặt lại mật khẩu và thông báo được gửi tự động. API có tài liệu Swagger và chạy trong container Docker.

Trên bảng điều khiển, mỗi người dùng thấy tài liệu của mình, lượng token đã dùng và hoạt động theo tháng.

![Bảng điều khiển demo với tài liệu dịch Việt–Nga và Nga–Việt](/images/work/translator-app/dashboard.jpg)

Trang quản trị liệt kê mọi tài khoản cùng mức sử dụng. Quản trị viên có thể khóa tài khoản hoặc đổi hạn mức của tài khoản đó.

![Bảng quản trị hiển thị tài khoản và mức sử dụng token](/images/work/translator-app/admin-dashboard.jpg)

Cũng tại đây, quản trị viên chọn mô hình dịch và đặt ngân sách token hằng tháng.

![Cài đặt mô hình Gemini và ngân sách token hằng tháng](/images/work/translator-app/model-settings.jpg)

## Công nghệ sử dụng

Danh sách đầy đủ kèm phiên bản có trong [package.json của frontend](https://github.com/AnnaBurd/translator-app-ts-front/blob/main/package.json) và [package.json của backend](https://github.com/AnnaBurd/translator-app-ts-api/blob/main/package.json).

### Backend:

| Công cụ                                                                                                                                                                                           | Dùng để làm gì                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff&style=flat-square)](https://www.typescriptlang.org/)                                                  | Toàn bộ mã nguồn                                       |
| [![Node.js](https://img.shields.io/badge/Node.js-393?logo=nodedotjs&logoColor=fff&style=flat-square)](https://nodejs.org/)                                                                        | Môi trường chạy API                                    |
| [![Express](https://img.shields.io/badge/Express-000?logo=express&logoColor=fff&style=flat-square)](https://expressjs.com/)                                                                       | REST API: đăng nhập, người dùng, tài liệu, dịch        |
| [![JSON Web Tokens](https://img.shields.io/badge/JSON%20Web%20Tokens-000?logo=jsonwebtokens&logoColor=fff&style=flat-square)](https://jwt.io/)                                                    | Access token và refresh token                          |
| [![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=fff&style=flat-square)](https://www.mongodb.com/)                                                                  | Người dùng, tài liệu, dữ liệu sử dụng và ảnh đại diện  |
| [![Mongoose](https://img.shields.io/badge/Mongoose-F04D35?logo=mongoosedotws&logoColor=fff&style=flat-square)](https://mongoosejs.com/)                                                           | Schema và truy vấn MongoDB                             |
| [![Atlas Vector Search](https://img.shields.io/badge/Atlas%20Vector%20Search-00684A?logo=mongodb&logoColor=fff&style=flat-square)](https://www.mongodb.com/products/platform/atlas-vector-search) | Tìm các bản dịch mẫu tương tự                          |
| [![OpenAI API](https://img.shields.io/badge/OpenAI%20API-412991?style=flat-square)](https://platform.openai.com/docs/api-reference)                                                               | Một client cho Gemini, OpenAI và các nhà cung cấp khác |
| [![Workers AI](https://img.shields.io/badge/Workers%20AI-F38020?logo=cloudflare&logoColor=fff&style=flat-square)](https://developers.cloudflare.com/workers-ai/)                                  | Embedding bge-m3 cho các cặp câu mẫu                   |
| [![Resend](https://img.shields.io/badge/Resend-000?logo=resend&logoColor=fff&style=flat-square)](https://resend.com/)                                                                             | Email đặt lại mật khẩu và thông báo                    |
| [![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=fff&style=flat-square)](https://www.docker.com/)                                                                      | Container để triển khai                                |
| [![Render](https://img.shields.io/badge/Render-46E3B7?logo=render&logoColor=000&style=flat-square)](https://render.com/)                                                                          | Hosting cho API                                        |
| [![Swagger](https://img.shields.io/badge/Swagger-85EA2D?logo=swagger&logoColor=000&style=flat-square)](https://swagger.io/)                                                                       | Tài liệu API                                           |

### Frontend:

| Công cụ                                                                                                                                          | Dùng để làm gì                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------- |
| [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff&style=flat-square)](https://www.typescriptlang.org/) | Toàn bộ mã nguồn                                        |
| [![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=fff&style=flat-square)](https://vitejs.dev/)                               | Máy chủ phát triển và build                             |
| [![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=000&style=flat-square)](https://reactjs.org/)                           | Trình soạn thảo, trang cá nhân, hồ sơ và trang quản trị |
| [![JSZip](https://img.shields.io/badge/JSZip-555?style=flat-square)](https://stuk.github.io/jszip/)                                              | Giải nén và đóng gói lại tệp DOCX trong trình duyệt     |
| [![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?logo=chartdotjs&logoColor=fff&style=flat-square)](https://www.chartjs.org/)            | Biểu đồ mức sử dụng ở trang cá nhân                     |
| [![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=fff&style=flat-square)](https://tailwindcss.com/) | Giao diện ưu tiên thiết bị di động                      |
| [![Figma](https://img.shields.io/badge/Figma-F24E1E?logo=figma&logoColor=fff&style=flat-square)](https://www.figma.com/)                         | Thiết kế giao diện                                      |

## Thách thức và giải pháp

> Thách thức 1: Dịch đúng thuật ngữ

Chất lượng bản dịch phụ thuộc nhiều nhất vào ví dụ tốt, nên phần lớn công sức dồn vào bộ dữ liệu mô tả ở trên. Sau đó tôi so sánh cấu trúc prompt, số lượng ví dụ và các mô hình để tìm điểm cân bằng giữa chất lượng bản dịch và chi phí mỗi yêu cầu.

> Thách thức 2: Theo kịp công cụ

Năm 2023, LangChain còn ở phiên bản 0.0.x và thay đổi vài tuần một lần, nên khi tài liệu không đủ, tôi đọc mã nguồn của thư viện.

Năm 2026, tôi chuyển ứng dụng khỏi Azure. Atlas Vector Search thay cho LangChain, FAISS và TensorFlow, nên các câu mẫu giờ nằm cùng chỗ với dữ liệu còn lại. Ảnh đại diện chuyển từ Blob Storage sang MongoDB, còn email được gửi qua Resend.

## Tổng kết 🍬

### Kết quả

Ứng dụng đã hỗ trợ công việc dịch thuật thương mại trong năm 2023 và 2024. Sau lần nâng cấp năm 2026, ứng dụng chạy trên một bộ công nghệ gọn hơn và dễ bảo trì hơn.

### Bài học rút ra

Mô hình ngôn ngữ phát triển nhanh hơn ứng dụng. Năm 2023, đưa các bản dịch mẫu tương tự vào prompt là cách cải thiện rõ nhất. Ngày nay các mô hình phổ thông tự xử lý được nhiều thuật ngữ hơn hẳn, và với một công cụ như thế này, tôi sẽ bắt đầu từ một mô hình mã nguồn mở được tinh chỉnh trên chính bộ dữ liệu đó.

Nên tách mô hình khỏi phần còn lại của ứng dụng bằng một lớp trung gian mỏng. Nhà cung cấp, tên mô hình và giá thay đổi vài tháng một lần. Ở đây đổi mô hình chỉ cần một thiết lập, phần còn lại của ứng dụng giữ nguyên.

Viết tài liệu rất đáng công. Sau vài năm quay lại mã nguồn, những phần có ghi lại quyết định dễ hiểu lại hơn nhiều.
