import express from 'express';
import multer from 'multer';
import { handleUploadAndSummarize } from '../controllers/uploadController';


const router = express.Router();
const upload = multer({ dest: 'uploads/' }); // Save files to 'uploads/' directory

// Route: POST /api/upload
router.post('/', upload.single('file'), handleUploadAndSummarize);

export default router;
