# Nội dung LinkedIn — Nguyễn Tiến Đạt

Copy/paste từng phần vào đúng chỗ trong LinkedIn.

---

## 1. Tên hiển thị (Name)

```
Nguyễn Tiến Đạt
```

LinkedIn cho phép tối đa 200 ký tự cho tên. Nếu muốn thêm chức danh vào tên:
```
Nguyễn Tiến Đạt
```
(Để chức danh vào trường Headline bên dưới, đây là cách chuẩn LinkedIn khuyến nghị.)

---

## 2. Headline (Tiêu đề) — tối đa 220 ký tự

```
Data Engineer | Apache Spark · Airflow · Kafka · Databricks · SQL | Xây dựng Data Warehouse & Big Data Pipeline end-to-end từ dữ liệu thô đến quyết định kinh doanh
```

**Bản thay thế ngắn hơn (nếu muốn gọn):**
```
Data Engineer (Aspiring) | Spark · Airflow · Kafka · SQL Server · Power BI | HUST K68
```

---

## 3. About (Giới thiệu) — tối đa 2.600 ký tự

```
Xây dựng dữ liệu từ số liệu thô — từ đến quyết định.

Tôi là Nguyễn Tiến Đạt, sinh viên khóa K68 ngành Khoa học Máy tính, Trường Đại học Bách khoa Hà Nội (HUST), chuyên ngành Khoa học Dữ liệu (MSSV 20235674).

Tôi hướng đến vị trí Data Engineer, và trong quá trình học tôi tự xây dựng các hệ thống dữ liệu hoàn chỉnh để kiểm chứng năng lực bằng dữ liệu thật thay vì dựa vào lý thuyết.

CÁC DỰ ÁN TÔI ĐÃ XÂY DỰNG

▸ NYC Taxi Data Pipeline 2024 (github.com/Datt106/NYC-Taxi-Data-Pipeline)
Pipeline Big Data xử lý hơn 41.17 triệu chuyến xe Yellow Taxi năm 2024 trên Apache Spark (PySpark), theo mô hình Medallion:
  • Bronze: chuẩn hóa schema, thêm metadata lineage (_ingestion_timestamp, _source_file, _batch_id)
  • Silver: làm sạch, chuẩn hóa tên snake_case, tính derived metrics (tip %, quãng giữ), lọc dữ liệu không hợp lệ
  • Gold: 4 data mart — Monthly KPIs, Top Routes (Window Rank), Hourly Demand, Payment & Tips
  • Broadcast Join bảng tra cứu 265 khu vực taxi, phân vùng theo năm/tháng

▸ Data Warehouse cho E-commerce (github.com/Datt106/Data-Warehouse-cho-E-commerce)
Kho dữ liệu end-to-end trên Databricks với Delta Lake, gồm dashboard Power BI và hệ thống cảnh báo doanh thu (ngưỡng tăng > 30%, giảm < -20%).

▸ Kimball DW — Ad Pageview Analytics (github.com/Datt106/DashBoard)
Kho dữ liệu star schema theo Kimball từ log pageview quảng cáo trên 2 nền tảng Mobile/PC: 1 bảng fact + 5 bảng dimension, tích hợp GeoIP lookup offline để phân tích phân bố địa lý theo IP.

▸ Sales & Revenue Analysis (github.com/Datt106/Sales-Revenue-Analysis)
Kho phân tích doanh thu bán hàng trên SQL Server, ETL 3 bước bằng SSIS theo Star Schema (Fact_Sales + 4 dimension), trực quan hóa bằng Power BI.

▸ DE Genesis — Môi trường thực hành 6 tuần (github.com/Datt106/DE-Genesis)
Môi trường Docker triển khai roadmap Data Engineering 6 tuần: PostgreSQL/MySQL → HDFS/Spark → Kafka → Airflow/NiFi → Prometheus/Grafana.

STACK KỸ THUẬT
• Data platform: Apache Spark, Databricks, Apache Airflow, Apache Kafka, Apache NiFi, Delta Lake, HDFS
• Cơ sở dữ liệu: PostgreSQL, MySQL, SQL Server, ClickHouse
• Ngôn ngữ: Python, SQL, Java, T-SQL, PLpgSQL, Bash
• BI & vận hành: Power BI, Metabase, Prometheus, Grafana, Docker

CHỨNG CHỈ
• Introduction to Data Engineering — IBM (09/2025)
• Python for Data Science, AI & Development — IBM (11/2025)

MỤI TIÊU CỦA TÔI
Tôi tìm kiếm cơ hội trong môi trường dữ liệu thực, nơi tôi có thể học từ người có kinh nghiệm và đóng góp vào hệ thống đang vận hành. Mỗi dự án trong portfolio của tôi đều được xây dựng từ tệ dữ liệu thựt, có kiểm chứng kết quả đầu ra.

GitHub: github.com/Datt106
Portfolio: https://datt106.github.io/dat-portfolio/
```

---

## 4. Kinh nghiệm (Experience)

### 4.1. Data Engineer — Dự án cá nhân (Self-directed)

```
Data Engineer (Dự án cá nhân)
2023 · 10/2024 → Hiện tại · Hà Nội, Việt Nam
```

**Mô tả công việc:**
```
Tự thiết kế và vận hành các hệ thống dữ liệu end-to-end trong phạm vi chuyên ngành Khoa học Dữ liệu.

• Xây dựng 6 pipeline dữ liệu hoàn chỉnh với tổng 9 repository public trên GitHub
• Thiết kế mô hình Medallion (Bronze/Silver/Gold) và Kimball Star Schema cho các bài toán phân tích khác nhau
• Xử lý quy mô dữ liệu lớn: 41.17 triệu bản ghi chuyến xe taxi NYC trên Apache Spark
• Tích hợp GeoIP lookup, window function ranking, Broadcast Join và phân vùng theo năm/tháng
• Triển khai hệ thống cảnh báo doanh thu tự động theo ngưỡng biến động
• Thiết lập môi trường Docker với 9+ dịch vụ dữ liệu (PostgreSQL, Spark, Kafka, Airflow, NiFi, Prometheus, Grafana)
• Viết tài liệu báo cáo dự án và hướng dẫn chạy bằng tiếng Việt cho từng hệ thống
```

### 4.2. Sinh viên Khoa học Dữ liệu — HUST

```
Sinh viên Khoa học Dữ liệu
2022 · 09/2024 → Hiện tại · Trường Đại học Bách khoa Hà Nội (HUST)
```

**Mô tả công việc:**
```
Chuyên ngành Khoa học Dữ liệu, khóa K68 (MSSV 20235674).

• Nền tảng về cơ sở dữ liệu quan hệ, hệ thống phân tán và xử lý dữ liệu lớn
• Tự học và thực hành chuyên sâu Data Engineering ngoài chương trình chính
• Hoàn thành 2 chứng chỉ IBM về Data Engineering và Python for Data Science/AI
```

---

## 5. Dự án (Projects) — thêm vào mục "Projects" của LinkedIn

### 5.1
```
Tên: NYC Taxi Data Pipeline 2024
Mô tả: Pipeline Big Data xử lý hơn 41 triệu chuyến xe Yellow Taxi năm 2024 bằng Apache Spark (PySpark), theo mô hình Medallion Bronze → Silver → Gold. Bao gồm 4 data mart (Monthly KPIs, Top Routes, Hourly Demand, Payment & Tips), broadcast join bảng tra cứu 265 khu vực taxi và bảng audit ghi nhận bản ghi bất thường.
URL: https://github.com/Datt106/NYC-Taxi-Data-Pipeline
Kỹ năng: PySpark, Apache Spark, Data Modeling, Medallion Architecture, Parquet
```

### 5.2
```
Tên: Data Warehouse cho E-commerce
Mô tả: Kho dữ liệu end-to-end cho nền tảng thương mại điện tử trên Databricks với Delta Lake, gồm pipeline Bronze/Silver/Gold, dashboard Power BI (doanh thu, đơn hàng, tốc độ tăng trưởng) và hệ thống cảnh báo khi doanh thu biến động vượt ngưỡng.
URL: https://github.com/Datt106/Data-Warehouse-cho-E-commerce
Kỹ năng: Databricks, Delta Lake, Apache Spark, SQL, Power BI
```

### 5.3
```
Tên: Kimball Data Warehouse — Ad Pageview Analytics
Mô tả: Kho dữ liệu star schema theo Kimball từ log pageview quảng cáo trên 2 nền tảng Mobile và PC. Gồm 1 bảng fact và 5 bảng dimension, tích hợp GeoIP lookup offline (DB-IP mmdb) để phân tích phân bố địa lý theo IP, orchestration bằng script bash cho chu kỳ 10 ngày.
URL: https://github.com/Datt106/DashBoard
Kỹ năng: Apache Spark, HDFS, Kimball Dimension Modeling, GeoIP, Parquet
```

### 5.4
```
Tên: Sales & Revenue Analysis
Mô tả: Kho phân tích doanh thu bán hàng trên SQL Server với quy trình ETL 3 bước (Extract → Transform → Load) xây dựng bằng SSIS. Mô hình Star Schema gồm Fact_Sales và 4 bảng dimension (Date, Product, Customer, Territory), trực quan hóa bằng Power BI.
URL: https://github.com/Datt106/Sales-Revenue-Analysis
Kỹ năng: SQL Server, SSIS, Power BI, Star Schema, ETL
```

### 5.5
```
Tên: DE Genesis — Môi trường thực hành Data Engineering 6 tuần
Mô tả: Môi trường Docker triển khai roadmap Data Engineering 6 tuần theo từng giai đoạn: PostgreSQL/MySQL → HDFS/Spark → Kafka → Airflow/NiFi → Prometheus/Grafana. Kèm bộ script PowerShell quản lý môi trường và tài liệu compliance từng hạng mục.
URL: https://github.com/Datt106/DE-Genesis
Kỹ năng: Docker, Apache Airflow, Apache Kafka, Apache NiFi, Grafana
```

### 5.6
```
Tên: Ordering System — JavaFX
Mô tả: Ứng dụng quản lý đơn hàng desktop viết bằng JavaFX 21 theo kiến trúc Maven + FXML, lưu trữ SQLite, phân tách lớp model/repository/service/view, có unit test với JUnit 5, Mockito và TestFX.
URL: https://github.com/Datt106/Ordering_System
Kỹ năng: Java, JavaFX, Maven, SQLite, JUnit
```

---

## 6. Kỹ năng (Skills) — thêm theo thứ tự

Đặt 10 skill đầu là skill quan trọng nhất (LinkedIn hiển thị 3 skill nổi bật đầu tiên và dùng skill để xếp hạng profile):

```
Apache Spark
Apache Airflow
Apache Kafka
SQL
Databricks
Python
Delta Lake
SQL Server
Power BI
Docker
```

Có thể thêm (LinkedIn cho tối đa 50 skill, hiển thị tối đa 10):
```
Data Modeling
Medallion Architecture
Kimball Dimension Modeling
Data Warehouse
ETL
Apache NiFi
HDFS
PostgreSQL
MySQL
ClickHouse
PLpgSQL
T-SQL
Java
Bash
Metabase
Prometheus
Grafana
Data Pipeline
Data Engineering
Star Schema
Parquet
GeoIP
Window Functions
Streaming
Schema Evolution
Data Lineage
Data Quality
```

---

## 7. Chứng chỉ (Licenses & Certifications)

Đã có sẵn trên profile — chỉ cần sửa tên cho nhất quán:
```
Introduction to Data Engineering — IBM · 09/2025 · ID: GDIWSX47S380
Python for Data Science, AI & Development — IBM · 11/2025 · ID: M3X9DMDXVT4O
```

Nên thêm 1 chứng chỉ bổ sung (nếu đã có hoặc sắp lấy):
```
Google Data Analytics Professional Certificate
AWS Certified Data Analytics
Databricks Certified Data Engineer Associate
```

---

## 8. Học vấn (Education)

```
Đại học Bách khoa Hà Nội (HUST)
Khoa học Máy tính — Chuyên ngành Khoa học Dữ liệu
Khóa K68 · 09/2024 → Hiện tại · MSSV 20235674
```

Mô tả:
```
Chuyên ngành Khoa học Dữ liệu. Tập trung vào cơ sở dữ liệu, hệ thống phân tán, xử lý dữ liệu lớn và học sâu về Data Engineering ngoài chương trình học chính.
```

---

## 9. Thông tin liên hệ (Contact info)

```
Email: (điều email thật của bạn — GitHub hiện dùng 147820203+Datt106@users.noreply.github.com nên nên tạo email chuyên nghiệp)
Website: https://datt106.github.io/dat-portfolio/
GitHub: github.com/Datt106
LinkedIn: linkedin.com/in/7-nguyễn-tiến-đạt-a56688385
```

---

## 10. Ảnh đại diện & Banner

- **Ảnh đại diện:** dùng ảnh chụp mặt rõ nét, nền đơn sắc, mặc business casual hoặc smart casual. Kích thước ngang 400x400px. LinkedIn hiển thị ảnh tròn rất nhỏ nên khuôn mặt phải chiếm ~70% khung hình.
- **Banner:** 1584x396px. Gợi ý nội dung — nền tối gradient xanh tím, chữ "DATA ENGINEER | SPARK · AIRFLOW · KAFKA" góc phải, dòng "Từ dữ liệu thô đến quyết định kinh doanh".

---

## 11. Bài đăng mẫu (Posts) — để tăng tương tác

### Bài 1: Giới thiệu bản thân
```
Mình vừa hoàn thiện hồ sơ LinkedIn và muốn giới thiệu chính thức với mọi người.

Mình là Nguyễn Tiến Đạt, sinh viên Khoa học Dữ liệu khóa K68 tại ĐH Bách khoa Hà Nội (HUST), đang theo đuổi hướng Data Engineer.

Thay vì chỉ học lý thuyết, mình xây dựng pipeline dữ liệu thật để kiểm chứng năng lực. Một vài dự án gần đây:

▸ Pipeline xử lý hơn 41 triệu chuyến xe taxi NYC bằng Apache Spark, theo mô hình Medallion Bronze → Silver → Gold
▸ Kho dữ liệu thương mại điện tử trên Databricks với Delta Lake + Power BI
▸ Kho dữ liệu star schema theo Kimball từ log pageview quảng cáo, tích hợp GeoIP

Bài học lớn nhất: hiểu dữ liệu thật sự khác xa nhiều so với slide. Chỉ khi đối mặt với dữ liệu bẩn, thiếu giá trị, sai schema thì mới hiểu vì sao "data quality" là phần khó nhất của công việc Data Engineer.

Mọi người đang làm trong lĩnh vực dữ liệu, mình rất mong được giao lưu và học hỏi!

#DataEngineering #BigData #ApacheSpark #DataWarehouse #HUST
```

### Bài 2: Bài học từ dự án
```
Một bài học từ project pipeline 41 triệu chuyến xe taxi mà mình muốn chia sẻ:

Khi mới bắt đầu, mình nghĩ Silver layer chỉ cần "làm sạch dữ liệu". Thực tế thì:
  1. Schema của PC có 29 trường, Mobile có 28 trường → chỉ số của user_id và client_ip bị lệch nhau
  2. Đọc chung index là bug không phải feature
  3. Bản ghi sai không chỉ là giá trị null, mà còn là chuyến đi không tồn tại trong bảng tra cứu khu vực

Kết luận: đừng bao giờ assume schema giống nhau giữa các nguồn. Validate schema ở tầng Bronze, chứ đừng đợi đến khi dữ liệu đã chạy lỗi.

Đây là loại bug chỉ lộ ra khi chạy dữ liệu thật — đọc sách sẽ không bao giờ bắt được.

#DataEngineering #DataQuality #ApacheSpark #Learning
```

### Bài 3: Chia sẻ roadmap
```
Mình vừa hoàn thành 6 tuần roadmap Data Engineering hands-on và muốn chia sẻ cách học mà mình thấy hiệu quả nhất:

Tuần 1–2: PostgreSQL + MySQL — nền tảng SQL
Tuần 3: HDFS + Spark — xử lý dữ liệu lớn
Tuần 4: Kafka — streaming ingestion
Tuần 5: Airflow + NiFi — orchestration
Tuần 6: Prometheus + Grafana — monitoring

Điều mình học được: đừng học công cụ trước khi có bài toán. Mỗi tuần mình đặt một mục tiêu cụ thể và build được một thứ chạy được thật, thay vì đọc hết tài liệu rồi bỏ.

Repo đã public, ai quan tâm thì tham khảo nhé.

#DataEngineering #Learning #Roadmap #Docker
```

---

## 12. Checklist hoàn thiện profile

- [ ] Đổi tên hiển thị thành "Nguyễn Tiến Đạt"
- [ ] Đặt Headline (mục 2)
- [ ] Dán About (mục 3)
- [ ] Thêm 2 mục Experience (mục 4)
- [ ] Thêm 6 Projects (mục 5)
- [ ] Thêm 10-30 Skills, sắp xếp theo thứ tự ưu tiên (mục 6)
- [ ] Sửa tên chứng chỉ cho nhất quán (mục 7)
- [ ] Thêm Education (mục 8)
- [ ] Điền Contact info + email thật (mục 9)
- [ ] Upload ảnh đại diện + banner (mục 10)
- [ ] Đăng 1-2 bài trong tuần đầu (mục 11)
- [ ] Bật "Share profile with network" trong cài đặt
- [ ] Kết nối với 20-30 người trong cộng đồng Data Engineering VN
- [ ] Tham gia 3-5 group: Data Engineering Vietnam, HUST Khoa học Dữ liệu, Apache Spark VN
