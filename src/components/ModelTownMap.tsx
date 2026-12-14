import {useCallback, useEffect, useState} from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import {Compass, ExternalLink, MapPin} from 'lucide-react';
import {COMPANY_INFO} from '../data/agencyData';

interface ModelTownMapProps {
  quotaExceeded: boolean;
}

function OfficeMarkerWithInfo() {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleMarkerClick = useCallback(() => {
    setInfoOpen((prev) => !prev);
  }, []);

  const handleClose = useCallback(() => {
    setInfoOpen(false);
  }, []);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={COMPANY_INFO.mapCenter}
        onClick={handleMarkerClick}
        title="DataMizaaj Technologies — Model Town, Lahore"
      >
        <Pin background="#1D4ED8" borderColor="#1E3A8A" glyphColor="#FFFFFF" scale={1.15} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={handleClose}>
          <div className="p-1 space-y-1.5 text-slate-900">
            <p className="font-display text-sm font-bold text-slate-900">
              {COMPANY_INFO.name}
            </p>
            <p className="text-xs text-slate-600 leading-snug">
              {COMPANY_INFO.address}
            </p>
            <p className="text-xs font-mono text-slate-700">
              {COMPANY_INFO.phoneDisplay}
            </p>
            <a
              href={COMPANY_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 pt-0.5"
            >
              <span>Open Directions</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface MapViewportControlsProps {
  mapType: 'roadmap' | 'hybrid';
  onToggleMapType: () => void;
}

function MapViewportControls({mapType, onToggleMapType}: MapViewportControlsProps) {
  const map = useMap();

  const handleRecenter = useCallback(() => {
    if (!map) return;
    map.panTo(COMPANY_INFO.mapCenter);
    map.setZoom(15);
  }, [map]);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 bg-white border-b border-slate-200">
      <div className="flex items-start sm:items-center gap-2 text-xs sm:text-sm text-slate-700 font-medium">
        <MapPin className="w-4 h-4 text-blue-700 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
        <span>{COMPANY_INFO.address}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleRecenter}
          className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Compass className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
          <span>Center on Office</span>
        </button>

        <button
          type="button"
          onClick={onToggleMapType}
          className="min-h-[36px] px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {mapType === 'roadmap' ? 'Satellite View' : 'Street View'}
        </button>
      </div>
    </div>
  );
}

function MapFallbackCard({reason}: {reason: string}) {
  return (
    <div className="h-[320px] sm:h-[400px] lg:h-[440px] w-full bg-slate-100 flex flex-col items-center justify-center p-6 text-center space-y-4">
      <div className="w-12 h-12 rounded-xl bg-blue-700 text-white flex items-center justify-center">
        <MapPin className="w-6 h-6" aria-hidden="true" />
      </div>
      <div className="space-y-1.5 max-w-md">
        <h3 className="font-display text-lg font-bold text-slate-900">
          {COMPANY_INFO.name} — Model Town Studio
        </h3>
        <p className="text-sm text-slate-600">{COMPANY_INFO.address}</p>
        <p className="text-xs text-slate-500">{reason}</p>
      </div>
      <a
        href={COMPANY_INFO.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
      >
        <span>Open Model Town in Google Maps</span>
        <ExternalLink className="w-4 h-4" aria-hidden="true" />
      </a>
    </div>
  );
}

function MapCanvas({quotaExceeded}: {quotaExceeded: boolean}) {
  const status = useApiLoadingStatus();
  const [mapType, setMapType] = useState<'roadmap' | 'hybrid'>('roadmap');
  const map = useMap();

  useEffect(() => {
    if (map) {
      map.setMapTypeId(mapType);
    }
  }, [map, mapType]);

  if (
    quotaExceeded ||
    status === APILoadingStatus.FAILED ||
    status === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <MapFallbackCard reason="Interactive map tiles are currently unavailable. Use the direct link below for turn-by-turn directions to our Model Town office." />
    );
  }

  return (
    <div className="w-full">
      <MapViewportControls
        mapType={mapType}
        onToggleMapType={() =>
          setMapType((prev) => (prev === 'roadmap' ? 'hybrid' : 'roadmap'))
        }
      />
      <div className="relative w-full h-[320px] sm:h-[400px] lg:h-[440px] bg-slate-100">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={COMPANY_INFO.mapCenter}
          defaultZoom={15}
          gestureHandling="cooperative"
          mapTypeControl={false}
          streetViewControl={false}
          fullscreenControl={true}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{width: '100%', height: '100%'}}
        >
          <OfficeMarkerWithInfo />
        </GoogleMap>
      </div>
    </div>
  );
}

export function ModelTownMap({quotaExceeded}: ModelTownMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return (
      <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
        <MapFallbackCard reason="Google Maps API key is not configured in this environment." />
      </div>
    );
  }

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
      <APIProvider apiKey={apiKey} libraries={['marker']} language="en" region="PK">
        <MapCanvas quotaExceeded={quotaExceeded} />
      </APIProvider>
    </div>
  );
}
