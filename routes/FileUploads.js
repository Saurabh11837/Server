import express from 'express';
const router = express.Router();

import {imageUpload, localFileUpload, videoUpload,imageSizeReducer} from '../controllers/fileUpload.js';

//api routes
router.post('/localFileUpload', localFileUpload);
router.post('/imageUpload', imageUpload);
router.post('/videoUpload', videoUpload)
router.post('/imageSizeReducer', imageSizeReducer);



// router.exports = router;
export default router;


