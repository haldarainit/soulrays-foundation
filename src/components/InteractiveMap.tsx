import { useEffect, useRef, useState } from 'react';
import { serviceAreas } from '../data';
import { MapPin, Info, Navigation } from 'lucide-react';

export default function InteractiveMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapRef = useRef<any>(null);
  const [selectedArea, setSelectedArea] = useState<typeof serviceAreas[0] | null>(null);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [mapLoadError, setMapLoadError] = useState(false);

  // SVG schematic coordinate mapping for the villages geolocated relative to each other
  const getSvgCoords = (lat: number, lng: number) => {
    // Nagaon district bounds approx
    const minLat = 26.12;
    const maxLat = 26.42;
    const minLng = 92.55;
    const maxLng = 92.95;
    
    const x = ((lng - minLng) / (maxLng - minLng)) * 100;
    const y = 100 - ((lat - minLat) / (maxLat - minLat)) * 100;
    
    // Clamp to safe margins (15% to 85%) for beautiful spacing inside SVG box
    return {
      x: Math.max(15, Math.min(85, x)),
      y: Math.max(15, Math.min(85, y))
    };
  };

  useEffect(() => {
    // Detect Leaflet block/load failure and activate beautiful SVG fallback map
    const timeout = setTimeout(() => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const L = (window as any).L;
      if (!L || !mapRef.current) {
        console.warn("Leaflet Map failed to load or is blocked. Activating beautiful interactive fallback map!");
        setMapLoadError(true);
      }
    }, 3200);

    // Check if Leaflet L is loaded from the window
    const checkLeaflet = setInterval(() => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const L = (window as any).L;
      if (L && containerRef.current && !mapRef.current) {
        clearInterval(checkLeaflet);
        clearTimeout(timeout);
        
        try {
          // Centered on Nagaon coordinates from the real DARPAN documents: 26.350258, 92.703002
          mapRef.current = L.map(containerRef.current, {
            center: [26.33, 92.75], // Slightly offset to fit Nagaon & Hojai regions beautifully
            zoom: 10,
            scrollWheelZoom: false,
          });

          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19
          }).addTo(mapRef.current);

          // Custom beautiful pulsing green and saffron divIcon
          const markerIcon = L.divIcon({
            className: 'custom-leaflet-marker',
            html: `
              <div class="relative flex items-center justify-center w-8 h-8">
                <span class="absolute inline-flex w-6 h-6 rounded-full bg-emerald-500 opacity-45 animate-ping"></span>
                <span class="relative inline-flex rounded-full h-4.5 w-4.5 bg-emerald-700 border-2 border-white shadow-md flex items-center justify-center">
                  <span class="h-1.5 w-1.5 rounded-full bg-amber-500"></span>
                </span>
              </div>
            `,
            iconSize: [32, 32],
            iconAnchor: [16, 16]
          });

          // Plot all service areas
          serviceAreas.forEach((area) => {
            const marker = L.marker([area.lat, area.lng], { icon: markerIcon })
              .addTo(mapRef.current);

            // Bind popup with custom style
            marker.bindPopup(`
              <div style="font-family: 'Inter', sans-serif; min-width: 160px;" class="p-1">
                <h4 style="font-weight: 700; color: #047857; margin: 0 0 2px 0; font-size: 14px;">${area.name}</h4>
                <p style="color: #b45309; font-weight: 600; font-size: 11px; margin: 0 0 6px 0;">${area.district} Region</p>
                <p style="color: #4b5563; font-size: 12px; line-height: 1.4; margin: 0;">${area.description}</p>
              </div>
            `);

            // Attach click handler to select in the side panel
            marker.on('click', () => {
              setSelectedArea(area);
            });
          });

          setIsMapLoaded(true);
        } catch (e) {
          console.error("Failed to initialize Leaflet Map", e);
          setMapLoadError(true);
        }
      }
    }, 150);

    return () => {
      clearInterval(checkLeaflet);
      clearTimeout(timeout);
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Set up ResizeObserver to invalidate Leaflet container sizes and render correctly
  useEffect(() => {
    if (!mapRef.current || !containerRef.current) return;

    const observer = new ResizeObserver(() => {
      if (mapRef.current) {
        mapRef.current.invalidateSize();
      }
    });

    observer.observe(containerRef.current);
    return () => {
      observer.disconnect();
    };
  }, [isMapLoaded]);

  const handleFocusLocation = (area: typeof serviceAreas[0]) => {
    setSelectedArea(area);
    if (mapRef.current) {
      mapRef.current.setView([area.lat, area.lng], 12);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const L = (window as any).L;
      if (L) {
        // Open popup automatically for focus
        const popup = L.popup()
          .setLatLng([area.lat, area.lng])
          .setContent(`
            <div style="font-family: 'Inter', sans-serif; min-width: 160px;" class="p-1">
              <h4 style="font-weight: 700; color: #047857; margin: 0 0 2px 0; font-size: 14px;">${area.name}</h4>
              <p style="color: #b45309; font-weight: 600; font-size: 11px; margin: 0 0 6px 0;">${area.district} Region</p>
              <p style="color: #4b5563; font-size: 12px; line-height: 1.4; margin: 0;">${area.description}</p>
            </div>
          `);
        mapRef.current.openPopup(popup);
      }
    }
    // Scroll map container into view on small screens
    const element = document.getElementById('interactive-map-container');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm" id="interactive-map-container">
      {/* List of locations for interactive exploration */}
      <div className="lg:col-span-1 flex flex-col justify-between pr-0 lg:pr-2">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="p-2 bg-emerald-50 rounded-lg text-emerald-700">
              <Navigation className="w-5 h-5" id="nav-icon" />
            </span>
            <h3 className="text-lg font-bold text-gray-900 font-display">Click to Explore villages</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4 leading-relaxed">
            Soulrays Social Foundation actively supports <strong className="bg-emerald-100 text-emerald-950 font-extrabold px-1.5 py-0.5 rounded">11+ rural locations</strong> across the Nagaon-Hojai region in central Assam with healthcare, computer education, nutrition, and dignity programs.
          </p>

          {/* Tag Chips */}
          <div className="flex flex-wrap gap-2 mb-6">
            {serviceAreas.map((area) => (
              <button
                key={area.name}
                id={`btn-area-${area.name}`}
                onClick={() => handleFocusLocation(area)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all border ${
                  selectedArea?.name === area.name
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                    : 'bg-emerald-50/50 hover:bg-emerald-50 text-emerald-800 border-emerald-100'
                }`}
              >
                {area.name}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Detail Card */}
        <div className="mt-auto">
          {selectedArea ? (
            <div className="bg-emerald-50/70 p-4 rounded-xl border border-emerald-100/70 transition-all duration-300">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                    Active Service Hub
                  </span>
                  <h4 className="text-md font-bold text-emerald-900 flex items-center gap-1.5 mt-0.5">
                    <MapPin className="w-4 h-4 text-emerald-700" id="pin-icon" />
                    {selectedArea.name}
                  </h4>
                </div>
                <span className="bg-emerald-200/50 text-emerald-900 font-bold text-[10px] px-2 py-0.5 rounded-md">
                  {selectedArea.district} District
                </span>
              </div>
              <p className="text-xs text-gray-700 mt-2.5 leading-relaxed font-medium">
                {selectedArea.description}
              </p>
            </div>
          ) : (
            <div className="bg-amber-50/40 p-4 rounded-xl border border-amber-100/50 text-amber-900 flex gap-3 items-center">
              <Info className="w-5 h-5 text-amber-600 shrink-0" id="info-icon" />
              <p className="text-xs font-medium">
                Click any tag above or a pin on the map to view village-specific programs.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Actual Map Canvas */}
      <div className="lg:col-span-2 relative h-[350px] lg:h-[450px] bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 flex flex-col">
        {mapLoadError ? (
          // Beautiful interactive SVG map fallback representing Assam geolocated nodes
          <div className="relative w-full h-full bg-emerald-950/5 p-4 md:p-6 flex flex-col justify-between" id="fallback-schematic-map">
            {/* Soft grid background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35"></div>
            
            <div className="relative z-10 flex items-center justify-between mb-2">
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
                Assam Outreach Network
              </span>
              <span className="text-[10px] text-gray-500 font-mono font-medium">Nagaon & Hojai Sectors</span>
            </div>

            {/* SVG Canvas representing regional layout */}
            <div className="relative flex-1 w-full min-h-0 bg-white/75 backdrop-blur-sm rounded-xl border border-emerald-100/40 p-2 shadow-inner flex items-center justify-center">
              <svg className="w-full h-full max-h-[300px] md:max-h-[360px]" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
                {/* Brahmaputra river abstract curve at the top representing Assam landscape */}
                <path
                  d="M -10,10 C 25,13 65,4 110,7"
                  fill="none"
                  stroke="#93c5fd"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="opacity-70"
                />
                
                {/* Connecting roads/paths network */}
                <path
                  d="M 20,40 Q 50,50 80,60 M 50,50 L 35,75 M 50,50 L 65,30"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="0.5"
                  strokeDasharray="2,2"
                />

                {/* Draw all area nodes */}
                {serviceAreas.map((area) => {
                  const coords = getSvgCoords(area.lat, area.lng);
                  const isSelected = selectedArea?.name === area.name;
                  return (
                    <g key={area.name} className="cursor-pointer group" onClick={() => setSelectedArea(area)}>
                      {/* Pulsing selection halo */}
                      {isSelected && (
                        <circle
                          cx={`${coords.x}%`}
                          cy={`${coords.y}%`}
                          r="6.5"
                          fill="#10b981"
                          className="opacity-25 animate-ping"
                        />
                      )}
                      {/* Outer interactive hover ring */}
                      <circle
                        cx={`${coords.x}%`}
                        cy={`${coords.y}%`}
                        r="4"
                        fill="transparent"
                        className="group-hover:fill-emerald-100/30 transition-colors"
                      />
                      {/* Active core node */}
                      <circle
                        cx={`${coords.x}%`}
                        cy={`${coords.y}%`}
                        r="1.8"
                        fill={isSelected ? '#047857' : '#d97706'}
                        stroke="#ffffff"
                        strokeWidth="0.4"
                        className="transition-all duration-300 group-hover:scale-125"
                      />
                      {/* Subtle label */}
                      <text
                        x={`${coords.x}%`}
                        y={`${coords.y - 4}%`}
                        textAnchor="middle"
                        className={`text-[3.2px] font-bold select-none transition-all ${
                          isSelected ? 'fill-emerald-800 font-sans scale-110' : 'fill-gray-600 font-sans group-hover:fill-emerald-700'
                        }`}
                      >
                        {area.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="relative z-10 flex justify-between items-center mt-3 text-[10px] text-gray-500 bg-white/70 backdrop-blur-sm p-1.5 px-3 rounded-lg border border-gray-100 shadow-sm">
              <span className="flex items-center gap-1.5 font-semibold text-emerald-800">
                <span className="w-2 h-2 rounded-full bg-emerald-700 border border-white shadow"></span>
                Selected Hub
              </span>
              <span className="flex items-center gap-1.5 font-semibold text-amber-700">
                <span className="w-2 h-2 rounded-full bg-amber-600 border border-white shadow"></span>
                Active Hub
              </span>
              <span className="font-mono text-gray-400">Click a node to view village details</span>
            </div>
          </div>
        ) : (
          <>
            {!isMapLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50 z-20">
                <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mb-3"></div>
                <p className="text-xs font-medium text-emerald-800">Centering Assam Village Map...</p>
              </div>
            )}
            <div ref={containerRef} className="w-full h-full z-10" id="leaflet-map-element" />
          </>
        )}
      </div>
    </div>
  );
}
