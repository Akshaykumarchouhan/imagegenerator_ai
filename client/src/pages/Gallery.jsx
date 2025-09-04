import React, { useContext, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Gallery = () => {
  const { user, token, backendUrl } = useContext(AppContext);
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserImages = async () => {
      if (!token) {
        setError('Authentication required. Please login to view your gallery.');
        setIsLoading(false);
        return;
      }

      try {
        console.log('Fetching gallery with token:', token);
        const response = await axios.get(`${backendUrl}/api/image/user-generations`, {
          headers: { 
            token,
            'Content-Type': 'application/json'
          }
        });

        console.log('Gallery API response:', response.data);

        if (response.data.success) {
          // Use recentGenerations array from the response
          const imagesData = response.data.recentGenerations || response.data.images || response.data.data || [];
          setImages(imagesData);
          setError(null);
        } else {
          const errorMessage = response.data.message || 'Failed to fetch your images';
          setError(errorMessage);
          toast.error(errorMessage);
        }
      } catch (error) {
        console.error('Gallery data fetch error:', error);
        const errorMessage = error.response?.data?.message || 
                            error.response?.data?.error || 
                            'Failed to load gallery. Please try again.';
        setError(errorMessage);
        
        if (error.response?.status === 401) {
          toast.error('Session expired. Please login again.');
        } else {
          toast.error(errorMessage);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserImages();
  }, [token, backendUrl]);

  const handleDownload = (imageData, prompt) => {
    try {
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = imageData;
      
      // Create a filename from the prompt or use a timestamp
      const fileName = prompt 
        ? `ai-art-${prompt.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 20)}.png`
        : `ai-image-${Date.now()}.png`;
      
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      toast.success('Image downloaded successfully!');
    } catch (error) {
      console.error('Download error:', error);
      toast.error('Failed to download image');
    }
  };

  // Format date to be more readable
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <motion.div 
        initial={{ opacity: 0.2, y: 100 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} 
        className="min-h-[80vh] flex items-center justify-center"
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your creations...</p>
        </div>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div 
        initial={{ opacity: 0.2, y: 100 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} 
        className="min-h-[80vh] flex items-center justify-center"
      >
        <div className="text-center">
          <h1 className="text-3xl font-medium mb-4">We're Crafting Magic..Stay Tuned</h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} 
      className="min-h-[80vh] py-8 px-4"
    >
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-2">Your AI Art Gallery</h1>
        <p className="text-gray-600 text-center mb-8">
          {images.length > 0 
            ? `You've created ${images.length} amazing images!`
            : "Your creative journey starts here..."}
        </p>
        
        {images.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎨</div>
            <h1 className="text-3xl font-medium mb-4">We're Crafting Magic..Stay Tuned</h1>
            <p className="text-xl text-gray-600 mb-6">No images found in your gallery yet</p>
            <p className="text-gray-500">Start creating to see your masterpieces here!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {images.map((image, index) => (
              <motion.div 
                key={image._id || index}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow border border-gray-100"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="aspect-square overflow-hidden relative">
                  <img 
                    src={image.imageUrl} 
                    alt={image.prompt || 'AI generated image'} 
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => handleDownload(image.imageUrl, image.prompt)}
                    className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors"
                    title="Download image"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </button>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-600 mb-1">
                    {image.createdAt ? formatDate(image.createdAt) : 'Recent creation'}
                  </p>
                  <p className="text-gray-800 font-medium line-clamp-2 mb-2" title={image.prompt}>
                    {image.prompt || 'No description available'}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Add CSS for line-clamp utility */}
      <style>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </motion.div>
  );
};

export default Gallery;