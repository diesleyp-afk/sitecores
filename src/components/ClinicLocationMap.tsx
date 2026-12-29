import { useCallback, useEffect, useRef, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Crosshair, ExternalLink, MapPin } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const GOOGLE_MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim();
const ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];
const PRIMARY_PLACE_QUERY =
  'Clínica Cores Intervenção Comportamental, Av. Paraná, 1634, Bacacheri, Curitiba - PR';
const FALLBACK_PLACE_QUERY = 'Av. Paraná, 1634, Bacacheri, Curitiba - PR, 82510-000';

interface ResolvedClinicPlace {
  displayName: string;
  formattedAddress: string;
  location: { lat: number; lng: number };
  googleMapsURI?: string;
}

function isQuotaError(err: unknown): boolean {
  const text = err instanceof Error ? `${err.name} ${err.message}` : String(err);
  return (
    text.includes('429') ||
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('OverQuotaMapError') ||
    text.includes('QuotaExceededError')
  );
}

interface ClinicMapViewportProps {
  place: ResolvedClinicPlace;
}

function ClinicMapViewport({ place }: ClinicMapViewportProps) {
  const map = useMap();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleRecenter = useCallback(() => {
    if (!map) return;
    map.panTo(place.location);
    map.setZoom(16);
    setInfoOpen(true);
  }, [map, place.location]);

  return (
    <div className="relative overflow-hidden rounded-lg border border-outline-soft bg-surface-muted">
      <div className="h-[280px] w-full sm:h-[320px]">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={place.location}
          defaultZoom={16}
          gestureHandling="cooperative"
          streetViewControl={false}
          mapTypeControl={false}
          fullscreenControl={true}
          internalUsageAttributionIds={ATTRIBUTION_IDS}
          className="h-full w-full"
        >
          <AdvancedMarker
            ref={markerRef}
            position={place.location}
            title={place.displayName}
            onClick={() => setInfoOpen((prev) => !prev)}
          >
            <Pin
              background="#051259"
              borderColor="#051259"
              glyphColor="#FAF6EE"
              scale={1.15}
            />
          </AdvancedMarker>

          {infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              maxWidth={260}
              onCloseClick={() => setInfoOpen(false)}
            >
              <div className="flex flex-col gap-1.5 pr-1 font-body text-graphite-ink">
                <p className="text-[14px] leading-snug font-bold text-navy-blue">
                  {place.displayName}
                </p>
                <p className="text-[14px] leading-snug text-graphite-muted">
                  {place.formattedAddress}
                </p>
                <a
                  href={
                    place.googleMapsURI && place.googleMapsURI.startsWith('https://')
                      ? place.googleMapsURI
                      : CLINIC_INFO.directionsUrl
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 py-1 text-[14px] font-semibold text-navy-blue underline-offset-4 hover:underline"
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

function ClinicMapResolver() {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedClinicPlace | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{
    key: string;
    promise: Promise<ResolvedClinicPlace | null>;
  } | null>(null);

  useEffect(() => {
    if (!placesLib) return;

    const requestKey = PRIMARY_PLACE_QUERY;
    if (lastFetchedKeyRef.current === requestKey) return;

    let cancelled = false;

    const runLookup = async (): Promise<ResolvedClinicPlace | null> => {
      const queries = [PRIMARY_PLACE_QUERY, FALLBACK_PLACE_QUERY];
      for (const textQuery of queries) {
        const { places } = await placesLib.Place.searchByText({
          textQuery,
          fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          language: 'pt-BR',
          region: 'BR',
          maxResultCount: 1,
        });
        const match = places?.[0];
        if (match?.location) {
          return {
            displayName: match.displayName || CLINIC_INFO.name,
            formattedAddress: match.formattedAddress || CLINIC_INFO.addressOfficial,
            location: {
              lat: match.location.lat(),
              lng: match.location.lng(),
            },
            googleMapsURI: match.googleMapsURI ?? undefined,
          };
        }
      }
      return null;
    };

    const activePromise =
      inFlightRef.current?.key === requestKey
        ? inFlightRef.current.promise
        : runLookup();

    inFlightRef.current = { key: requestKey, promise: activePromise };

    activePromise
      .then((place) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        if (place) {
          setResolvedPlace(place);
          setLoadError(null);
        } else {
          setLoadError('Não foi possível localizar o marcador interativo agora.');
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLoadError('O mapa interativo está temporariamente indisponível.');
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  if (
    apiStatus === APILoadingStatus.FAILED ||
    apiStatus === APILoadingStatus.AUTH_FAILURE ||
    loadError
  ) {
    return (
      <div className="flex min-h-[200px] flex-col items-start justify-center gap-2 rounded-lg border border-outline-soft bg-surface-soft p-5">
        <div className="inline-flex items-center gap-2 text-navy-blue">
          <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="font-body text-label-lg text-graphite-ink">
            Mapa interativo temporariamente indisponível
          </span>
        </div>
        <p className="font-body text-body-sm text-graphite-muted">
          Use os botões abaixo para abrir a localização exata da Clínica Cores diretamente no aplicativo do Google Maps.
        </p>
      </div>
    );
  }

  if (!resolvedPlace) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex h-[280px] w-full flex-col items-center justify-center gap-2 rounded-lg border border-outline-soft bg-surface-soft p-6 text-center sm:h-[320px]"
      >
        <MapPin className="h-6 w-6 text-navy-blue" aria-hidden="true" />
        <p className="font-body text-body-sm font-medium text-graphite-ink">
          Carregando mapa interativo da Av. Paraná, 1634 — Bacacheri…
        </p>
      </div>
    );
  }

  return <ClinicMapViewport place={resolvedPlace} />;
}

export function ClinicLocationMap() {
  if (!GOOGLE_MAPS_API_KEY) {
    return (
      <div className="flex min-h-[160px] flex-col items-start justify-center gap-2 rounded-lg border border-outline-soft bg-surface-soft p-5">
        <div className="inline-flex items-center gap-2 text-navy-blue">
          <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="font-body text-label-lg text-graphite-ink">
            Localização confirmada no Bacacheri
          </span>
        </div>
        <p className="font-body text-body-sm text-graphite-muted">
          Abra o endereço diretamente no Google Maps pelos botões abaixo para visualizar a rota e os pontos de referência.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <APIProvider
        apiKey={GOOGLE_MAPS_API_KEY}
        language="pt-BR"
        region="BR"
        libraries={['marker', 'places']}
      >
        <ClinicMapResolver />
      </APIProvider>
      <p className="font-body text-body-sm text-graphite-muted">
        Mapa fornecido por Google Maps Platform — sujeito aos{' '}
        <a
          href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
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
