const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=18';

const topics = [
  ['React Native cơ bản', 'Lập trình', '📱'],
  ['JavaScript thực hành', 'Lập trình', '💻'],
  ['Thiết kế UI/UX', 'Thiết kế', '🎨'],
  ['Làm việc với REST API', 'Công nghệ', '🌐'],
  ['Node.js và Express', 'Lập trình', '⚡'],
  ['Thiết kế giao diện Mobile', 'Thiết kế', '✨'],
  ['Cơ sở dữ liệu MongoDB', 'Công nghệ', '🗄️'],
  ['HTML và CSS', 'Lập trình', '🖥️'],
  ['Figma cho người mới', 'Thiết kế', '🖌️'],
  ['Git và GitHub', 'Công nghệ', '🔧'],
  ['Lập trình TypeScript', 'Lập trình', '📘'],
  ['Thiết kế Responsive', 'Thiết kế', '📐'],
  ['SQLite trên điện thoại', 'Công nghệ', '📦'],
  ['React Hooks', 'Lập trình', '⚛️'],
  ['Thiết kế hệ thống màu', 'Thiết kế', '🌈'],
  ['Điện toán đám mây', 'Công nghệ', '☁️'],
  ['Xử lý dữ liệu JSON', 'Lập trình', '📄'],
  ['Thiết kế trải nghiệm người dùng', 'Thiết kế', '🚀'],
];

export async function fetchCourses(simulateError = false) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);

  try {
    const url = simulateError
      ? 'https://jsonplaceholder.typicode.com/invalid-endpoint'
      : API_URL;

    const response = await fetch(url, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error('Máy chủ phản hồi lỗi HTTP ' + response.status);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error('Dữ liệu JSON không hợp lệ.');
    }

    return data.map((item, index) => {
      const topic = topics[index % topics.length];

      return {
        id: item.id,
        title: topic[0],
        category: topic[1],
        icon: topic[2],
        description: 'Tìm hiểu kiến thức và thực hành ' + topic[0] + ' qua các bài tập minh họa.',
        lessons: 8 + index * 2,
        duration: (3 + index) + ' giờ',
        level: index % 3 === 0 ? 'Cơ bản' : 'Trung cấp',
        apiTitle: item.title,
        apiBody: item.body,
        userId: item.userId,
      };
    });
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('Kết nối quá thời gian. Vui lòng thử lại.');
    }

    if (error.message.includes('HTTP')) {
      throw error;
    }

    throw new Error('Không thể tải dữ liệu. Hãy kiểm tra Internet và thử lại.');
  } finally {
    clearTimeout(timer);
  }
}