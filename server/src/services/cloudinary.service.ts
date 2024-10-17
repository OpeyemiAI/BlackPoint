import { v2 as cloudinary } from 'cloudinary'

class CloudinaryService {
    constructor() {
        cloudinary.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET,
        })

    }

    async uploadImage(imageFile: any, userId: string) {
        const result = await cloudinary.uploader.upload(imageFile, {
            public_id: userId,
            folder: 'bpace',
            resource_type: 'image',
            use_filename: true,
            unique_filename: false,
            overwrite: true
        })
        return result.secure_url
    }
}

const storageService = new CloudinaryService()
export default storageService;