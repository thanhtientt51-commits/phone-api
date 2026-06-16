export default function handler(req, res) {
  const phone = req.query.phone;
  if (phone && /^1[3-9]\d{9}$/.test(phone)) {
    console.log(phone + ' | ' + new Date().toISOString());
  }
  res.redirect(302, 'https://thanhtientt51-commits.github.io/jiangsu-jobs-2026/');
}
