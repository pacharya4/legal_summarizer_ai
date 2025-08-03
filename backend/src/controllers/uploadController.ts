import { Request, Response } from 'express';
import fs from 'fs';
import pdfParse from 'pdf-parse';
import { summarizeText } from '../services/openaiService';

export const handleUploadAndSummarize = async (req: Request, res: Response): Promise<void> => {
  try {
    console.log('📩 Request received at /api/upload');
    const file = req.file;

    if (!file) {
      console.log('⚠️ No file found in request.');
      res.status(400).json({ error: 'No file uploaded.' });
      return;
    }

    console.log(`📄 File received: ${file.originalname}`);
    console.log(`🧾 MIME type: ${file.mimetype}`);

    const buffer = fs.readFileSync(file.path);
    let rawText = '';

    if (file.mimetype === 'application/pdf') {
      const data = await pdfParse(buffer);
      rawText = data.text;
    } else if (
      file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ) {
      const mammoth = await import('mammoth');
      const result = await mammoth.extractRawText({ buffer });
      rawText = result.value;
    } else {
      console.log('❌ Unsupported file type:', file.mimetype);
      res.status(400).json({ error: 'Unsupported file type. Please upload a PDF or DOCX.' });
      return;
    }

    console.log('🧠 Extracted raw text. Sending to OpenAI...');
    const summary = await summarizeText(rawText);

    console.log('✅ Summary received. Returning to client...');
    res.json({ summary });
  } catch (error) {
    console.error('❌ Error summarizing contract:', error);
    res.status(500).json({ error: 'Something went wrong while processing the contract.' });
  }
};
