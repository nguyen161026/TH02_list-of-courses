const DEFAULT_API_URL = 'https://dummyjson.com/products?limit=20';

const LEVEL_POOL = ['Cơ bản', 'Trung cấp', 'Nâng cao'];

export async function fetchCourses({ apiUrl = DEFAULT_API_URL, timeoutMs = 8000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: Không thể tải dữ liệu từ máy chủ.`);
    }

    const data = await response.json();
    const rawItems = Array.isArray(data) ? data : data.products || data.courses || [];

    return rawItems.map((item, index) => ({
      id: String(item.id ?? index + 1),
      title: item.title || 'Khóa học chưa có tên',
      instructor: item.brand || 'Giảng viên hệ thống',
      category: item.category || 'general',
      level: item.level || LEVEL_POOL[index % LEVEL_POOL.length],
      durationHours: item.durationHours || Math.max(4, Math.round((item.stock || 20) / 3)),
      rating: Number(item.rating ?? 4.5).toFixed(1),
      price: Number(item.price ?? 0),
      description: item.description || '',
    }));
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw new Error('Yêu cầu quá thời gian chờ (Timeout). Vui lòng kiểm tra kết nối mạng.');
    }
    throw new Error(error?.message || 'Lỗi kết nối mạng. Không thể tải danh sách khóa học.');
  } finally {
    clearTimeout(timer);
  }
}