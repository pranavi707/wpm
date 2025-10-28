 /* GET homepage */
 const index = (req, res) => {
  res.render('index', { title: 'smart convenience store' });
 };
 module.exports = {
  index
 };