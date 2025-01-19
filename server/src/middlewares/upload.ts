import { Request } from 'express';
import multer from 'multer';

const storage = multer.memoryStorage();

interface MulterFile {
  mimetype: string;
}

const fileFilter = (req: Request, file: MulterFile, cb: any) => {
  const allowedMimeTypes = ['image/jpeg', 'image/png'];

  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPG, PNG, and PDF are allowed.'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
});

export default upload;
