// TEST COPY ONLY — upload to the dashboard_obgyn_test repo, never to dashboard_obgyn.
// The test Apps Script web app address (test project: Deploy → Manage deployments → Web app URL, ends in /exec).
const API_URL = "https://script.google.com/macros/s/AKfycbywpSnl3l2Nm5oyUfoJACS8LBuyGvNWSpWm1tCZeCbKP_IOLgEjSpUy8RssK0jhOQYPpw/exec";
// Logins for the test page are kept apart from the live page on the same phone.
const STORE_PREFIX = "obgyntest.";
// Make the test page impossible to mistake for the real one.
document.title = "ทดสอบ · ตารางกิจกรรมภาค";
document.querySelector('meta[name="apple-mobile-web-app-title"]')?.setAttribute("content", "ทดสอบ ตาราง");
document.addEventListener("DOMContentLoaded", () => {
  const b = document.createElement("div");
  b.textContent = "ชุดทดสอบ – ไม่ใช่ข้อมูลจริง";
  b.style.cssText = "position:fixed;left:0;right:0;top:env(safe-area-inset-top);z-index:9999;background:#FFD54F;" +
    "color:#000;font:600 12px sans-serif;text-align:center;padding:2px;pointer-events:none";
  document.body.appendChild(b);
});
