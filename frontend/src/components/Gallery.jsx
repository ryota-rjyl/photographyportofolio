import React from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const galleryItems = [
  {
    id: 1,
    title: 'Urban Portrait',
    category: 'Portrait',
    description: 'Candid urban portraiture with natural lighting',
    fullDescription: 'Shot with natural window light in the heart of the city. This portrait captures the essence of urban lifestyle.',
    details: {
      camera: 'Canon EOS R5',
      lens: '85mm f/1.4',
      settings: 'f/1.8 • 1/250s • ISO 320',
      location: 'Downtown Studio'
    }
  },
  {
    id: 2,
    title: 'Intimate Moments',
    category: 'Lifestyle',
    description: 'Capturing genuine human connections',
    fullDescription: 'A candid moment between two people sharing a genuine connection. These are the moments that make photography meaningful.',
    details: {
      camera: 'Sony A7IV',
      lens: '50mm f/1.8',
      settings: 'f/2.0 • 1/500s • ISO 100',
      location: 'Park Setting'
    }
  },
  {
    id: 3,
    title: 'Fashion Editorial',
    category: 'Commercial',
    description: 'High-end fashion and commercial work',
    fullDescription: 'Professional fashion editorial shoot with professional styling and makeup. Part of a commercial campaign for luxury brand.',
    details: {
      camera: 'Nikon Z9',
      lens: '70mm f/2.8',
      settings: 'f/2.8 • 1/1000s • ISO 200',
      location: 'Professional Studio'
    }
  },
  {
    id: 4,
    title: 'Studio Elegance',
    category: 'Portrait',
    description: 'Professional studio portrait sessions',
    fullDescription: 'A sophisticated studio portrait with controlled lighting setup. Professional headshots for corporate executives.',
    details: {
      camera: 'Canon EOS R3',
      lens: '135mm f/1.8',
      settings: 'f/2.0 • 1/160s • ISO 100',
      location: 'Professional Studio'
    }
  },
  {
    id: 5,
    title: 'Street Photography',
    category: 'Lifestyle',
    description: 'Documentary style street photography',
    fullDescription: 'Raw and authentic street photography capturing everyday life. These unposed moments tell real stories.',
    details: {
      camera: 'Fujifilm X-Pro3',
      lens: '35mm f/1.4',
      settings: 'f/2.0 • 1/250s • ISO 400',
      location: 'City Streets'
    }
  },
  {
    id: 6,
    title: 'Corporate Profiles',
    category: 'Commercial',
    description: 'Professional corporate photography',
    fullDescription: 'Corporate headshots and team photography for professional companies. Professional appearance with authentic feel.',
    details: {
      camera: 'Sony A1',
      lens: '50mm f/1.2',
      settings: 'f/1.8 • 1/200s • ISO 160',
      location: 'Corporate Office'
    }
  },
];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const [selectedPhoto, setSelectedPhoto] = React.useState(null);

  const categories = ['All', ...new Set(galleryItems.map(item => item.category))];

  const filteredItems = selectedCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">My Portfolio</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            A curated collection of my finest portrait and people photography work
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                selectedCategory === category
                  ? 'bg-primary text-secondary'
                  : 'bg-white text-primary border border-primary/20 hover:border-primary/50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {filteredItems.map((item, index) => (
            <div 
              key={item.id} 
              className="group cursor-pointer"
              onClick={() => setSelectedPhoto(item)}
            >
              <div className="relative overflow-hidden rounded-lg mb-4 h-80 bg-gradient-to-br from-accent/10 to-accent/5">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 border-2 border-accent/30 rounded-lg mx-auto mb-3"></div>
                    <p className="text-accent/50 font-serif">Image #{item.id}</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-6">
                  <div className="text-white">
                    <span className="text-accent text-sm font-semibold">{item.category}</span>
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-serif font-bold text-primary mb-2 group-hover:text-accent transition">
                {item.title}
              </h3>
              <p className="text-muted text-sm">{item.description}</p>
            </div>
          ))}
        </div>

        {/* View more button */}
        <div className="text-center">
          <button className="bg-primary text-secondary px-8 py-3 rounded font-semibold hover:bg-primary/90 transition">
            View Full Portfolio
          </button>
        </div>
      </div>

      {/* Modal Popup */}
      {selectedPhoto && (
        <div 
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div 
            className="bg-secondary rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <div className="sticky top-0 flex justify-end p-4 bg-secondary border-b border-primary/10">
              <button
                onClick={() => setSelectedPhoto(null)}
                className="text-primary hover:text-accent transition"
              >
                <X size={32} />
              </button>
            </div>

            <div className="p-8">
              {/* Image placeholder */}
              <div className="w-full h-96 bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg mb-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 border-2 border-accent/30 rounded-lg mx-auto mb-4"></div>
                  <p className="text-accent/50 font-serif text-lg">Photo Preview</p>
                </div>
              </div>

              {/* Content */}
              <div className="grid md:grid-cols-2 gap-8">
                {/* Left column - Title and description */}
                <div>
                  <span className="text-accent text-sm font-semibold uppercase tracking-wide">
                    {selectedPhoto.category}
                  </span>
                  <h2 className="text-4xl font-serif font-bold text-primary mt-2 mb-4">
                    {selectedPhoto.title}
                  </h2>
                  <p className="text-muted text-lg mb-6">
                    {selectedPhoto.description}
                  </p>
                  <p className="text-muted leading-relaxed">
                    {selectedPhoto.fullDescription}
                  </p>
                </div>

                {/* Right column - Technical details */}
                <div>
                  <h3 className="text-2xl font-serif font-bold text-primary mb-6">Technical Details</h3>
                  <div className="space-y-6">
                    <div>
                      <p className="text-accent text-sm font-semibold uppercase tracking-wide mb-2">Camera</p>
                      <p className="text-muted text-lg">{selectedPhoto.details.camera}</p>
                    </div>
                    <div>
                      <p className="text-accent text-sm font-semibold uppercase tracking-wide mb-2">Lens</p>
                      <p className="text-muted text-lg">{selectedPhoto.details.lens}</p>
                    </div>
                    <div>
                      <p className="text-accent text-sm font-semibold uppercase tracking-wide mb-2">Camera Settings</p>
                      <p className="text-muted text-lg">{selectedPhoto.details.settings}</p>
                    </div>
                    <div>
                      <p className="text-accent text-sm font-semibold uppercase tracking-wide mb-2">Location</p>
                      <p className="text-muted text-lg">{selectedPhoto.details.location}</p>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button className="w-full mt-8 bg-primary text-secondary px-6 py-3 rounded font-semibold hover:bg-primary/90 transition">
                    Book a Session
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
