const homelist = (req, res) => {
 res.render('index', { title: 'RAMESH REDDY 23EG107E12 MY PROJECT IS E-COMMERCES ' });
};
const locationInfo = (req, res) => {
 res.render('index', { title: 'AIML-E' });
};
const addReview = (req, res) => {
 res.render('index', { title: 'Add review' });
};
module.exports = {
 homelist,
 locationInfo,
 addReview
};