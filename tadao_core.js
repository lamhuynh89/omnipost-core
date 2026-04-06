require("dotenv").config();
const puppeteer = require("puppeteer-extra");
const StealthPlugin = require("puppeteer-extra-plugin-stealth");
const axios = require("axios");

puppeteer.use(StealthPlugin());

async function getRandomProxy() {
  try {
    const response = await axios.get("https://api.proxyscrape.com/v2/?request=displayproxies&protocol=http&timeout=10000&country=all&ssl=all&anonymity=elite");
    const proxyList = response.data.split('\r\n').filter(p => p.trim() !== '');
    return proxyList.length > 0 ? `http://${proxyList[0]}` : null;
  } catch (err) {
    return null;
  }
}

async function runOmniPostTadao() {
  console.log("🚀 OmniPost Core [Tà Đạo Mode] is booting...");
  
  const proxyServer = await getRandomProxy();
  const args = [
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-blink-features=AutomationControlled"
  ];
  
  if (proxyServer) {
    args.push(`--proxy-server=${proxyServer}`);
    console.log(`🌐 Using Elite Proxy: ${proxyServer}`);
  }

  // Cấu hình dùng thẳng trình duyệt Chrome có sẵn trên máy để tránh lỗi tải Chromium
  const browser = await puppeteer.launch({
    headless: false,
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", // Đường dẫn Chrome mặc định trên Windows
    args: args
  });

  const page = await browser.newPage();
  await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36");

  try {
    console.log("Đang truy cập X.com bằng Proxy...");
    await page.goto("https://twitter.com/login", { waitUntil: "networkidle2", timeout: 60000 });
    console.log("✅ Đã vượt qua tường lửa truy cập trang Login thành công!");
    await new Promise(r => setTimeout(r, 10000));
  } catch (err) {
    console.error("❌ Lỗi mạng (Có thể do proxy chết):", err.message);
  } finally {
    await browser.close();
  }
}

runOmniPostTadao();
