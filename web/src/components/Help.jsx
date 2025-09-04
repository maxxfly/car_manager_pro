import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const Help = () => {
  const [activeSection, setActiveSection] = useState('getting-started');
  const { t } = useTranslation();

  const sections = [
    {
      id: 'getting-started',
      title: t('help.sections.gettingStarted'),
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      id: 'add-car',
      title: t('help.sections.addCar'),
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      )
    },
    {
      id: 'manage-cars',
      title: t('help.sections.manageCars'),
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      )
    },
    {
      id: 'upload-images',
      title: t('help.sections.uploadImages'),
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      id: 'search-filter',
      title: t('help.sections.searchFilter'),
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      )
    },
    {
      id: 'troubleshooting',
      title: t('help.sections.troubleshooting'),
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'getting-started':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('help.gettingStarted.title')}</h2>
              <p className="text-gray-600 mb-6">{t('help.gettingStarted.description')}</p>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{t('help.gettingStarted.step1.title')}</h3>
                    <p className="text-gray-600 text-sm mt-1">{t('help.gettingStarted.step1.description')}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 p-4 bg-green-50 rounded-lg">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{t('help.gettingStarted.step2.title')}</h3>
                    <p className="text-gray-600 text-sm mt-1">{t('help.gettingStarted.step2.description')}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 p-4 bg-purple-50 rounded-lg">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{t('help.gettingStarted.step3.title')}</h3>
                    <p className="text-gray-600 text-sm mt-1">{t('help.gettingStarted.step3.description')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'add-car':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('help.addCar.title')}</h2>
              <div className="bg-gray-50 rounded-lg p-6">
                <ol className="space-y-3">
                  {t('help.addCar.instructions', { returnObjects: true }).map((instruction, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </span>
                      <span className="text-gray-700">{instruction}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        );

      case 'manage-cars':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('help.manageCars.title')}</h2>
              
              <div className="grid gap-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('help.manageCars.view.title')}</h3>
                  <p className="text-gray-600">{t('help.manageCars.view.description')}</p>
                </div>
                
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('help.manageCars.edit.title')}</h3>
                  <p className="text-gray-600">{t('help.manageCars.edit.description')}</p>
                </div>
                
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('help.manageCars.delete.title')}</h3>
                  <p className="text-gray-600">{t('help.manageCars.delete.description')}</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'upload-images':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('help.uploadImages.title')}</h2>
              
              <div className="grid gap-6">
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-green-900 mb-3">{t('help.uploadImages.formats.title')}</h3>
                  <p className="text-green-700">{t('help.uploadImages.formats.description')}</p>
                </div>
                
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('help.uploadImages.methods.title')}</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start space-x-2">
                      <span className="font-medium">•</span>
                      <span>{t('help.uploadImages.methods.dragDrop')}</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="font-medium">•</span>
                      <span>{t('help.uploadImages.methods.click')}</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-blue-900 mb-3">{t('help.uploadImages.tips.title')}</h3>
                  <p className="text-blue-700">{t('help.uploadImages.tips.description')}</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'search-filter':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('help.searchFilter.title')}</h2>
              
              <div className="grid gap-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('help.searchFilter.search.title')}</h3>
                  <p className="text-gray-600">{t('help.searchFilter.search.description')}</p>
                </div>
                
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('help.searchFilter.filter.title')}</h3>
                  <p className="text-gray-600">{t('help.searchFilter.filter.description')}</p>
                </div>
                
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-yellow-900 mb-3">{t('help.searchFilter.combine.title')}</h3>
                  <p className="text-yellow-700">{t('help.searchFilter.combine.description')}</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'troubleshooting':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('help.troubleshooting.title')}</h2>
              
              <div className="grid gap-6">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-red-900 mb-3">{t('help.troubleshooting.imageUpload.title')}</h3>
                  <ul className="space-y-2 text-red-700">
                    {t('help.troubleshooting.imageUpload.solutions', { returnObjects: true }).map((solution, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <span className="font-medium">•</span>
                        <span>{solution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-orange-900 mb-3">{t('help.troubleshooting.loading.title')}</h3>
                  <ul className="space-y-2 text-orange-700">
                    {t('help.troubleshooting.loading.solutions', { returnObjects: true }).map((solution, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <span className="font-medium">•</span>
                        <span>{solution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('help.troubleshooting.general.title')}</h3>
                  <p className="text-gray-600">{t('help.troubleshooting.general.description')}</p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return <div>Section non trouvée</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">{t('help.title')}</h1>
            <p className="text-xl text-blue-100">{t('help.subtitle')}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Sections</h3>
              <nav className="space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeSection === section.id
                        ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-600'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    {section.icon}
                    <span>{section.title}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Help;
