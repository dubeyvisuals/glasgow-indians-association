const windows = [
  [28, 232], [58, 232], [88, 250], [126, 226], [156, 226], [156, 252], [196, 240],
  [714, 236], [742, 252], [818, 236], [850, 252], [774, 160], [774, 190],
  [300, 262], [332, 262], [364, 262], [396, 262], [982, 118],
];

/** Glasgow landmarks along the Clyde, drawn as a simple silhouette. */
export function Skyline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 40 1440 260" className={className} aria-hidden>
      <g className="fill-navy">
        {/* Tenements */}
        <path d="M0 300V215H14V203H24V215H104V210H112V196H122V210H176V222H190V212H200V222H232V300Z" />
        {/* University of Glasgow */}
        <path transform="translate(466)" d="M224 300V222L238 200L252 222H268L282 200L290 218V128L294 112L298 126L312 48L326 126L330 112L334 128V218L342 200L356 222H372L386 200L400 222V300Z" />
        {/* The Hydro */}
        <path transform="translate(-220)" d="M470 300V246Q560 196 650 246V300Z" />
        {/* The Armadillo */}
        <path transform="translate(-220)" d="M664 300Q672 226 742 212Q726 256 734 300ZM716 300Q722 206 806 190Q786 250 792 300ZM776 300Q784 218 862 208Q876 250 880 300Z" />
        {/* Finnieston Crane */}
        <path d="M900 104H1102V114H900ZM904 114H942V134H904ZM968 114H998V130H968ZM972 104L984 74L998 104Z" />
        {/* Glasgow Tower */}
        <path d="M1384 300L1392 96Q1396 72 1400 96L1408 300ZM1386 112H1406V124H1386Z" />
      </g>
      <g className="stroke-navy" fill="none" strokeWidth="5">
        <path d="M966 300L972 130M1004 300L996 130M971 150L998 176L970 204L1000 232L968 260L1003 290M996 150L971 176L999 204L969 232L1002 260L967 290" strokeWidth="3" />
        <path d="M984 76L910 104M984 76L1094 104M1084 114V160" strokeWidth="2.5" />
        {/* Clyde Arc */}
        <path d="M1120 296Q1240 128 1360 296" strokeWidth="9" />
        <path d="M1100 278H1384" strokeWidth="8" />
        <path d="M1160 248V278M1190 222V278M1220 212V278M1250 212V278M1280 220V278M1310 240V278" strokeWidth="2" />
      </g>
      <g className="fill-marigold">
        {windows.map(([x, y], i) => (
          <rect
            key={i}
            x={x}
            y={y}
            width="8"
            height="11"
            rx="1"
            opacity={i % 3 === 0 ? 0.95 : 0.6}
          />
        ))}
      </g>
    </svg>
  );
}
