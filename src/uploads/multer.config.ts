// src/profiles/configs/multer.config.ts
import { diskStorage } from 'multer';
import { extname } from 'path';
import { BadRequestException } from '@nestjs/common';

export const multerConfig = {
  storage: diskStorage({
    destination: './uploads/cv',
    filename: (req, file, cb) => {
      const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
      cb(null, uniqueName + extname(file.originalname));
    },
  }),
  fileFilter: (req, file, cb) => {
    const allowed = /pdf|doc|docx/;
    const ext = extname(file.originalname).toLowerCase();
    if (!allowed.test(ext)) return cb(new BadRequestException('Only PDF, DOC, DOCX allowed'), false);
    cb(null, true);
  },
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
};
