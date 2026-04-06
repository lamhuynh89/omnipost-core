const axios = require('axios');

async function runTest() {
  console.log("Testing OmniPost API...");
  try {
    const response = await axios.post("http://localhost:3000/api/v1/post", {
      apiKey: "test_api_key_123",
      platforms: ["twitter", "linkedin"],
      post: "Hello World! This is an automated cross-platform post via OmniPost Core 🚀"
    });
    console.log("Response from server:");
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error("Test failed:", error.response ? error.response.data : error.message);
  }
}
runTest();
