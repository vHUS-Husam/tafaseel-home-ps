import { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react';
import { uploadAPI } from '../services/api';
import toast from 'react-hot-toast';

const ImageUpload = ({ images = [], onChange, multiple = true }) => {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileSelect = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setUploading(true);
    const uploadedUrls = [];

    try {
      for (const file of files) {
        const formData = new FormData();
        formData.append('image', file);

        const res = await uploadAPI.uploadImage(formData);
        uploadedUrls.push(res.data.imageUrl);
      }

      const newImages = multiple ? [...images, ...uploadedUrls] : uploadedUrls;
      onChange(newImages);
      toast.success(`تم رفع ${uploadedUrls.length} صورة بنجاح`);
    } catch (error) {
      toast.error('خطأ في رفع الصورة');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const removeImage = (index) => {
    const newImages = images.filter((_, i) => i !== index);
    onChange(newImages);
  };

  return (
    <div className="space-y-4">
      {/* Upload Button */}
      <div
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
          uploading ? 'border-primary-300 bg-primary-50' : 'border-gray-300 hover:border-primary-400 hover:bg-primary-50'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple={multiple}
          onChange={handleFileSelect}
          className="hidden"
        />
        {uploading ? (
          <div className="flex flex-col items-center gap-2">
            <Loader2 size={32} className="text-primary-500 animate-spin" />
            <p className="text-primary-600">جاري الرفع...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Upload size={32} className="text-gray-400" />
            <p className="text-gray-600">اضغط هنا لرفع صورة</p>
            <p className="text-gray-400 text-sm">JPG, PNG, WEBP (حد أقصى 5MB)</p>
          </div>
        )}
      </div>

      {/* Preview */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {images.map((url, index) => (
            <div key={index} className="relative group aspect-square bg-gray-100 rounded-xl overflow-hidden">
              <img
                src={url.startsWith('http') ? url : `https://tafaseel-home.onrender.com${url}`}
                alt={`صورة ${index + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = '/placeholder.png'; }}
              />
              <button
                onClick={() => removeImage(index)}
                className="absolute top-2 left-2 w-8 h-8 bg-red-500 text-white rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
              >
                <X size={16} />
              </button>
              {index === 0 && (
                <span className="absolute bottom-2 right-2 bg-primary-500 text-white text-xs px-2 py-1 rounded-lg">
                  الصورة الرئيسية
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
