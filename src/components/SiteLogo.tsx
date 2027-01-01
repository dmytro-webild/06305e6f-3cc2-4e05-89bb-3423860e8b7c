import type { ComponentProps, Ref } from "react";

const MADE = "https://storage.googleapis.com/webild/generated/logos/06305e6f-3cc2-4e05-89bb-3423860e8b7c-1798783383550.svg";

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
      viewBox={isMark ? "0 -91 112 112" : "0 -91 833.2 112"}
      preserveAspectRatio={/object-center|w-full/.test(className ?? "") && !/object-left/.test(className ?? "") ? "xMidYMid meet" : "xMinYMid meet"}
      fill="currentColor"
      role={isMark ? undefined : "img"}
      aria-label={isMark ? undefined : alt}
      aria-hidden={isMark || undefined}
      className={className}
      style={{ overflow: "visible", filter: "none", ...style }}
    >
      <g transform="translate(0 -91) scale(1.12)">
        <path fillRule="evenodd" d="M 50 4 L 84 92 L 66 92 L 50 46 L 34 92 L 16 92 Z M 50 38 C 52 50 56 54 68 56 C 56 58 52 62 50 74 C 48 62 44 58 32 56 C 44 54 48 50 50 38 Z" />
      </g>
      {!isMark && <path d="M141.8 0L160.2 -70L183.2 -70L201.6 0L188 0L184.2 -15.4L159.2 -15.4L155.4 0ZM162.3 -27.6L181.1 -27.6L172.6 -61.7L170.8 -61.7ZM221.6 0L242.1 -35.3L221.8 -70L236.8 -70L250.7 -44.7L252.5 -44.7L266.4 -70L281.4 -70L261.1 -35.3L281.6 0L266.6 0L252.5 -25.9L250.7 -25.9L236.6 0ZM306.4 0L306.4 -70L319.6 -70L319.6 0ZM373.1 1.4Q365 1.4 358.8 -1.5Q352.6 -4.4 349.1 -9.8Q345.6 -15.2 345.6 -22.8L345.6 -25.6L358.6 -25.6L358.6 -22.8Q358.6 -16.5 362.5 -13.35Q366.4 -10.2 373.1 -10.2Q379.9 -10.2 383.25 -12.9Q386.6 -15.6 386.6 -19.8Q386.6 -22.7 384.95 -24.5Q383.3 -26.3 380.15 -27.45Q377 -28.6 372.5 -29.6L370.2 -30.1Q363 -31.7 357.85 -34.15Q352.7 -36.6 349.95 -40.6Q347.2 -44.6 347.2 -51Q347.2 -57.4 350.25 -61.95Q353.3 -66.5 358.85 -68.95Q364.4 -71.4 371.9 -71.4Q379.4 -71.4 385.25 -68.85Q391.1 -66.3 394.45 -61.25Q397.8 -56.2 397.8 -48.6L397.8 -45.6L384.8 -45.6L384.8 -48.6Q384.8 -52.6 383.25 -55.05Q381.7 -57.5 378.8 -58.65Q375.9 -59.8 371.9 -59.8Q365.9 -59.8 363.05 -57.55Q360.2 -55.3 360.2 -51.4Q360.2 -48.8 361.55 -47Q362.9 -45.2 365.6 -44Q368.3 -42.8 372.5 -41.9L374.8 -41.4Q382.3 -39.8 387.85 -37.3Q393.4 -34.8 396.5 -30.7Q399.6 -26.6 399.6 -20.2Q399.6 -13.8 396.35 -8.95Q393.1 -4.1 387.15 -1.35Q381.2 1.4 373.1 1.4ZM460.8 0L479.2 -70L502.2 -70L520.6 0L507 0L503.2 -15.4L478.2 -15.4L474.4 0ZM481.3 -27.6L500.1 -27.6L491.6 -61.7L489.8 -61.7ZM568.6 1.4Q561.4 1.4 555.55 -1.85Q549.7 -5.1 546.25 -11.35Q542.8 -17.6 542.8 -26.6L542.8 -43.4Q542.8 -56.9 550.4 -64.15Q558 -71.4 571 -71.4Q583.9 -71.4 590.95 -64.55Q598 -57.7 598 -46L598 -45.6L585 -45.6L585 -46.4Q585 -50.1 583.45 -53.1Q581.9 -56.1 578.8 -57.85Q575.7 -59.6 571 -59.6Q564 -59.6 560 -55.3Q556 -51 556 -43.6L556 -26.4Q556 -19.1 560 -14.65Q564 -10.2 571.2 -10.2Q578.4 -10.2 581.7 -14Q585 -17.8 585 -23.6L585 -24.6L568.4 -24.6L568.4 -35.8L598 -35.8L598 0L585.8 0L585.8 -6.7L584 -6.7Q583.3 -5 581.75 -3.1Q580.2 -1.2 577.1 0.1Q574 1.4 568.6 1.4ZM626.6 0L626.6 -70L671.6 -70L671.6 -58L639.8 -58L639.8 -41.3L668.8 -41.3L668.8 -29.3L639.8 -29.3L639.8 -12L672.2 -12L672.2 0ZM698 0L698 -70L723.1 -70L737 -9L738.8 -9L738.8 -70L751.8 -70L751.8 0L726.7 0L712.8 -61L711 -61L711 0ZM797.2 0L797.2 -58L776.8 -58L776.8 -70L830.8 -70L830.8 -58L810.4 -58L810.4 0Z" />}
    </svg>
  );
};

export default SiteLogo;
