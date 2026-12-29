import { useCallback, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Marker,
  useApiLoadingStatus,
  useMap,
  useMarkerRef,
} from '@vis.gl/react-google-maps';
import { Crosshair, ExternalLink, MapPin } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const GOOGLE_MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim();

const CLINIC_COORDINATES = {
  lat: -25.39927,
  lng: -49.24538,
} as const;

function CleanAddressCard() {
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-outline-soft bg-surface-soft p-5">
      <div className="inline-flex items-center gap-2 text-navy-blue">
        <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="font-body text-label-lg text-graphite-ink">
          Sede no Bacacheri — pronta para sua visita
        </span>
      </div>
      <p className="font-body text-body-sm text-graphite-muted">
        Use os botões abaixo para abrir o ponto exato no Google Maps ou traçar a melhor rota até a sede (CEP 82510-000).
      </p>
    </div>
  );
}

function ClinicMapViewport() {
  const map = useMap();
  const [markerRef, marker] = useMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleRecenter = useCallback(() => {
    if (!map) return;
    map.panTo(CLINIC_COORDINATES);
    map.setZoom(16);
    setInfoOpen(true);
  }, [map]);

  return (
    <div className="relative overflow-hidden rounded-lg border border-outline-soft bg-surface-muted">
      <div className="h-[280px] w-full sm:h-[320px]">
        <GoogleMap
          defaultCenter={CLINIC_COORDINATES}
          defaultZoom={16}
          gestureHandling="cooperative"
          streetViewControl={false}
          mapTypeControl={false}
          fullscreenControl={true}
          className="h-full w-full"
        >
          <Marker
            ref={markerRef}
            position={CLINIC_COORDINATES}
            title="Clínica Cores — Intervenção Comportamental"
            onClick={() => setInfoOpen((prev) => !prev)}
          />

          {infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              maxWidth={260}
              onCloseClick={() => setInfoOpen(false)}
            >
              <div className="flex flex-col gap-1.5 pr-1 font-body text-graphite-ink">
                <p className="text-[14px] leading-snug font-bold text-navy-blue">
                  Clínica Cores — Intervenção Comportamental
                </p>
                <p className="text-[14px] leading-snug text-graphite-muted">
                  Av. Paraná, 1634 · Sobre Loja 10 · Bacacheri, Curitiba — PR
                </p>
                <a
                  href={CLINIC_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-[44px] items-center gap-1 py-1 text-[14px] font-semibold text-navy-blue underline-offset-4 hover:underline"
                >
                  <span>Traçar rota no Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>

      <button
        type="button"
        onClick={handleRecenter}
        aria-label="Centralizar mapa na Clínica Cores"
        className="absolute top-3 left-3 z-10 inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-outline-strong bg-surface-card/95 px-3.5 py-2 font-body text-label-sm text-graphite-ink shadow-xs transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue cursor-pointer"
      >
        <Crosshair className="h-4 w-4 shrink-0 text-navy-blue" aria-hidden="true" />
        <span>Centralizar clínica</span>
      </button>
    </div>
  );
}

function ClinicMapContainer() {
  const apiStatus = useApiLoadingStatus();

  if (
    apiStatus === APILoadingStatus.FAILED ||
    apiStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return <CleanAddressCard />;
  }

  return <ClinicMapViewport />;
}

export function ClinicLocationMap() {
  if (!GOOGLE_MAPS_API_KEY) {
    return <CleanAddressCard />;
  }

  return (
    <div className="flex flex-col gap-2">
      <APIProvider
        apiKey={GOOGLE_MAPS_API_KEY}
        language="pt-BR"
        region="BR"
      >
        <ClinicMapContainer />
      </APIProvider>
      <p className="font-body text-body-sm text-graphite-muted">
        Mapa fornecido por Google Maps — sujeito aos{' '}
        <a
          href="https://maps.google.com/help/terms_maps/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-navy-blue"
        >
          Termos de Uso do Google Maps
        </a>
        .
      </p>
    </div>
  );
}
