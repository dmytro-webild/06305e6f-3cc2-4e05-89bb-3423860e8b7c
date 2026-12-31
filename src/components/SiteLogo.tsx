import type { ComponentProps, Ref } from "react";

const MADE = "https://storage.googleapis.com/webild/generated/logos/06305e6f-3cc2-4e05-89bb-3423860e8b7c-1798749333153.svg";

const SiteLogo = ({ src, alt, className, style, ref, phoneMark, ...rest }: ComponentProps<"img"> & { phoneMark?: boolean }) => {
  if (src !== MADE) return <img ref={ref} src={src} alt={alt} className={className} style={style} {...rest} />;
  if (phoneMark && alt) {
    return (
      <>
        <SiteLogo ref={ref} src={src} alt={alt} className={(className ?? "") + " max-sm:hidden"} style={style} />
        <span role="img" aria-label={alt} className="contents">
          <SiteLogo src={src} alt="" className={(className ?? "") + " sm:hidden"} style={style} />
        </span>
      </>
    );
  }
  const isMark = !alt;
  return (
    <svg
      ref={ref as unknown as Ref<SVGSVGElement>}
      viewBox={isMark ? "0 -91 112 112" : "0 -91 797.2 112"}
      preserveAspectRatio={/object-center|w-full/.test(className ?? "") && !/object-left/.test(className ?? "") ? "xMidYMid meet" : "xMinYMid meet"}
      fill="currentColor"
      role={isMark ? undefined : "img"}
      aria-label={isMark ? undefined : alt}
      aria-hidden={isMark || undefined}
      className={className}
      style={{ overflow: "visible", filter: "none", ...style }}
    >
      <g transform="translate(0 -91) scale(1.12)">
        <path fillRule="evenodd" d="M50,6L90,82L71,82L50,40L29,82L10,82ZM50,55C57,68 62,73 75,80C62,87 57,92 50,105C43,92 38,87 25,80C38,73 43,68 50,55Z" />
      </g>
      {!isMark && <path d="M141.8 0L160.2 -70L183.2 -70L201.6 0L188 0L184.2 -15.4L159.2 -15.4L155.4 0ZM162.3 -27.6L181.1 -27.6L172.6 -61.7L170.8 -61.7ZM217.6 0L238.1 -35.3L217.8 -70L232.8 -70L246.7 -44.7L248.5 -44.7L262.4 -70L277.4 -70L257.1 -35.3L277.6 0L262.6 0L248.5 -25.9L246.7 -25.9L232.6 0ZM298.4 0L298.4 -70L311.6 -70L311.6 0ZM361.1 1.4Q353 1.4 346.8 -1.5Q340.6 -4.4 337.1 -9.8Q333.6 -15.2 333.6 -22.8L333.6 -25.6L346.6 -25.6L346.6 -22.8Q346.6 -16.5 350.5 -13.35Q354.4 -10.2 361.1 -10.2Q367.9 -10.2 371.25 -12.9Q374.6 -15.6 374.6 -19.8Q374.6 -22.7 372.95 -24.5Q371.3 -26.3 368.15 -27.45Q365 -28.6 360.5 -29.6L358.2 -30.1Q351 -31.7 345.85 -34.15Q340.7 -36.6 337.95 -40.6Q335.2 -44.6 335.2 -51Q335.2 -57.4 338.25 -61.95Q341.3 -66.5 346.85 -68.95Q352.4 -71.4 359.9 -71.4Q367.4 -71.4 373.25 -68.85Q379.1 -66.3 382.45 -61.25Q385.8 -56.2 385.8 -48.6L385.8 -45.6L372.8 -45.6L372.8 -48.6Q372.8 -52.6 371.25 -55.05Q369.7 -57.5 366.8 -58.65Q363.9 -59.8 359.9 -59.8Q353.9 -59.8 351.05 -57.55Q348.2 -55.3 348.2 -51.4Q348.2 -48.8 349.55 -47Q350.9 -45.2 353.6 -44Q356.3 -42.8 360.5 -41.9L362.8 -41.4Q370.3 -39.8 375.85 -37.3Q381.4 -34.8 384.5 -30.7Q387.6 -26.6 387.6 -20.2Q387.6 -13.8 384.35 -8.95Q381.1 -4.1 375.15 -1.35Q369.2 1.4 361.1 1.4ZM440.8 0L459.2 -70L482.2 -70L500.6 0L487 0L483.2 -15.4L458.2 -15.4L454.4 0ZM461.3 -27.6L480.1 -27.6L471.6 -61.7L469.8 -61.7ZM544.6 1.4Q537.4 1.4 531.55 -1.85Q525.7 -5.1 522.25 -11.35Q518.8 -17.6 518.8 -26.6L518.8 -43.4Q518.8 -56.9 526.4 -64.15Q534 -71.4 547 -71.4Q559.9 -71.4 566.95 -64.55Q574 -57.7 574 -46L574 -45.6L561 -45.6L561 -46.4Q561 -50.1 559.45 -53.1Q557.9 -56.1 554.8 -57.85Q551.7 -59.6 547 -59.6Q540 -59.6 536 -55.3Q532 -51 532 -43.6L532 -26.4Q532 -19.1 536 -14.65Q540 -10.2 547.2 -10.2Q554.4 -10.2 557.7 -14Q561 -17.8 561 -23.6L561 -24.6L544.4 -24.6L544.4 -35.8L574 -35.8L574 0L561.8 0L561.8 -6.7L560 -6.7Q559.3 -5 557.75 -3.1Q556.2 -1.2 553.1 0.1Q550 1.4 544.6 1.4ZM598.6 0L598.6 -70L643.6 -70L643.6 -58L611.8 -58L611.8 -41.3L640.8 -41.3L640.8 -29.3L611.8 -29.3L611.8 -12L644.2 -12L644.2 0ZM666 0L666 -70L691.1 -70L705 -9L706.8 -9L706.8 -70L719.8 -70L719.8 0L694.7 0L680.8 -61L679 -61L679 0ZM761.2 0L761.2 -58L740.8 -58L740.8 -70L794.8 -70L794.8 -58L774.4 -58L774.4 0Z" />}
    </svg>
  );
};

export default SiteLogo;
