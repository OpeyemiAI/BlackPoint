import { v2 as cloudinary } from 'cloudinary'
import config from '../config'


const { cloudinaryApiKey, cloudinaryApiSecret, cloudinaryCloudName } = config

class CloudinaryService {
    constructor() {
        cloudinary.config({
            cloud_name: cloudinaryCloudName,
            api_key: cloudinaryApiKey,
            api_secret: cloudinaryApiSecret,
        })

    }

    async uploadImage(imageFilePath: string, userId: string) {
        const result = await cloudinary.uploader.upload(imageFilePath, {
            public_id: userId,
            folder: 'bpace',
            resource_type: 'image',
            use_filename: true,
            unique_filename: false,
            overwrite: true
        })
        // this.cleanupImage(imageFilePath)
        return result.secure_url
    }

    // async cleanupImage(imageFilePath: string) {
    //     try {
    //         await fs.unlink(imageFilePath);
    //     } catch (error) {
    //         console.error(`Error deleting file: ${imageFilePath}`, error);
    //     }
    // }
}

const storageService = new CloudinaryService()
export default storageService;