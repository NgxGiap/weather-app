import NodeCache from 'node-cache';

// stdTTL = thời gian sống mặc định của cache (giây)
// checkperiod = khoảng thời gian node-cache tự dọn cache hết hạn
const cache = new NodeCache({
  stdTTL: 600,      // mặc định 10 phút
  checkperiod: 120, // 2 phút dọn 1 lần
});

// Lấy dữ liệu từ cache
const getCache = (key) => {
  return cache.get(key);
};

// Lưu dữ liệu vào cache
// ttl truyền vào theo giây, nếu không truyền thì dùng stdTTL
const setCache = (key, value, ttl = 600) => {
  return cache.set(key, value, ttl);
};

// Xóa 1 key cache
const deleteCache = (key) => {
  return cache.del(key);
};

// Xóa toàn bộ cache
const clearCache = () => {
  return cache.flushAll();
};

export {
  getCache,
  setCache,
  deleteCache,
  clearCache,
};