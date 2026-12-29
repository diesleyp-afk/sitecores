/**
 * Fundo orgânico contínuo em SVG inline puro que percorre todo o site de forma
 * fluida entre Hero, Serviços, Salas, Para Psicólogos, FAQ e Rodapé, inspirado
 * no mural pintado na sede da Clínica Cores e nas curvas tricolores da logo.
 *
 * Mantém o miolo de leitura limpo, contraste WCAG AA preservado, zero animações
 * e ocultação automática em impressão e modo forced-colors.
 */
export function OrganicBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="organic-backdrop pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Camada 1: Fitas e ondas orgânicas contínuas de topo a rodapé (sem cortes entre seções) */}
      <svg
        viewBox="0 0 1440 4400"
        fill="none"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        {/* Onda solar superior direita fluindo do Hero para a lateral de Serviços */}
        <path
          d="M930 -30 C1120 30, 1290 -15, 1480 80 L1480 620 C1340 575, 1220 510, 1130 390 C1020 245, 845 75, 930 -30 Z"
          fill="#F2AF5C"
          fillOpacity="0.11"
        />

        {/* Fita orgânica contínua azul-marinho serpenteando do Hero → Serviços → Salas → FAQ → Rodapé */}
        <path
          d="M1190 -20 C1310 175, 1435 385, 1380 650 C1325 915, 1460 1120, 1395 1420 C1320 1760, 1465 2040, 1385 2420 C1310 2780, 1465 3140, 1380 3560 C1325 3840, 1430 4120, 1350 4430"
          stroke="#051259"
          strokeOpacity="0.055"
          strokeWidth="38"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        {/* Fita orgânica contínua terracota acompanhando a margem oposta com ritmo assimétrico */}
        <path
          d="M-60 440 C135 550, 165 785, 75 1040 C-20 1310, 155 1590, 95 1920 C35 2245, -55 2510, 65 2880 C175 3220, 20 3560, 105 3910 C155 4120, 45 4290, -40 4430"
          stroke="#BF0404"
          strokeOpacity="0.04"
          strokeWidth="26"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        {/* Fita âmbar contínua suave na margem esquerda unindo Hero → Serviços → Salas */}
        <path
          d="M-70 530 C95 495, 220 620, 175 840 C125 1075, -15 1175, -70 1245 Z"
          fill="#F2AF5C"
          fillOpacity="0.095"
        />

        {/* Curva tricolor suave cruzando a transição de Serviços para Salas (lateral direita) */}
        <path
          d="M1495 1240 C1335 1295, 1255 1465, 1300 1675 C1340 1865, 1425 1980, 1495 2030 Z"
          fill="#F2AF5C"
          fillOpacity="0.105"
        />
        <path
          d="M1490 1360 C1365 1425, 1320 1565, 1365 1745 C1395 1865, 1450 1945, 1495 1995"
          stroke="#BF0404"
          strokeOpacity="0.04"
          strokeWidth="24"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        {/* Bolsão orgânico azul-marinho suave na transição de Salas para Para Psicólogos (lateral esquerda) */}
        <path
          d="M-75 2120 C75 2070, 185 2215, 150 2450 C115 2680, 15 2785, -75 2845 Z"
          fill="#051259"
          fillOpacity="0.045"
        />
        <path
          d="M-50 2275 C70 2255, 145 2395, 105 2605 C80 2735, 10 2820, -55 2885"
          stroke="#F2AF5C"
          strokeOpacity="0.12"
          strokeWidth="34"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        {/* Onda solar e curva azul na transição de Para Psicólogos para FAQ (lateral direita) */}
        <path
          d="M1495 2890 C1350 2935, 1270 3100, 1305 3315 C1335 3500, 1420 3595, 1495 3640 Z"
          fill="#F2AF5C"
          fillOpacity="0.10"
        />
        <path
          d="M1485 3015 C1385 3070, 1345 3200, 1385 3370"
          stroke="#051259"
          strokeOpacity="0.05"
          strokeWidth="26"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        {/* Desfecho orgânico tricolor na chegada ao Rodapé (cantos inferiores) */}
        <path
          d="M-75 3880 C70 3825, 205 3915, 255 4115 C285 4235, 295 4330, 305 4430 L-75 4430 Z"
          fill="#F2AF5C"
          fillOpacity="0.10"
        />
        <path
          d="M-45 4015 C65 3975, 165 4050, 215 4265 C232 4335, 240 4385, 245 4430"
          stroke="#051259"
          strokeOpacity="0.055"
          strokeWidth="24"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M-35 4135 C45 4110, 115 4165, 155 4360"
          stroke="#BF0404"
          strokeOpacity="0.04"
          strokeWidth="16"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M1495 3920 C1390 3960, 1330 4075, 1355 4225 C1375 4335, 1435 4395, 1495 4430 Z"
          fill="#051259"
          fillOpacity="0.045"
        />
      </svg>

      {/* Camada 2: Detalhes pontuais inspirados no mural da recepção (proporção preservada) */}
      <svg
        viewBox="0 0 180 180"
        fill="none"
        className="absolute top-[72px] right-4 hidden h-36 w-36 lg:block"
      >
        <circle cx="118" cy="52" r="8" fill="#051259" fillOpacity="0.065" />
        <circle cx="146" cy="78" r="5.5" fill="#051259" fillOpacity="0.055" />
        <circle cx="98" cy="88" r="5" fill="#BF0404" fillOpacity="0.045" />
        <path
          d="M36 22 C84 54, 128 74, 162 128"
          stroke="#BF0404"
          strokeOpacity="0.045"
          strokeWidth="14"
          strokeLinecap="round"
        />
      </svg>

      <svg
        viewBox="0 0 160 160"
        fill="none"
        className="absolute top-[34%] left-3 hidden h-28 w-28 lg:block"
      >
        <circle cx="62" cy="72" r="26" stroke="#BF0404" strokeOpacity="0.04" strokeWidth="9" />
        <circle cx="106" cy="112" r="6" fill="#051259" fillOpacity="0.06" />
      </svg>

      <svg
        viewBox="0 0 160 160"
        fill="none"
        className="absolute top-[64%] right-4 hidden h-28 w-28 lg:block"
      >
        <circle cx="104" cy="64" r="22" stroke="#051259" strokeOpacity="0.045" strokeWidth="8" />
        <circle cx="66" cy="108" r="6" fill="#F2AF5C" fillOpacity="0.13" />
      </svg>
    </div>
  );
}
