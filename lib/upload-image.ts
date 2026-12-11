import type { PayloadRequest } from 'payload';
import sharp from 'sharp';

const HEIC_TYPES = ['image/heic', 'image/heif', 'image/heic-sequence'];
const MAX_SIDE = 3000; // enough for a 4K screen, keeps the stored original light

type UploadFile = NonNullable<PayloadRequest['file']>;

const isHeic = (file: UploadFile) =>
  HEIC_TYPES.includes(file.mimetype) || /\.hei[cf]$/i.test(file.name);

/**
 * iPhone photos are HEIC, which browsers can't display and our image library
 * can't read: convert them to JPEG. Very large photos are also scaled down.
 */
export async function prepareUpload(file: UploadFile): Promise<UploadFile> {
  let data = file.data;
  let { name, mimetype } = file;

  if (isHeic(file)) {
    const { default: convert } = await import('heic-convert');
    data = Buffer.from(
      await convert({ buffer: data, format: 'JPEG', quality: 0.92 })
    );
    name = name.replace(/\.[^.]+$/, '') + '.jpg';
    mimetype = 'image/jpeg';
  }

  if (mimetype === 'image/jpeg' || mimetype === 'image/png') {
    const image = sharp(data, { failOn: 'none' }).rotate();
    const { width = 0, height = 0 } = await image.metadata();
    if (Math.max(width, height) > MAX_SIDE) {
      data = await image
        .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: 'inside' })
        .jpeg({ quality: 90, mozjpeg: true })
        .toBuffer();
      name = name.replace(/\.[^.]+$/, '') + '.jpg';
      mimetype = 'image/jpeg';
    }
  }

  if (data === file.data) return file;
  return { ...file, data, name, mimetype, size: data.length };
}
