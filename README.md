# TH02 - DUY LEARN

## 1. Thông tin sinh viên

- Họ và tên: Nguyễn Lê Duy Anh
- Bài thực hành: TH02
- Tên ứng dụng: DUY LEARN
- Chủ đề: Ứng dụng danh sách khóa học sử dụng REST API
- GitHub: https://github.com/dianh2456

## 2. Giới thiệu ứng dụng

DUY LEARN là ứng dụng danh sách khóa học được xây dựng bằng React Native và Expo.

Ứng dụng sử dụng REST API để lấy dữ liệu JSON, hiển thị danh sách khóa học, tìm kiếm, lọc danh mục và xem chi tiết.

Thông qua bài thực hành, em tìm hiểu cách kết nối API, quản lý trạng thái và xử lý lỗi khi thiết bị mất kết nối Internet.

## 3. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- REST API
- JSON
- Fetch API
- useState
- useEffect
- useCallback
- FlatList
- ActivityIndicator

## 4. Các chức năng

- Hiển thị danh sách 18 khóa học minh họa.
- Tìm kiếm khóa học theo từ khóa.
- Lọc theo danh mục Lập trình, Thiết kế và Công nghệ.
- Xem thông tin chi tiết khóa học.
- Hiển thị dữ liệu JSON gốc.
- Hiển thị trạng thái đang tải dữ liệu.
- Thông báo kết nối API thành công.
- Xử lý lỗi mất kết nối Internet.
- Xử lý lỗi HTTP.
- Thử lại khi xảy ra lỗi.
- Kéo xuống để làm mới dữ liệu.
- Giao diện thích nghi với kích thước màn hình.

## 5. REST API

API kiểm thử:

https://jsonplaceholder.typicode.com/posts?_limit=18

Phương thức: GET

Ứng dụng sử dụng fetch để gửi yêu cầu đến máy chủ và đọc dữ liệu JSON trả về.

JSONPlaceholder cung cấp dữ liệu bài viết mẫu. Tên khóa học, danh mục, thời lượng và nội dung học tập được ánh xạ thành dữ liệu minh họa phục vụ bài thực hành.

## 6. Cấu trúc thư mục

    th02-course-api/
    ├── App.js
    ├── index.js
    ├── app.json
    ├── package.json
    ├── README.md
    ├── .gitignore
    ├── src/
    │   ├── components/
    │   │   └── CourseCard.js
    │   ├── hooks/
    │   │   └── useCourses.js
    │   ├── screens/
    │   │   └── CoursesScreen.js
    │   └── services/
    │       └── courseApi.js
    └── images/
        ├── 01-trang-chu.png
        ├── 02-api-thanh-cong.png
        ├── 03-tim-kiem.png
        ├── 04-loc-danh-muc.png
        ├── 05-chi-tiet.png
        ├── 06-dang-tai.png
        ├── 07-loi-mat-mang.png
        └── 08-thu-lai.png

## 7. Giải thích mã nguồn

### App.js

Khởi tạo ứng dụng và hiển thị màn hình chính.

### CourseCard.js

Component tái sử dụng để hiển thị thông tin từng khóa học.

### CoursesScreen.js

Xây dựng giao diện danh sách, tìm kiếm, lọc danh mục và xem chi tiết khóa học.

### courseApi.js

Thực hiện kết nối REST API, đọc dữ liệu JSON, kiểm tra phản hồi HTTP và xử lý lỗi kết nối.

### useCourses.js

Sử dụng React Hooks để quản lý dữ liệu, trạng thái đang tải, làm mới và thông báo lỗi.

## 8. Một số đoạn mã chính

### Gửi yêu cầu đến REST API

```javascript
const response = await fetch(url, {
  signal: controller.signal,
});

if (!response.ok) {
  throw new Error('Máy chủ phản hồi lỗi HTTP ' + response.status);
}

const data = await response.json();
```

### Quản lý trạng thái

```javascript
const [courses, setCourses] = useState([]);
const [loading, setLoading] = useState(true);
const [refreshing, setRefreshing] = useState(false);
const [error, setError] = useState('');
```

### Tải dữ liệu khi mở ứng dụng

```javascript
useEffect(() => {
  loadCourses();

  return () => {
    requestId.current += 1;
  };
}, [loadCourses]);
```

### Lọc danh sách khóa học

```javascript
const filtered = courses.filter(item => {
  const keyword = search.trim().toLowerCase();

  const matchesSearch =
    item.title.toLowerCase().includes(keyword) ||
    item.description.toLowerCase().includes(keyword);

  const matchesCategory =
    category === 'Tất cả' || item.category === category;

  return matchesSearch && matchesCategory;
});
```

## 9. Hướng dẫn cài đặt và chạy

### Bước 1: Cài đặt môi trường

- Cài đặt Node.js.
- Cài đặt Visual Studio Code.
- Cài đặt Expo Go trên điện thoại.

### Bước 2: Cài đặt thư viện

```bash
npm install
```

### Bước 3: Khởi động ứng dụng

```bash
npx expo start --tunnel -c
```

### Bước 4: Kiểm thử

Quét mã QR bằng điện thoại và mở ứng dụng bằng Expo Go.

## 10. Hình ảnh minh chứng

### Ảnh 01 - Giao diện trang chủ

![Trang chủ](images/01-trang-chu.png)

### Ảnh 02 - Kết nối REST API thành công

![API thành công](images/02-api-thanh-cong.png)

### Ảnh 03 - Tìm kiếm khóa học

![Tìm kiếm](images/03-tim-kiem.png)

### Ảnh 04 - Lọc khóa học theo danh mục

![Lọc danh mục](images/04-loc-danh-muc.png)

### Ảnh 05 - Xem chi tiết khóa học

![Chi tiết khóa học](images/05-chi-tiet.png)

### Ảnh 06 - Trạng thái đang tải dữ liệu

![Đang tải](images/06-dang-tai.png)

### Ảnh 07 - Xử lý lỗi mất kết nối Internet

![Lỗi mất mạng](images/07-loi-mat-mang.png)

### Ảnh 08 - Khôi phục kết nối và thử lại

![Thử lại](images/08-thu-lai.png)

## 11. Bảng kiểm thử ứng dụng

| STT | Chức năng | Kết quả mong đợi | Minh chứng |
|---|---|---|---|
| 01 | Mở ứng dụng | Hiển thị giao diện chính | Ảnh 01 |
| 02 | Kết nối API | Hiển thị 18 khóa học | Ảnh 02 |
| 03 | Tìm kiếm JavaScript | Hiển thị khóa học phù hợp | Ảnh 03 |
| 04 | Lọc danh mục Thiết kế | Hiển thị 6 khóa học | Ảnh 04 |
| 05 | Xem chi tiết | Hiển thị thông tin khóa học | Ảnh 05 |
| 06 | Tải lại dữ liệu | Hiển thị ActivityIndicator | Ảnh 06 |
| 07 | Tắt Internet | Hiển thị thông báo lỗi | Ảnh 07 |
| 08 | Bật Internet và thử lại | Khôi phục danh sách khóa học | Ảnh 08 |

## 12. Xử lý khi mất kết nối Internet

Khi điện thoại mất kết nối Internet, ứng dụng không thể gửi yêu cầu đến REST API.

Ứng dụng sử dụng try, catch và finally để xử lý lỗi, dừng trạng thái đang tải và hiển thị thông báo phù hợp.

Người dùng có thể bật lại Internet và nhấn nút Thử lại để tải dữ liệu.

Ứng dụng chưa hỗ trợ lưu dữ liệu ngoại tuyến lâu dài. Đây là chức năng có thể phát triển thêm trong tương lai.

## 13. Kiến thức đạt được

Qua bài thực hành, em tìm hiểu được:

- Cách sử dụng REST API trong React Native.
- Cách sử dụng fetch và xử lý dữ liệu JSON.
- Cách sử dụng useState và useEffect.
- Cách tách giao diện khỏi phần xử lý dữ liệu.
- Cách sử dụng FlatList để hiển thị danh sách.
- Cách xử lý trạng thái loading và error.
- Cách kiểm thử ứng dụng khi mất mạng.
- Cách tổ chức mã nguồn React Native.

## 14. Hướng phát triển

- Xây dựng API khóa học riêng.
- Bổ sung đăng nhập và đăng ký.
- Lưu khóa học yêu thích.
- Lưu dữ liệu ngoại tuyến.
- Theo dõi tiến độ học tập.

## 15. Kết luận

Bài thực hành giúp em hiểu rõ hơn về cách xây dựng ứng dụng di động kết nối REST API, quản lý trạng thái và xử lý lỗi trong React Native.

Ứng dụng DUY LEARN được xây dựng nhằm vận dụng các kiến thức đã học vào một sản phẩm thực hành có giao diện trực quan và dễ sử dụng.

---

Sinh viên thực hiện: Nguyễn Lê Duy Anh

DUY LEARN - TH02 - React Native REST API