import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import CarList from './components/CarList.jsx';
import Help from './components/Help.jsx';
import LanguageSelector from './components/LanguageSelector.jsx';

function App() {
  const [currentPage, setCurrentPage] = useState('cars');
  const { t } = useTranslation();

  const renderBreadcrumb = () => {
    switch (currentPage) {
      case 'cars':
        return (
          <nav className="flex text-sm">
            <span className="text-gray-500">{t('breadcrumb.home')}</span>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-blue-600 font-medium">{t('breadcrumb.vehicles')}</span>
          </nav>
        );
      case 'help':
        return (
          <nav className="flex text-sm">
            <button onClick={() => setCurrentPage('cars')} className="text-gray-500 hover:text-blue-600">{t('breadcrumb.home')}</button>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-blue-600 font-medium">{t('breadcrumb.help')}</span>
          </nav>
        );
      default:
        return null;
    }
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'cars':
        return <CarList />;
      case 'help':
        return <Help />;
      default:
        return <CarList />;
    }
  };
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Navigation */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300">
                    <svg 
                      className="w-8 h-8 text-white transform hover:scale-105 transition-all duration-300" 
                      fill="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.22.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99z"/>
                      <circle cx="6.5" cy="15.5" r="1.5" fill="white" className="animate-spin" style={{animationDuration: '3s'}}/>
                      <circle cx="17.5" cy="15.5" r="1.5" fill="white" className="animate-spin" style={{animationDuration: '3s'}}/>
                      <path d="M5 11l1.5-4.5h11L19 11H5z" fill="rgba(255,255,255,0.3)"/>
                    </svg>
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                  </div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{t('appName')}</h1>
                  <p className="text-xs text-blue-600 font-semibold -mt-1 tracking-wider">{t('appSubtitle')}</p>
                </div>
              </div>
              <span className="text-sm text-gray-500 hidden sm:block">{t('tagline')}</span>
            </div>
            <nav className="flex items-center space-x-6">
              <button 
                onClick={() => setCurrentPage('cars')}
                className={`text-sm font-medium transition-colors ${
                  currentPage === 'cars' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                {t('navigation.myCars')}
              </button>
              <button 
                onClick={() => setCurrentPage('statistics')}
                className={`text-sm font-medium transition-colors ${
                  currentPage === 'statistics' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                {t('navigation.statistics')}
              </button>
              <button 
                onClick={() => setCurrentPage('help')}
                className={`text-sm font-medium transition-colors ${
                  currentPage === 'help' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                {t('navigation.help')}
              </button>
              <LanguageSelector />
            </nav>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      {currentPage !== 'help' && (
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            {renderBreadcrumb()}
          </div>
        </div>
      )}

      {/* Main Content */}
      {currentPage === 'help' ? (
        <Help />
      ) : (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {renderContent()}
        </main>
      )}

      {/* Footer */}
      {currentPage !== 'help' && (
        <footer className="bg-white border-t border-gray-200 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center text-gray-500 text-sm">
              <p>{t('footer.copyright')}</p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

export default App;
