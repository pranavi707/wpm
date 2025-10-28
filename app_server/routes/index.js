const express = require('express');
 const router = express.Router();
 const ctrlLocations = 
require('../controlers/locations');
 const ctrlOthers = require('../controlers/others');
 /* Locations pages */
 router.get('/', ctrlLocations.homelist);
 router.get('/locations', ctrlLocations.locationInfo);
 router.get('/locations/review/new', ctrlLocations.addReview);
 /* Other pages */
 router.get('/about', ctrlOthers.about);
 module.exports = router;
 