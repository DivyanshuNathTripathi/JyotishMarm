/**
 * Request logger that records only method, path, status and duration.
 * Bodies are never logged: they hold users' names, birth details and photos.
 */
function requestLogger(req, res, next) {
  const start = process.hrtime.bigint();
  res.on('finish', () => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    console.log(`${req.method} ${req.originalUrl.split('?')[0]} ${res.statusCode} ${ms.toFixed(0)}ms`);
  });
  next();
}

module.exports = { requestLogger };
