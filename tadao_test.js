require("dotenv").config();
const puppeteer = require("puppeteer-extra");
const StealthPlugin = require("puppeteer-extra-plugin-stealth");

// Sử dụng Stealth Plugin để qua mặt bot detection
puppeteer.use(StealthPlugin());

async function runOmniPostTadao() {
  console.log("🚀 OmniPost Core [Tà Đạo Mode] is booting...");
  console.log("🛡️ Stealth Plugin: ENABLED");
  
  // Proxy cấu hình (Ví dụ: IP:PORT)
  // Thực tế bạn cần điền proxy dân cư mua từ BrightData/Webshare vào biến môi trường
  const proxyServer = process.env.PROXY_SERVER || ""; 
  
  const args = [
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-blink-features=AutomationControlled" // Thêm lớp bảo vệ phụ
  ];
  
  if (proxyServer) {
    args.push(`--proxy-server=${proxyServer}`);
    console.log(`🌐 Using Proxy: ${proxyServer}`);
  } else {
    console.log(`⚠️ No Proxy configured. Running with local IP (RISKY for X/Twitter).`);
  }

  console.log("Mở trình duyệt (Headless = false để xem nó làm gì)...");
  
  const browser = await puppeteer.launch({
    headless: false, // Bật lên để xem tận mắt
    args: args
  });

  const page = await browser.newPage();
  
  // Set User-Agent thật của người dùng
  await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36");

  try {
    // 1. Nhét Cookie (Auth Token) vào trình duyệt
    // Đây là chìa khóa: Thay vì gõ User/Pass, ta bơm auth_token của X vào để login thẳng
    const xAuthToken = process.env.X_AUTH_TOKEN;
    if (xAuthToken) {
      console.log("🍪 Injecting X Auth Token...");
      await page.setCookie({
        name: 'auth_token',
        value: xAuthToken,
        domain: '.twitter.com',
        path: '/',
        secure: true,
        httpOnly: true
      });
    } else {
      console.log("❌ Missing X_AUTH_TOKEN in .env file. Will proceed to login page, but manual login required.");
    }

    // 2. Đi thẳng tới trang đăng Tweet
    console.log("Đang truy cập X.com...");
    await page.goto("https://twitter.com/compose/tweet", { waitUntil: "networkidle2" });
    
    console.log("Đã tới X. Chờ 5 giây để mô phỏng người dùng đọc trang...");
    await new Promise(r => setTimeout(r, 5000));
    
    // Nếu có auth_token hợp lệ, nó sẽ vào được trang viết tweet
    // Nếu không, nó sẽ bị đẩy ra trang đăng nhập
    console.log("Mô phỏng thao tác gõ (Typing)...");
    
    // Đây là đoạn mã giả định nếu đã login thành công:
    // await page.waitForSelector('div[data-testid="tweetTextarea_0"]', { timeout: 10000 });
    // await page.type('div[data-testid="tweetTextarea_0"]', 'Testing OmniPost Tà Đạo Mode 🚀 #buildinpublic', { delay: 100 }); // Gõ chậm như người thật
    // await page.click('div[data-testid="tweetButton"]');
    
    console.log("✅ Script đã chạy xong luồng test. Đóng trình duyệt sau 10s...");
    await new Promise(r => setTimeout(r, 10000));

  } catch (err) {
    console.error("❌ Lỗi trong quá trình chạy:", err);
  } finally {
    await browser.close();
    console.log("Trình duyệt đã đóng.");
  }
}

runOmniPostTadao();
