---
title: "GeoDecode: liên kết giếng khoan bằng ML"
ogTitle:
  - "GeoDecode:"
  - "liên kết"
  - "giếng khoan"
  - "bằng ML"
introduction: "Ứng dụng Windows tự động liên kết giếng khoan bằng LightGBM và DTW, đồng thời dự đoán tính chất tầng chứa bằng mạng nơ-ron có ràng buộc vật lý."
summary: "Ứng dụng Windows tự động liên kết giếng khoan bằng LightGBM và DTW, đồng thời dự đoán tính chất tầng chứa bằng mạng nơ-ron có ràng buộc vật lý."
mainTag: dự án cá nhân
tags:
  - Python
  - PyQt5
  - LightGBM
  - PyTorch
  - Địa chất
---

## Mục tiêu và yêu cầu

Liên kết giếng khoan là lần theo cùng một lớp địa chất qua mọi giếng của mỏ. Do cấu trúc địa chất quá phức tạp, chưa có công cụ nào làm việc này hoàn toàn tự động, nên các nhà địa chất vẫn xác định phần lớn marker thủ công, từng giếng một. Mục tiêu là một ứng dụng tự động hóa việc này: marker xác định trên giếng tham chiếu được chuyển sang mọi giếng còn lại, kèm độ tin cậy cho từng marker.

Điểm xuất phát là một nguyên mẫu ứng dụng desktop để nhập, làm sạch và phân tích tài liệu địa vật lý của một giếng, cùng hai script nghiên cứu. Một script dùng LightGBM để gộp nhiều đường cong thành một đường cong liên kết, script kia dự đoán tính chất tầng chứa bằng mạng nơ-ron có ràng buộc vật lý. Tôi gộp tất cả thành một công cụ mà các nhà địa chất tự chạy được.

Yêu cầu ban đầu:

- Chạy cả hai mô hình ngay trong ứng dụng, trên các giếng và khoảng độ sâu do nhà địa chất chọn, không cần dòng lệnh
- Hiển thị kết quả trên mặt cắt liên kết quen thuộc với nhà địa chất: các giếng đặt cạnh nhau, marker nối với nhau qua các giếng
- Cho biết mức độ tin cậy của từng marker tự động
- Đóng gói thành chương trình Windows chạy được trên máy không có Python

## Tính năng

### Nhập và xử lý dữ liệu

Nhập dữ liệu, xử lý đường cong và DTALOG có sẵn từ nguyên mẫu. Tôi bổ sung chức năng nhập cả thư mục tệp LAS cùng lúc.

- Nhập dữ liệu: nạp tệp LAS vào cơ sở dữ liệu giếng
- Xử lý đường cong: loại bỏ giá trị đột biến, làm trơn và lấp khoảng trống
- DTALOG (phân tích xu hướng lắng đọng): khớp mô hình tự hồi quy cho một đường cong và vẽ sai số dự báo để thấy rõ chỗ xu hướng lắng đọng thay đổi

### ALC: liên kết tự động

Nhà địa chất chọn giếng tham chiếu và đánh dấu các marker trên đó bằng cách nhấp vào đường cong hoặc nhập độ sâu. LightGBM gộp GR, NPHI, DT và LLD thành một đường cong tổng hợp (LZ) cho từng giếng, rồi DTW chuyển từng marker từ giếng tham chiếu sang các giếng khác. Marker hiện dần theo từng giếng, mỗi marker kèm độ tin cậy.

![mặt cắt liên kết ALC](/images/work/geodecode/alc.mp4 "Giếng tham chiếu DEMO-1 ở bên trái. Mỗi giếng có GR, LLD và đường cong tổng hợp LZ. Đường màu xanh lá nối cùng một marker giữa các giếng, con số phần trăm là độ tin cậy")

Làm phẳng theo một marker cho thấy chiều dày các lớp thay đổi thế nào trong mỏ.

![các giếng được làm phẳng theo một marker](/images/work/geodecode/level.mp4 "Cùng các giếng đó, làm phẳng theo marker M02")

### PIN: minh giải vật lý đá

PIN dự đoán hàm lượng sét (Vsh), độ rỗng (Por) và độ bão hòa nước (Sw) tại mọi độ sâu của từng giếng. Đầu vào là bốn đường cong: LLD, NPHI, DT và GR chuẩn hóa theo từng giếng. Mô hình là một mạng nơ-ron residual đa nhiệm cỡ nhỏ. Khi huấn luyện, hàm mất mát còn phạt những dự đoán vi phạm các quan hệ vật lý đá, như phương trình Indonesia cho độ bão hòa nước và quan hệ Clavier giữa hàm lượng sét và GR, nhờ đó kết quả luôn hợp lý về mặt vật lý.

![minh giải PIN](/images/work/geodecode/pin.mp4 "Vsh, độ rỗng và Sw dự đoán cho từng giếng, kèm marker từ ALC. Bảng bên dưới là chiều dày hiệu dụng và chiều dày chứa sản phẩm")

## Công nghệ sử dụng

| Công cụ                                                                                                                                               | Dùng để làm gì                                                                 |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| [![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=fff&style=flat-square)](https://www.python.org/)                          | Ứng dụng và cả hai tiến trình chạy mô hình                                     |
| [![PyQt5](https://img.shields.io/badge/PyQt5-41CD52?logo=qt&logoColor=fff&style=flat-square)](https://www.riverbankcomputing.com/software/pyqt/)      | Giao diện desktop và việc chạy các tiến trình qua QProcess                     |
| [![Matplotlib](https://img.shields.io/badge/Matplotlib-11557C?style=flat-square)](https://matplotlib.org/)                                            | Các mặt cắt liên kết và minh giải tương tác                                    |
| [![pandas / NumPy](https://img.shields.io/badge/pandas%20%2F%20NumPy-150458?logo=pandas&logoColor=fff&style=flat-square)](https://pandas.pydata.org/) | Dữ liệu đường cong và phần tính đặc trưng đã vector hóa                        |
| [![lasio](https://img.shields.io/badge/lasio-555?style=flat-square)](https://github.com/kinverarity1/lasio)                                           | Đọc và ghi tệp LAS                                                             |
| [![LightGBM](https://img.shields.io/badge/LightGBM-555?style=flat-square)](https://lightgbm.readthedocs.io/)                                          | Đường cong tổng hợp để liên kết                                                |
| [![dtw-python](https://img.shields.io/badge/dtw--python-555?style=flat-square)](https://dynamictimewarping.github.io/)                                | Thuật toán căn chỉnh chuyển marker từ giếng tham chiếu sang các giếng khác     |
| [![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?logo=pytorch&logoColor=fff&style=flat-square)](https://pytorch.org/)                          | Mạng nơ-ron có ràng buộc vật lý cho hàm lượng sét, độ rỗng và độ bão hòa nước  |
| [![PyInstaller](https://img.shields.io/badge/PyInstaller-555?style=flat-square)](https://pyinstaller.org/)                                            | Bản build Windows trong một thư mục, gồm ứng dụng và cả hai tiến trình mô hình |

Mã nguồn không công khai vì ứng dụng được xây dựng trên dữ liệu giếng khoan của một công ty.

## Thách thức và giải pháp

> Thách thức 1: Mô hình nặng trong một ứng dụng desktop

Cả hai mô hình đều quá nặng để chạy trong giao diện, nên mỗi mô hình chạy trong một tiến trình riêng và báo tiến độ, còn giao diện vẫn phản hồi bình thường. Bản thân việc liên kết cũng chậm: một lần chạy trên hai giếng mất 133 giây, chủ yếu vì entropy trượt được tính bằng một hàm Python. Vector hóa phép tính này và thêm bộ nhớ đệm cho tệp LAS đã rút thời gian xuống 24 giây mà kết quả vẫn như cũ. Các phép căn chỉnh giờ chạy song song, nhiều nhất mà bộ nhớ trống cho phép, còn mặt cắt giữ các đường cong trong bộ nhớ đệm nên khi cuộn không phải đọc lại dữ liệu từ đĩa.

> Thách thức 2: Nên tin một marker tự động đến mức nào

Trên mặt cắt, marker nào trông cũng như nhau, nhìn đường nối không biết mô hình chắc chắn hay chỉ đang đoán. Vì vậy mỗi marker có một điểm tin cậy, tính theo mức khớp giữa đường căn chỉnh xuôi và ngược tại độ sâu đó, và đường nối được tô màu theo điểm này: xanh lá, vàng cam, hoặc nét đứt màu đỏ khi độ khớp thấp.

## Tổng kết 🍬

### Kết quả

Liên kết giếng khoan tự động từ lâu chỉ có trong các bộ phần mềm địa chất thương mại với giấy phép từ hàng chục đến hàng trăm nghìn đô la mỗi năm. GeoDecode cho thấy giờ đây một lập trình viên hiểu chuyên môn có thể xây dựng một công cụ như vậy theo đúng quy trình của một nhóm. Tôi mất khoảng một tháng vào mùa hè năm 2026, và nhóm địa chất đã nhận được bản build Windows tích hợp sẵn cả hai mô hình.
