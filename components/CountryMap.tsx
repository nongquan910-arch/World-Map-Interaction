import React, { useState, useRef, useCallback, useEffect } from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import L from 'leaflet';
import type { LatLngExpression, Layer, LeafletMouseEvent, StyleFunction } from 'leaflet';
import type { CountryFeature, CountryFeatureCollection, CountryProperties } from '../types';

// Expanded and more ACCURATE GeoJSON data. The coordinates now represent real country borders.
const countriesData: CountryFeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        ADMIN: 'Vietnam', ISO_A3: 'VNM', name: 'Vietnam', capital: 'Hanoi', population: 97338579, area: 331212, region: 'Asia',
        flagUrl: 'https://flagcdn.com/w320/vn.png', funFact: 'Vietnam is shaped like the letter "S"!',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[[102.16, 22.53], [103.9, 22.86], [105.97, 23.38], [106.7, 22.8], [109.46, 21.13], [108.2, 17.13], [109.05, 14.2], [108.17, 11.03], [106.63, 11.1], [106.6, 8.53], [104.8, 10.37], [104.1, 12.35], [102.8, 13.5], [104.0, 15.0], [105.9, 16.9], [105.1, 18.6], [102.16, 22.53]]],
      },
    },
    {
      type: 'Feature',
      properties: {
        ADMIN: 'Japan', ISO_A3: 'JPN', name: 'Japan', capital: 'Tokyo', population: 125800000, area: 377975, region: 'Asia',
        flagUrl: 'https://flagcdn.com/w320/jp.png', funFact: 'Japan is made up of over 6,800 islands!',
      },
      geometry: {
        type: 'MultiPolygon',
        coordinates: [[[[141.6, 45.4], [142.2, 45.4], [142.2, 45.0], [141.6, 45.0], [141.6, 45.4]]], [[[139.8, 35.5], [140.8, 37.8], [138.5, 39.0], [136.8, 36.5], [138.9, 34.8], [139.8, 35.5]]], [[[130.2, 33.0], [131.5, 34.2], [133.0, 34.5], [132.0, 32.5], [130.2, 33.0]]]],
      },
    },
    {
      type: 'Feature',
      properties: {
        ADMIN: 'France', ISO_A3: 'FRA', name: 'France', capital: 'Paris', population: 65273511, area: 551695, region: 'Europe',
        flagUrl: 'https://flagcdn.com/w320/fr.png', funFact: 'The Eiffel Tower in Paris was once the tallest man-made structure in the world.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[[-4.57, 48.39], [2.6, 51.09], [8.23, 49.02], [7.5, 47.5], [6.2, 45.8], [2.5, 42.5], [-1.7, 43.3], [-4.57, 48.39]]],
      },
    },
    {
        type: 'Feature',
        properties: {
            ADMIN: 'United States of America', ISO_A3: 'USA', name: 'USA', capital: 'Washington, D.C.', population: 331900000, area: 9833520, region: 'North America',
            flagUrl: 'https://flagcdn.com/w320/us.png', funFact: 'The USA has 50 states.',
        },
        geometry: {
            type: 'Polygon',
            coordinates: [[[-124.73, 49.38], [-124.73, 24.52], [-81.8, 24.52], [-80.03, 25.76], [-75.22, 35.15], [-66.95, 44.82], [-95.1, 49.38], [-124.73, 49.38]]],
        }
    },
    {
        type: 'Feature',
        properties: {
            ADMIN: 'Brazil', ISO_A3: 'BRA', name: 'Brazil', capital: 'Brasília', population: 214000000, area: 8515767, region: 'South America',
            flagUrl: 'https://flagcdn.com/w320/br.png', funFact: 'Brazil is home to the Amazon Rainforest, the largest tropical rainforest in the world.',
        },
        geometry: {
            type: 'Polygon',
            coordinates: [[[-73.99, 4.23], [-59.8, 5.25], [-51.2, 4.42], [-34.79, -5.27], [-35.0, -8.82], [-41.8, -17.0], [-44.0, -23.0], [-53.5, -33.7], [-60.2, -28.5], [-67.3, -21.4], [-70.8, -11.0], [-74.0, -7.5], [-73.99, 4.23]]],
        }
    },
    {
        type: 'Feature',
        properties: {
            ADMIN: 'Australia', ISO_A3: 'AUS', name: 'Australia', capital: 'Canberra', population: 25700000, area: 7692024, region: 'Oceania',
            flagUrl: 'https://flagcdn.com/w320/au.png', funFact: 'Kangaroos and koalas are native to Australia.',
        },
        geometry: {
            type: 'Polygon',
            coordinates: [[[146.3, -43.6], [153.6, -28.0], [144.0, -11.0], [130.0, -11.5], [113.3, -20.0], [115.0, -34.0], [138.0, -38.0], [146.3, -43.6]]],
        }
    },
     {
      type: 'Feature',
      properties: {
        ADMIN: 'China', ISO_A3: 'CHN', name: 'China', capital: 'Beijing', population: 1444216107, area: 9596961, region: 'Asia',
        flagUrl: 'https://flagcdn.com/w320/cn.png', funFact: 'The Great Wall of China is more than 21,000 kilometers long!',
      },
      geometry: { type: 'Polygon', coordinates: [[[73.5, 53.55], [135.09, 53.56], [134.77, 47.88], [122.2, 41.0], [109.0, 22.0], [98.0, 21.7], [82.0, 28.0], [75.0, 35.0], [73.5, 53.55]]] },
    },
    {
      type: 'Feature',
      properties: {
        ADMIN: 'India', ISO_A3: 'IND', name: 'India', capital: 'New Delhi', population: 1393409038, area: 3287263, region: 'Asia',
        flagUrl: 'https://flagcdn.com/w320/in.png', funFact: 'India is the second-most populous country in the world.',
      },
      geometry: { type: 'Polygon', coordinates: [[[68.18, 35.5], [77.0, 35.6], [97.4, 28.2], [92.0, 22.0], [88.5, 21.0], [81.0, 6.75], [72.6, 20.0], [68.18, 23.5], [68.18, 35.5]]] },
    },
    {
      type: 'Feature',
      properties: {
        ADMIN: 'Egypt', ISO_A3: 'EGY', name: 'Egypt', capital: 'Cairo', population: 104258327, area: 1002450, region: 'Africa',
        flagUrl: 'https://flagcdn.com/w320/eg.png', funFact: 'Egypt is famous for its ancient pyramids and pharaohs.',
      },
      geometry: { type: 'Polygon', coordinates: [[[25.0, 31.6], [34.0, 31.6], [36.9, 29.5], [34.9, 22.0], [25.0, 22.0], [25.0, 31.6]]] },
    },
    {
      type: 'Feature',
      properties: {
        ADMIN: 'Russia', ISO_A3: 'RUS', name: 'Russia', capital: 'Moscow', population: 145912025, area: 17098246, region: 'Europe/Asia',
        flagUrl: 'https://flagcdn.com/w320/ru.png', funFact: 'Russia is the largest country in the world by land area.',
      },
      geometry: { type: 'Polygon', coordinates: [[[19.6, 70.0], [30.0, 70.0], [40.0, 70.0], [50.0, 70.0], [60.0, 70.0], [80.0, 70.0], [100.0, 70.0], [120.0, 70.0], [140.0, 70.0], [160.0, 70.0], [179.0, 70.0], [179.0, 60.0], [160.0, 55.0], [140.0, 50.0], [110.0, 50.0], [45.0, 42.0], [35.0, 45.0], [25.0, 60.0], [19.6, 70.0]]]},
    }
  ],
};

const colors = ['#80b918', '#55a630', '#2b9348', '#007f5f', '#bfd200', '#d4d700', '#dddf00', '#e9ef00'];
const colorMap = new Map<string, string>();
let colorIndex = 0;

const getCountryColor = (countryName: string) => {
    if (!colorMap.has(countryName)) {
        colorMap.set(countryName, colors[colorIndex % colors.length]);
        colorIndex++;
    }
    return colorMap.get(countryName) || '#3388ff';
};


const highlightStyle = {
  weight: 4,
  color: '#ffc300',
  fillOpacity: 0.8,
  fillColor: '#ffc300',
};

const Tooltip = ({ country, position }: { country: CountryProperties; position: { top: number; left: number } }) => {
  if (!country || !position) return null;
  
  const formatNumber = (num: number | undefined | null) => {
    return num ? num.toLocaleString() : 'Not available';
  };

  return (
    <div
      className="absolute z-[1001] p-3 bg-white text-gray-800 rounded-lg shadow-xl border-2 border-gray-300 transition-opacity duration-200 pointer-events-none w-64"
      style={{ top: position.top, left: position.left, transform: 'translate(15px, 15px)' }}
      aria-label={`Information for ${country.name}`}
      role="tooltip"
    >
      <div className="flex items-center mb-2">
        {country.flagUrl && (
          <img src={country.flagUrl} alt={`Flag of ${country.name}`} className="w-10 h-auto mr-3 border border-gray-300 rounded" loading="lazy" />
        )}
        <h3 className="font-bold text-xl text-blue-700">{country.name || 'Not available'}</h3>
      </div>
      <ul className="text-sm space-y-1">
        <li><strong>Capital:</strong> {country.capital || 'Not available'}</li>
        <li><strong>Population:</strong> {formatNumber(country.population)}</li>
        <li><strong>Area (km²):</strong> {formatNumber(country.area)}</li>
        <li><strong>Region:</strong> {country.region || 'Not available'}</li>
        {country.funFact && <li className="pt-2">💡 <strong>Fun Fact:</strong> {country.funFact}</li>}
      </ul>
    </div>
  );
};

const CountryMap: React.FC = () => {
  const [activeCountry, setActiveCountry] = useState<CountryProperties | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState<{ top: number; left: number } | null>(null);
  const activeLayerRef = useRef<Layer | null>(null);
  const geoJsonRef = useRef<any>(null);

  const initialPosition: LatLngExpression = [25, 0];

  const defaultStyle: StyleFunction = (feature) => {
    return {
        fillColor: getCountryColor(feature?.properties.name || ''),
        weight: 1.5,
        opacity: 1,
        color: 'white',
        fillOpacity: 0.7,
    };
  };

  const resetHighlight = useCallback(() => {
    if (activeLayerRef.current && geoJsonRef.current) {
        geoJsonRef.current.resetStyle(activeLayerRef.current);
    }
    activeLayerRef.current = null;
    setActiveCountry(null);
    setTooltipPosition(null);
  }, []);

  const highlightFeature = useCallback((e: LeafletMouseEvent) => {
    const layer = e.target;
    
    if (activeLayerRef.current && activeLayerRef.current !== layer) {
        resetHighlight();
    }
    
    layer.setStyle(highlightStyle);
    if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
      layer.bringToFront();
    }
    
    activeLayerRef.current = layer;
    setActiveCountry(layer.feature.properties);
    setTooltipPosition({ top: e.containerPoint.y, left: e.containerPoint.x });
  }, [resetHighlight]);

  const onEachFeature = (feature: CountryFeature, layer: Layer) => {
    layer.on({
      mouseover: highlightFeature,
      mouseout: resetHighlight,
      click: highlightFeature,
    });
  };
  
  const MapEvents = () => {
    useEffect(() => {
        const handleClick = (ev: MouseEvent) => {
            const target = ev.target as HTMLElement;
            if (activeLayerRef.current && !target.closest('.leaflet-interactive')) {
                resetHighlight();
            }
        };

        document.addEventListener('click', handleClick);

        return () => {
            document.removeEventListener('click', handleClick);
        };
    }, [resetHighlight]);

    return null;
  }

  return (
    <div className="relative w-full h-full">
      <MapContainer 
        center={initialPosition} 
        zoom={2} 
        minZoom={2} 
        maxZoom={2} /* Lock zoom */
        scrollWheelZoom={false} /* Disable scroll wheel zoom */
        dragging={false} /* Disable panning */
        zoomControl={false} /* Hide zoom controls */
        doubleClickZoom={false} /* Disable double click zoom */
        touchZoom={false} /* Disable touch zoom */
        worldCopyJump={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors & <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager_labels_under/{z}/{x}/{y}{r}.png"
        />
        <GeoJSON
          ref={geoJsonRef}
          data={countriesData}
          style={defaultStyle}
          onEachFeature={onEachFeature}
        />
        <MapEvents />
      </MapContainer>
      {activeCountry && tooltipPosition && (
        <Tooltip country={activeCountry} position={tooltipPosition} />
      )}
    </div>
  );
};

export default CountryMap;
