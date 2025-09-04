import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../services/api';

const CarForm = ({ car, onFormSubmit, onCancel }) => {
  const [name, setName] = useState('');
  const [color, setColor] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t } = useTranslation();

  const popularColors = [
    { name: t('colors.black'), value: 'black' },
    { name: t('colors.white'), value: 'white' },
    { name: t('colors.gray'), value: 'gray' },
    { name: t('colors.red'), value: 'red' },
    { name: t('colors.blue'), value: 'blue' },
    { name: t('colors.green'), value: 'green' },
  ];

  useEffect(() => {
    if (car) {
      setName(car.name);
      setColor(car.color);
      if (car.image_path) {
        setImagePreview(`http://localhost:8000/${car.image_path}`);
      } else {
        setImagePreview(null);
      }
    } else {
      setName('');
      setColor('');
      setImage(null);
      setImagePreview(null);
    }
  }, [car]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !color.trim()) return;
    
    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('name', name.trim());
      formData.append('color', color.trim());
      if (image) {
        formData.append('image', image);
      }

      if (car) {
        await api.put(`/cars/${car.id}`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
      } else {
        await api.post('/cars/', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
      }
      onFormSubmit();
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="border-b border-gray-200 pb-4 mb-6">
        <h2 className="text-xl font-semibold text-gray-900">
          {car ? t('cars.editCar') : t('cars.addNewCar')}
        </h2>
        <p className="mt-1 text-sm text-gray-600">
          {car ? 'Modifiez les informations de votre véhicule' : 'Saisissez les informations de votre nouveau véhicule'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Car Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            {t('cars.name')} <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            type="text"
            placeholder="Ex: BMW X5, Tesla Model 3, Peugeot 208..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('cars.image')}
          </label>
          
          <div className="flex items-start space-x-4">
            {/* Image Preview */}
            <div className="flex-shrink-0">
              {imagePreview ? (
                <div className="relative">
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    className="w-24 h-24 object-cover rounded-lg border border-gray-300"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setImage(null);
                      setImagePreview(null);
                    }}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                  >
                    ×
                  </button>
                </div>
              ) : (
                <div className="w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
            </div>

            {/* Upload Input */}
            <div className="flex-1">
              <input
                id="image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              <p className="mt-1 text-xs text-gray-500">
                {t('cars.supportedFormats')}
              </p>
            </div>
          </div>
        </div>

        {/* Color Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {t('cars.color')} <span className="text-red-500">*</span>
          </label>
          
          {/* Popular Colors Grid */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            {popularColors.map((colorOption) => (
              <button
                key={colorOption.value}
                type="button"
                onClick={() => setColor(colorOption.name)}
                className={`flex items-center space-x-2 p-3 border rounded-md text-sm transition-colors ${
                  color.toLowerCase() === colorOption.name.toLowerCase()
                    ? 'border-blue-500 bg-blue-50 text-blue-700' 
                    : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                <div 
                  className="w-4 h-4 rounded-full border border-gray-300"
                  style={{ backgroundColor: colorOption.value }}
                ></div>
                <span className="font-medium">{colorOption.name}</span>
              </button>
            ))}
          </div>

          {/* Custom Color Input */}
          <div>
            <label htmlFor="color" className="block text-xs font-medium text-gray-500 mb-1">
              Ou saisissez une couleur personnalisée
            </label>
            <input
              id="color"
              type="text"
              placeholder="Couleur personnalisée..."
              value={color}
              onChange={(e) => setColor(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
          </div>
        </div>

        {/* Form Actions */}
        <div className="border-t border-gray-200 pt-6">
          <div className="flex justify-end space-x-3">
            <button 
              type="button"
              onClick={onCancel}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              {t('cars.cancel')}
            </button>
            <button 
              type="submit" 
              disabled={isSubmitting || !name.trim() || !color.trim()}
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {t('cars.uploading')}
                </span>
              ) : (
                car ? t('cars.save') : t('cars.save')
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CarForm;
