export type OrganicBackdropVariant = 'hero' | 'services' | 'rooms' | 'cta' | 'footer';

interface OrganicBackdropProps {
  variant: OrganicBackdropVariant;
}

/**
 * Marca-d'água vetorial leve em SVG inline inspirada no mural orgânico da sede
 * da Clínica Cores e nas curvas tricolores da logo. Mantém o miolo de leitura
 * limpo, sem animações, oculta em impressão e em modo forced-colors.
 */
export function OrganicBackdrop({ variant }: OrganicBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="organic-backdrop pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {variant === 'hero' && (
        <svg
          viewBox="0 0 1440 760"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          {/* Onda solar superior direita inspirada no mural da recepção */}
          <path
            d="M960 -40 C1120 40, 1280 -10, 1480 90 L1480 390 C1310 340, 1170 400, 1020 280 C900 185, 860 35, 960 -40 Z"
            fill="#F2AF5C"
            fillOpacity="0.11"
          />
          {/* Fita orgânica azul-marinho contornando a borda direita */}
          <path
            d="M1110 60 C1230 140, 1180 295, 1340 340 C1400 358, 1455 340, 1490 315"
            stroke="#051259"
            strokeOpacity="0.065"
            strokeWidth="44"
            strokeLinecap="round"
          />
          {/* Arco terracota suave no canto superior direito */}
          <path
            d="M1230 -25 C1285 95, 1390 120, 1475 215"
            stroke="#BF0404"
            strokeOpacity="0.045"
            strokeWidth="30"
            strokeLinecap="round"
          />
          {/* Onda tricolor discreta na borda inferior esquerda (sem invadir o centro) */}
          <path
            d="M-60 560 C80 515, 185 570, 270 675 C310 725, 340 765, 360 790 L-60 790 Z"
            fill="#F2AF5C"
            fillOpacity="0.09"
          />
          <path
            d="M-40 645 C70 605, 175 655, 240 770"
            stroke="#051259"
            strokeOpacity="0.05"
            strokeWidth="26"
            strokeLinecap="round"
          />
          <path
            d="M-30 700 C55 680, 125 715, 175 785"
            stroke="#BF0404"
            strokeOpacity="0.04"
            strokeWidth="18"
            strokeLinecap="round"
          />
          {/* Pontos orgânicos inspirados no mural */}
          <circle cx="1365" cy="92" r="7" fill="#051259" fillOpacity="0.06" />
          <circle cx="1392" cy="116" r="5" fill="#051259" fillOpacity="0.05" />
          <circle cx="1348" cy="128" r="4.5" fill="#BF0404" fillOpacity="0.045" />
        </svg>
      )}

      {variant === 'services' && (
        <svg
          viewBox="0 0 1440 820"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          {/* Forma fluida âmbar na margem esquerda */}
          <path
            d="M-80 110 C65 75, 195 165, 175 315 C155 460, 25 510, -80 545 Z"
            fill="#F2AF5C"
            fillOpacity="0.10"
          />
          {/* Curva azul suave acompanhando a lateral esquerda */}
          <path
            d="M-40 220 C85 205, 145 320, 75 435 C40 495, -10 530, -50 565"
            stroke="#051259"
            strokeOpacity="0.055"
            strokeWidth="34"
            strokeLinecap="round"
          />
          {/* Forma terracota e âmbar no canto inferior direito */}
          <path
            d="M1490 480 C1355 510, 1275 605, 1245 730 C1235 775, 1230 810, 1230 845 L1490 845 Z"
            fill="#F2AF5C"
            fillOpacity="0.095"
          />
          <path
            d="M1480 560 C1375 595, 1320 675, 1300 835"
            stroke="#BF0404"
            strokeOpacity="0.04"
            strokeWidth="26"
            strokeLinecap="round"
          />
          <circle cx="105" cy="155" r="24" stroke="#BF0404" strokeOpacity="0.04" strokeWidth="8" />
        </svg>
      )}

      {variant === 'rooms' && (
        <svg
          viewBox="0 0 1440 960"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          {/* Arco tricolor da pílula da logo reinterpretado no canto superior esquerdo */}
          <path
            d="M-70 35 C75 -10, 215 45, 255 170 C285 265, 195 345, 95 325 C15 310, -45 275, -70 250 Z"
            fill="#F2AF5C"
            fillOpacity="0.11"
          />
          <path
            d="M-50 115 C70 75, 180 120, 215 225"
            stroke="#BF0404"
            strokeOpacity="0.045"
            strokeWidth="28"
            strokeLinecap="round"
          />
          <path
            d="M-40 190 C50 160, 130 195, 165 275"
            stroke="#051259"
            strokeOpacity="0.06"
            strokeWidth="24"
            strokeLinecap="round"
          />
          {/* Grande espiral suave na lateral direita */}
          <path
            d="M1495 270 C1365 250, 1275 350, 1295 470 C1315 585, 1415 620, 1495 595 Z"
            fill="#051259"
            fillOpacity="0.045"
          />
          <path
            d="M1480 350 C1385 350, 1345 435, 1375 515 C1400 580, 1455 605, 1495 605"
            stroke="#F2AF5C"
            strokeOpacity="0.12"
            strokeWidth="36"
            strokeLinecap="round"
          />
          <path
            d="M1490 740 C1390 770, 1335 845, 1315 975"
            stroke="#BF0404"
            strokeOpacity="0.035"
            strokeWidth="22"
            strokeLinecap="round"
          />
        </svg>
      )}

      {variant === 'cta' && (
        <svg
          viewBox="0 0 1440 540"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          {/* Curvas orgânicas nas duas laterais para enquadrar o bloco Para Psicólogos */}
          <path
            d="M-60 90 C65 65, 145 145, 115 275 C90 385, 15 445, -60 475 Z"
            fill="#051259"
            fillOpacity="0.045"
          />
          <path
            d="M1495 40 C1370 75, 1305 170, 1330 295 C1355 415, 1425 465, 1495 480 Z"
            fill="#F2AF5C"
            fillOpacity="0.11"
          />
          <path
            d="M1485 155 C1395 190, 1365 275, 1405 375"
            stroke="#BF0404"
            strokeOpacity="0.045"
            strokeWidth="26"
            strokeLinecap="round"
          />
          <path
            d="M-40 315 C45 295, 105 345, 135 450"
            stroke="#F2AF5C"
            strokeOpacity="0.10"
            strokeWidth="28"
            strokeLinecap="round"
          />
        </svg>
      )}

      {variant === 'footer' && (
        <svg
          viewBox="0 0 1440 620"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          {/* Ondas sutis nos cantos do rodapé */}
          <path
            d="M-70 430 C55 390, 170 445, 225 565 C240 595, 250 615, 258 640 L-70 640 Z"
            fill="#F2AF5C"
            fillOpacity="0.09"
          />
          <path
            d="M-45 505 C50 480, 130 520, 175 630"
            stroke="#051259"
            strokeOpacity="0.05"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d="M1495 30 C1390 60, 1335 140, 1355 245 C1375 340, 1435 375, 1495 390 Z"
            fill="#051259"
            fillOpacity="0.04"
          />
          <path
            d="M1490 120 C1415 150, 1395 225, 1430 305"
            stroke="#BF0404"
            strokeOpacity="0.035"
            strokeWidth="18"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}
