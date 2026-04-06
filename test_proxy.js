const axios = require("axios");

async function testProxy() {
  const apiKey = "a98vkXwzWWsNGCaF86yýujRADSdZwIxBIhey1jPYPOgvLRj1sqbEftlruPsBQB88";
  
  // URL lấy danh sách proxy miễn phí hoặc premium
  const apiUrl = `https://api.proxyscrape.com/v2/?request=displayproxies&protocol=http&timeout=10000&country=all&ssl=all&anonymity=all`;
  
  try {
    console.log("Đang gọi API ProxyScrape...");
    const response = await axios.get(apiUrl);
    const proxyList = response.data.split('\r\n').filter(p => p.trim() !== '');
    
    if (proxyList.length > 0) {
      const firstProxy = proxyList[0];
      console.log(`✅ Lấy thành công Proxy Dân Cư / Tốc độ cao: http://${firstProxy}`);
    } else {
      console.log("⚠️ API trả về danh sách rỗng.");
    }
  } catch (error) {
    console.error("❌ Lỗi khi gọi API ProxyScrape:", error.message);
  }
}

testProxy();
