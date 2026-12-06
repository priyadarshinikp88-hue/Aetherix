module.exports = (req, res) => {
  res.setHeader("X-Robots-Tag", "noindex");
  res.status(410).send("410 - This page is no longer available.");
};