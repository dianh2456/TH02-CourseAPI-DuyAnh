export async function fetchCourses() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      signal: controller.signal,
      headers: { 'Cache-Control': 'no-cache' },
    });
    if (!response.ok)
      throw new Error('Máy chủ trả lỗi HTTP ' + response.status);
    const rows = await response.json();
    if (
      !Array.isArray(rows) ||
      !rows.every(
        (x) =>
          Number.isInteger(x?.id) &&
          typeof x.title === 'string' &&
          typeof x.body === 'string',
      )
    ) {
      throw new Error('Dữ liệu trả về sai định dạng.');
    }
    return rows;
  } finally {
    clearTimeout(timer);
  }
}
