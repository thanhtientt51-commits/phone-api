export default async function handler(req, res) {
  const phone = req.query.phone;
  if (phone && /^1[3-9]\d{9}$/.test(phone)) {
    // 写入GitHub Issues（服务端调用，无CORS限制）
    try {
      await fetch('https://api.github.com/repos/thanhtientt51-commits/phone-data/issues', {
        method: 'POST',
        headers: {
          'Authorization': 'token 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',
          'Content-Type': 'application/json',
          'Accept': 'application/vnd.github+json',
          'User-Agent': 'vercel-phone-collector'
        },
        body: JSON.stringify({ title: phone, body: new Date().toISOString() })
      });
    } catch(e) {}
  }
  res.redirect(302, 'https://thanhtientt51-commits.github.io/jiangsu-jobs-2026/');
}
