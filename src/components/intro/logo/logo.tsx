import { Ref, SVGProps, forwardRef } from "react";

type SvgLogoProps = SVGProps<SVGSVGElement> & {
    zuccherinoRef?: Ref<SVGGElement>;
    babboRef?: Ref<SVGGElement>;
};

const SvgLogo = (
    { zuccherinoRef, babboRef, ...props }: SvgLogoProps,
    ref: Ref<SVGSVGElement>,
) => (
    <svg ref={ref} {...props} width="883" height="386" viewBox="0 0 883 386" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g ref={zuccherinoRef} clipPath="url(#clip0_383_3044)">
                    <path d="M281.19 162.67C281.19 163.23 280.74 163.68 280.18 163.68H274.25C273.69 163.68 273.25 163.23 273.24 162.68C273.21 161.15 273.13 159.75 273 158.46C272.56 153.88 271.49 150.71 270.13 148.5L270.11 148.47C269.02 146.69 267.72 145.53 266.4 144.79C263.98 143.43 261.46 143.43 259.83 143.43C259.27 143.43 258.6 143.43 257.87 143.48C256.27 143.6 254.35 143.99 252.55 145.23C250.94 146.33 249.41 148.13 248.29 151.02C247.69 152.55 247.21 154.41 246.88 156.63C246.6 158.54 246.43 160.74 246.41 163.25V230.58C246.41 231.14 245.96 231.59 245.4 231.59H239.51C238.95 231.59 238.5 231.14 238.5 230.58V163.68C238.5 163.26 238.5 162.83 238.5 162.41C238.54 160.27 238.69 158.07 239 155.91C239.28 153.92 239.7 151.96 240.28 150.08C240.81 148.34 241.49 146.68 242.34 145.13C243.5 143.01 244.99 141.13 246.87 139.6C248.16 138.55 249.63 137.67 251.31 136.99C253.02 136.3 254.95 135.83 257.13 135.62C257.99 135.53 258.89 135.49 259.83 135.49C261.51 135.49 263.07 135.63 264.49 135.9C273.2 137.49 277.59 143.62 279.62 150.87C280.38 153.58 280.81 156.43 281.01 159.26C281.1 160.4 281.14 161.53 281.16 162.65L281.19 162.67Z" fill="#D10D0D"/>
                    <path d="M281.19 162.67C281.19 163.23 280.74 163.68 280.18 163.68H274.25C273.69 163.68 273.25 163.23 273.24 162.68C273.21 161.15 273.13 159.75 273 158.46C272.56 153.88 271.49 150.71 270.13 148.5L270.11 148.47C269.02 146.69 267.72 145.53 266.4 144.79C263.98 143.43 261.46 143.43 259.83 143.43C259.27 143.43 258.6 143.43 257.87 143.48C256.27 143.6 254.35 143.99 252.55 145.23C250.94 146.33 249.41 148.13 248.29 151.02C247.69 152.55 247.21 154.41 246.88 156.63C246.6 158.54 246.43 160.74 246.41 163.25V230.58C246.41 231.14 245.96 231.59 245.4 231.59H239.51C238.95 231.59 238.5 231.14 238.5 230.58V163.68C238.5 163.26 238.5 162.83 238.5 162.41C238.54 160.27 238.69 158.07 239 155.91C239.28 153.92 239.7 151.96 240.28 150.08C240.81 148.34 241.49 146.68 242.34 145.13C243.5 143.01 244.99 141.13 246.87 139.6C248.16 138.55 249.63 137.67 251.31 136.99C253.02 136.3 254.95 135.83 257.13 135.62C257.99 135.53 258.89 135.49 259.83 135.49C261.51 135.49 263.07 135.63 264.49 135.9C273.2 137.49 277.59 143.62 279.62 150.87C280.38 153.58 280.81 156.43 281.01 159.26C281.1 160.4 281.14 161.53 281.16 162.65L281.19 162.67Z" fill="#D10D0D"/>
                    <path d="M276.452 163.681H274.252C273.692 163.681 273.252 163.231 273.242 162.681C273.212 161.151 273.132 159.751 273.002 158.461C272.562 153.881 271.492 150.711 270.132 148.501L270.112 148.471C269.022 146.691 267.722 145.531 266.402 144.791C263.982 143.431 261.462 143.431 259.832 143.431C259.272 143.431 258.602 143.431 257.872 143.481C256.272 143.601 254.352 143.991 252.552 145.231C250.942 146.331 249.412 148.131 248.292 151.021C247.692 152.551 247.212 154.411 246.882 156.631C246.602 158.541 246.432 160.741 246.412 163.251V230.581C246.412 231.141 245.962 231.591 245.402 231.591H243.952C243.522 231.591 243.172 231.181 243.172 230.681V166.701C243.172 164.421 243.232 162.261 243.362 160.251C243.522 157.971 243.782 155.881 244.192 153.981C244.602 152.001 245.162 150.231 245.922 148.691C247.032 146.401 248.572 144.611 250.642 143.361C252.102 142.471 253.832 141.851 255.872 141.531C257.072 141.321 258.382 141.221 259.812 141.221C260.942 141.221 261.992 141.291 262.982 141.431C270.092 142.401 273.682 146.831 275.302 153.621C275.882 156.051 276.222 158.801 276.352 161.791C276.392 162.411 276.402 163.031 276.422 163.681H276.452Z" fill="#7C0303"/>
                    <g opacity="0.81" style={{ mixBlendMode: "lighten" }}>
                    <path d="M246.44 203.809V210.819L243.21 207.619L238.5 202.959V195.949L243.21 200.609L246.44 203.809Z" fill="white"/>
                    </g>
                    <g opacity="0.81" style={{ mixBlendMode: "lighten" }}>
                    <path d="M246.44 191.54V198.54L243.21 195.35L238.5 190.68V183.68L243.21 188.34L246.44 191.54Z" fill="white"/>
                    </g>
                    <g opacity="0.81" style={{ mixBlendMode: "lighten" }}>
                    <path d="M246.44 229.34V230.58C246.44 231.14 245.99 231.59 245.43 231.59H241.64L238.5 228.49V221.49L243.21 226.15L246.44 229.35V229.34Z" fill="white"/>
                    </g>
                    <g opacity="0.81" style={{ mixBlendMode: "lighten" }}>
                    <path d="M246.44 217.061V224.071L243.21 220.871L238.5 216.211V209.211L243.21 213.871L246.44 217.061Z" fill="white"/>
                    </g>
                    <g opacity="0.81" style={{ mixBlendMode: "lighten" }}>
                    <path d="M246.44 178.959V185.969L243.21 182.769L238.5 178.109V171.119L243.21 175.769L246.44 178.959Z" fill="white"/>
                    </g>
                    <g opacity="0.81" style={{ mixBlendMode: "lighten" }}>
                    <path d="M246.442 163.26V170.26L243.212 167.07L238.512 162.41C238.552 160.27 238.702 158.07 239.012 155.91L243.402 160.26L246.432 163.26H246.442Z" fill="white"/>
                    </g>
                    <g opacity="0.81" style={{ mixBlendMode: "lighten" }}>
                    <path d="M248.309 151.031C247.709 152.561 247.229 154.421 246.899 156.641L244.229 153.991L240.289 150.081C240.819 148.341 241.499 146.681 242.349 145.131L245.959 148.691L248.309 151.021V151.031Z" fill="white"/>
                    </g>
                    <g opacity="0.81" style={{ mixBlendMode: "lighten" }}>
                    <path d="M257.889 143.49C256.289 143.61 254.369 144 252.569 145.24L250.669 143.37L246.879 139.61C248.169 138.56 249.639 137.68 251.319 137L255.899 141.53L257.879 143.49H257.889Z" fill="white"/>
                    </g>
                    <g opacity="0.81" style={{ mixBlendMode: "lighten" }}>
                    <path d="M278.302 163.681H274.262C273.702 163.681 273.262 163.231 273.252 162.681C273.222 161.151 273.142 159.751 273.012 158.461L276.382 161.791L278.292 163.681H278.302Z" fill="white"/>
                    </g>
                    <g opacity="0.81" style={{ mixBlendMode: "lighten" }}>
                    <path d="M281.038 159.27L275.328 153.62L270.138 148.5L270.118 148.47L266.408 144.79L263.008 141.43L257.148 135.63C258.008 135.54 258.908 135.5 259.848 135.5C261.528 135.5 263.088 135.64 264.508 135.91L279.638 150.88C280.398 153.59 280.828 156.44 281.028 159.27H281.038Z" fill="white"/>
                    </g>
                    <path d="M281.19 162.67C281.19 163.23 280.74 163.68 280.18 163.68H274.25C273.69 163.68 273.25 163.23 273.24 162.68C273.21 161.15 273.13 159.75 273 158.46C272.56 153.88 271.49 150.71 270.13 148.5L270.11 148.47C269.02 146.69 267.72 145.53 266.4 144.79C263.98 143.43 261.46 143.43 259.83 143.43C259.27 143.43 258.6 143.43 257.87 143.48C256.27 143.6 254.35 143.99 252.55 145.23C250.94 146.33 249.41 148.13 248.29 151.02C247.69 152.55 247.21 154.41 246.88 156.63C246.6 158.54 246.43 160.74 246.41 163.25V230.58C246.41 231.14 245.96 231.59 245.4 231.59H239.51C238.95 231.59 238.5 231.14 238.5 230.58V163.68C238.5 163.26 238.5 162.83 238.5 162.41C238.54 160.27 238.69 158.07 239 155.91C239.28 153.92 239.7 151.96 240.28 150.08C240.81 148.34 241.49 146.68 242.34 145.13C243.5 143.01 244.99 141.13 246.87 139.6C248.16 138.55 249.63 137.67 251.31 136.99C253.02 136.3 254.95 135.83 257.13 135.62C257.99 135.53 258.89 135.49 259.83 135.49C261.51 135.49 263.07 135.63 264.49 135.9C273.2 137.49 277.59 143.62 279.62 150.87C280.38 153.58 280.81 156.43 281.01 159.26C281.1 160.4 281.14 161.53 281.16 162.65L281.19 162.67Z" strokeWidth="3" strokeLinejoin="round" stroke="black"/>
                    <path d="M281.19 162.67C281.19 163.23 280.74 163.68 280.18 163.68H274.25C273.69 163.68 273.25 163.23 273.24 162.68C273.21 161.15 273.13 159.75 273 158.46C272.56 153.88 271.49 150.71 270.13 148.5L270.11 148.47C269.02 146.69 267.72 145.53 266.4 144.79C263.98 143.43 261.46 143.43 259.83 143.43C259.27 143.43 258.6 143.43 257.87 143.48C256.27 143.6 254.35 143.99 252.55 145.23C250.94 146.33 249.41 148.13 248.29 151.02C247.69 152.55 247.21 154.41 246.88 156.63C246.6 158.54 246.43 160.74 246.41 163.25V230.58C246.41 231.14 245.96 231.59 245.4 231.59H239.51C238.95 231.59 238.5 231.14 238.5 230.58V163.68C238.5 163.26 238.5 162.83 238.5 162.41C238.54 160.27 238.69 158.07 239 155.91C239.28 153.92 239.7 151.96 240.28 150.08C240.81 148.34 241.49 146.68 242.34 145.13C243.5 143.01 244.99 141.13 246.87 139.6C248.16 138.55 249.63 137.67 251.31 136.99C253.02 136.3 254.95 135.83 257.13 135.62C257.99 135.53 258.89 135.49 259.83 135.49C261.51 135.49 263.07 135.63 264.49 135.9C273.2 137.49 277.59 143.62 279.62 150.87C280.38 153.58 280.81 156.43 281.01 159.26C281.1 160.4 281.14 161.53 281.16 162.65L281.19 162.67Z" strokeWidth="3" strokeLinejoin="round" stroke="black"/>
                    </g>
                    <path d="M845.581 291.891H764.419C761.426 291.891 759 294.317 759 297.309V378.472C759 381.465 761.426 383.891 764.419 383.891H845.581C848.574 383.891 851 381.465 851 378.472V297.309C851 294.317 848.574 291.891 845.581 291.891Z" fill="#E0951E" strokeWidth="3" strokeMiterlimit="10" stroke="#1D1D1B"/>
                    <path d="M810.566 349.623H793.649V347.932C793.649 345.049 793.974 342.719 794.624 340.92C795.274 339.121 796.25 337.484 797.539 336C798.829 334.515 801.734 331.903 806.242 328.164C808.648 326.203 809.851 324.414 809.851 322.778C809.851 321.141 809.363 319.873 808.399 318.974C807.434 318.064 805.971 317.619 804.009 317.619C801.907 317.619 800.162 318.313 798.775 319.711C797.399 321.109 796.51 323.537 796.131 327.015L778.855 324.88C779.452 318.53 781.76 313.414 785.781 309.545C789.801 305.676 795.968 303.736 804.28 303.736C810.75 303.736 815.974 305.091 819.951 307.79C825.349 311.442 828.058 316.308 828.058 322.388C828.058 324.913 827.364 327.341 825.966 329.692C824.568 332.033 821.718 334.905 817.415 338.286C814.413 340.66 812.528 342.567 811.737 344.009C810.945 345.45 810.555 347.325 810.555 349.644L810.566 349.623ZM793.074 354.12H811.195V370.106H793.074V354.12Z" fill="#27170D"/>
                    <path d="M768.236 304.701C769.899 304.701 771.248 303.353 771.248 301.689C771.248 300.025 769.899 298.676 768.236 298.676C766.572 298.676 765.223 300.025 765.223 301.689C765.223 303.353 766.572 304.701 768.236 304.701Z" fill="#27170D"/>
                    <path d="M839.239 304.701C840.903 304.701 842.252 303.353 842.252 301.689C842.252 300.025 840.903 298.676 839.239 298.676C837.575 298.676 836.227 300.025 836.227 301.689C836.227 303.353 837.575 304.701 839.239 304.701Z" fill="#27170D"/>
                    <path d="M768.236 374.852C769.899 374.852 771.248 373.503 771.248 371.839C771.248 370.175 769.899 368.826 768.236 368.826C766.572 368.826 765.223 370.175 765.223 371.839C765.223 373.503 766.572 374.852 768.236 374.852Z" fill="#27170D"/>
                    <path d="M839.239 374.852C840.903 374.852 842.252 373.503 842.252 371.839C842.252 370.175 840.903 368.826 839.239 368.826C837.575 368.826 836.227 370.175 836.227 371.839C836.227 373.503 837.575 374.852 839.239 374.852Z" fill="#27170D"/>
                    <rect y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="23" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="23" y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="23" y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="115" y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="138" y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="115" y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="138" y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="115" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="138" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="115" y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="138" y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="181" y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="204" y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="181" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="204" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="181" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="204" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="181" y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="204" y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="204" y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="227" y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="273" y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="296" y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="227" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="250" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="273" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="227" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="250" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="273" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="181" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="204" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="361" y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="384" y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="361" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="384" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="361" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="384" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="361" y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="384" y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="361" y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="384" y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="361" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="384" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="407" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="430" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="407" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="430" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="407" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="430" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="453" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="476" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="453" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="476" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="453" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="476" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="361" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="384" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="476" y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="499" y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="476" y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="499" y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="476" y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="499" y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="476" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="499" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="542" y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="565" y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="542" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="565" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="542" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="565" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="542" y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="565" y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="542" y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="565" y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="542" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="565" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="588" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="611" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="588" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="611" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="588" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="611" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="634" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="657" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="634" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="657" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="634" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="657" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="542" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="565" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="657" y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="680" y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="657" y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="680" y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="657" y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="680" y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="657" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="680" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="722" y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="745" y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="745" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="722" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="745" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="722" y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="745" y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="722" y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="745" y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="860" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="745" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="768" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="791" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="768" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="791" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="814" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="837" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="837" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="814" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="837" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="722" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="745" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="837" y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="860" y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="837" y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="860" y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="837" y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="860" y="98" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="837" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="860" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="296" y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="319" y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="296" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="319" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="296" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="319" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="296" y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="319" y="121" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="296" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="319" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="128" y="350" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="144" y="350" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="128" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="144" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="128" y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="144" y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="144" y="286" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="160" y="286" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="192" y="286" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="208" y="286" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="160" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="192" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="160" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="192" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="176" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="176" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="128" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="144" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="208" y="350" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="224" y="350" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="208" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="224" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="208" y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="224" y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="128" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="144" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="208" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="224" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="208" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="224" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="368" y="350" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="384" y="350" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="368" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="384" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="368" y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="384" y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="384" y="286" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="400" y="286" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="432" y="286" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="448" y="286" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="400" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="432" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="400" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="432" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="416" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="416" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="368" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="384" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="448" y="350" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="464" y="350" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="448" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="464" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="448" y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="464" y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="368" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="384" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="448" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="464" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="448" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="464" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="449" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="456" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="449" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="456" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="449" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="456" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="456" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="463" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="477" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="484" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="463" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="477" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="463" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="477" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="470" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="470" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="449" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="456" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="389" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="396" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="389" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="396" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="389" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="396" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="396" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="396" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="389" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="389" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="389" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="396" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="311" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="318" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="311" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="318" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="325" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="332" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="297" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="304" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="325" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="332" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="297" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="304" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="311" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="318" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="318" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="318" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="311" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="311" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="311" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="318" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="311" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="318" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="742" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="749" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="742" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="749" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="756" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="763" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="728" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="735" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="756" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="763" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="728" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="735" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="742" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="749" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="742" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="749" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="749" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="749" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="742" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="742" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="742" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="749" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="795" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="802" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="795" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="802" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="809" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="816" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="781" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="788" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="795" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="802" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="795" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="802" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="802" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="802" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="795" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="795" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="795" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="802" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="424" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="431" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="424" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="431" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="424" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="431" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="431" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="431" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="424" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="424" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="424" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="424" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="431" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="410" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="417" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="389" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="396" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="403" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="431" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="237" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="244" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="237" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="244" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="237" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="244" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="244" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="244" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="237" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="237" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="237" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="244" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="184" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="191" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="191" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="198" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="177" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="184" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="191" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="198" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="191" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="205" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="212" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="212" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="205" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="184" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="212" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="219" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="219" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="212" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="177" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="184" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="177" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="184" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="272" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="279" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="272" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="279" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="272" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="279" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="279" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="279" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="272" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="272" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="272" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="279" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="237" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="244" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="272" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="265" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="279" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="251" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="258" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="484" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="491" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="484" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="491" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="484" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="491" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="449" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="456" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="484" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="491" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="484" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="491" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="608" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="615" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="608" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="615" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="608" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="615" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="615" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="622" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="636" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="643" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="622" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="636" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="622" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="636" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="629" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="629" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="608" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="615" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="548" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="555" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="548" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="555" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="548" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="555" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="548" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="555" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="583" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="590" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="548" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="555" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="583" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="590" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="583" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="590" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="548" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="555" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="583" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="562" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="576" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="569" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="562" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="576" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="569" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="583" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="576" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="590" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="569" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="576" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="583" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="576" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="548" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="555" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="668" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="675" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="668" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="675" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="668" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="675" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="668" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="675" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="703" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="710" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="668" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="675" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="703" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="710" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="703" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="710" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="668" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="675" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="703" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="682" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="696" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="682" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="696" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="689" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="689" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="703" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="668" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="675" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="643" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="650" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="643" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="650" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="643" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="650" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="608" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="615" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="643" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="650" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="643" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="650" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="834" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="841" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="848" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="841" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="834" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="841" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="834" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="841" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="869" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="876" y="7" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="848" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="841" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="862" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="869" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="855" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="855" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="834" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="841" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="869" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="876" y="35" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="869" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="862" y="42" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="869" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="876" y="14" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="834" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="841" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="869" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="876" y="21" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="869" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect x="876" y="28" width="7" height="7" fill="white" shapeRendering="crispEdges" />
                    <rect y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="23" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="23" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="46" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="69" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="92" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="115" y="213" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="46" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="69" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="92" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="115" y="75" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="46" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="69" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="92" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="115" y="144" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="23" y="167" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect x="23" y="190" width="23" height="23" fill="#E0951E" shapeRendering="crispEdges" />
                    <rect y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="16" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect y="286" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="16" y="286" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="16" y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="32" y="286" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="32" y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="48" y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="48" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="64" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="64" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="16" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="16" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect y="350" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="16" y="350" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="288" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="304" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="256" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="272" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="320" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="336" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="288" y="286" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="304" y="286" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="288" y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="304" y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="288" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="304" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="288" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="304" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="288" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="304" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="288" y="350" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="304" y="350" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="496" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="512" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="496" y="286" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="512" y="286" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="496" y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="512" y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="496" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="512" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="528" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="544" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="560" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="576" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="496" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="512" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="496" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="512" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="496" y="350" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="512" y="350" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="608" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="624" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="608" y="286" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="624" y="286" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="608" y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="624" y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="608" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="624" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="608" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="624" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="640" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="656" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="672" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="688" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="640" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="656" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="672" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="688" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="640" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="656" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="672" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="688" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="704" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="704" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="608" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="624" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="608" y="350" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="624" y="350" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="80" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="96" y="270" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="80" y="286" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="96" y="286" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="80" y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="96" y="302" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="16" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="80" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="96" y="318" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="80" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="96" y="366" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="80" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="96" y="334" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="80" y="350" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <rect x="96" y="350" width="16" height="16" fill="#D3121B" shapeRendering="crispEdges" />
                    <g ref={babboRef} id="santa" clipPath="url(#clip1_383_3044)">
                    <path d="M839.417 187.21C830.619 193.216 819.488 176.317 799.946 176.345C781.053 176.372 770.697 192.198 761.808 186.175C758.503 183.931 756.432 179.37 756.252 175.372C756.027 170.503 758.629 166.923 761.088 163.634C768.562 153.668 779.189 150.17 782.908 148.998C789.581 146.9 794.975 146.763 799.946 146.645C805.746 146.5 811.825 146.354 819.245 148.789C822.82 149.961 829.673 152.305 835.815 158.656C839.264 162.226 845.1 168.259 844.46 176.417C844.361 177.635 843.848 184.194 839.417 187.219V187.21Z" fill="white"/>
                    <path d="M763.251 194.996C762.738 189.39 762.224 183.785 761.711 178.17C762.945 173.864 765.772 166.777 772.418 161.345C779.668 155.412 787.611 154.594 794.653 153.867C803.262 152.977 810.124 154.267 813.897 155.221C820.985 156.993 827.649 158.664 832.836 164.67C837.879 170.502 838.879 177.362 839.113 180.769C838.924 183.385 838.617 186.983 838.086 191.253C837.744 194.015 836.618 203.091 834.691 210.777C833.106 217.082 829.909 226.776 822.858 238.187C823.074 238.577 824.353 241.067 823.272 243.583C822.903 244.446 822.363 245.055 821.93 245.455C815.654 245.319 809.377 245.182 803.091 245.037C802.821 244.065 802.542 243.102 802.271 242.13C802.785 240.603 803.298 239.086 803.811 237.56C803.19 226.83 802.578 216.101 801.956 205.371C801.92 204.699 801.74 203.3 801.029 203.091C800.488 202.927 799.831 203.518 799.381 204.027C796.292 227.748 796.688 235.588 797.94 237.669C798.156 238.023 799.372 239.84 799.075 242.03C798.894 243.365 798.21 244.365 797.733 244.937C791.555 245.037 785.377 245.146 779.209 245.246C778.803 244.964 777.894 244.237 777.461 242.966C776.642 240.567 778.263 238.45 778.389 238.296C774.292 230.946 769.996 221.634 766.754 210.468C765.16 204.962 764.043 199.775 763.251 194.996Z" fill="#D3121B"/>
                    <path d="M779.063 245.256C785.322 245.238 791.581 245.228 797.84 245.21C798.182 244.729 798.992 243.448 799.046 241.622C799.091 240.068 798.56 238.896 798.281 238.369C791.617 238.478 784.962 238.587 778.298 238.687C778.091 238.996 777.145 240.495 777.514 242.467C777.803 244.002 778.73 244.938 779.063 245.247V245.256Z" fill="white"/>
                    <path d="M803.54 244.801C809.799 244.782 816.057 244.773 822.316 244.755C822.658 244.274 823.469 242.993 823.523 241.167C823.568 239.613 823.037 238.441 822.757 237.914C816.093 238.023 809.438 238.132 802.774 238.232C802.567 238.541 801.622 240.04 801.991 242.011C802.279 243.547 803.207 244.483 803.54 244.792V244.801Z" fill="white"/>
                    <path d="M824.271 206.072C819.832 208.715 813.717 209.515 808.557 208.116C802.928 206.589 800.83 203.092 800.461 202.438C800.128 202.91 797.021 207.125 790.078 207.979C785.998 208.479 782.711 207.562 781.441 207.144" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M778.197 238.213C777.917 238.713 777.26 240.03 777.377 241.811C777.494 243.692 778.395 244.964 778.746 245.409C785.149 245.318 791.552 245.227 797.964 245.136C798.27 244.7 799.035 243.51 799.062 241.811C799.098 239.721 798 238.304 797.693 237.932" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M822.937 238.213C823.216 238.713 823.873 240.03 823.756 241.811C823.639 243.692 822.739 244.964 822.387 245.409C815.985 245.318 809.582 245.227 803.17 245.136C802.864 244.7 802.098 243.51 802.071 241.811C802.035 239.721 803.134 238.304 803.44 237.932" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M798.407 251.306C798.65 252.351 798.848 254.014 798.326 256.13C796.273 251.951 791.968 249.371 787.393 249.562C782.99 249.744 779.036 252.469 777.226 256.576C777.127 256.031 776.091 249.716 780.594 245.365C783.377 242.666 786.718 242.239 787.853 242.148C793.238 243.429 797.371 246.882 798.407 251.315V251.306Z" fill="#371C14"/>
                    <path d="M797.577 260.154C797.046 262.017 795.875 263.143 795.362 263.579C795.605 264.025 797.046 266.768 795.875 269.339C794.479 272.428 790.481 272.728 788.977 272.846C788.455 272.883 782.997 273.228 781.079 270.094C780.26 268.758 780.755 267.886 779.791 264.097C779.413 262.598 778.999 261.408 778.711 260.645C778.449 259.882 777.549 257.011 778.945 254.258C781.043 250.133 786.401 250.061 787.356 250.052C791.624 249.997 796.442 252.459 797.55 256.202C798.135 258.183 797.577 260.145 797.577 260.145V260.154Z" fill="#150D0B"/>
                    <path d="M822.901 260.154C822.37 262.017 821.199 263.143 820.686 263.579C820.929 264.025 822.37 266.768 821.199 269.339C819.803 272.428 815.805 272.728 814.301 272.846C813.779 272.883 808.321 273.228 806.403 270.094C805.584 268.758 806.079 267.886 805.116 264.097C804.737 262.598 804.323 261.408 804.035 260.645C803.774 259.882 802.873 257.011 804.269 254.258C806.367 250.133 811.726 250.061 812.68 250.052C816.949 249.997 821.767 252.459 822.874 256.202C823.46 258.183 822.901 260.145 822.901 260.145V260.154Z" fill="#150D0B"/>
                    <path d="M823.926 251.306C824.404 253.032 824.377 254.659 824.161 256.031C821.963 251.833 817.551 249.308 812.913 249.562C808.536 249.807 804.619 252.515 802.746 256.576C802.647 256.031 801.611 249.716 806.114 245.365C808.896 242.666 812.237 242.239 813.372 242.148C814.047 242.321 822.053 244.529 823.926 251.315V251.306Z" fill="#371C14"/>
                    <path d="M802.071 204.981C802.53 215.965 802.99 226.949 803.44 237.933H823.207C827.629 229.82 832.618 218.636 835.833 204.699C838.021 195.224 838.885 186.656 839.129 179.497L839.111 179.288C839.111 164.725 821.838 152.914 800.54 152.914C779.242 152.914 761.961 164.734 761.961 179.297C761.961 179.325 761.961 179.352 761.961 179.388L761.997 179.506C762.231 186.656 763.105 195.233 765.293 204.708C768.508 218.636 773.506 229.829 777.919 237.942H797.686C798.145 226.958 798.604 215.974 799.054 204.99" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M794.353 249.58C794.353 250.298 794.254 250.988 794.083 251.642C792.363 250.552 790.156 249.889 787.761 249.889C785.365 249.889 783.366 250.479 781.682 251.488C781.538 250.879 781.457 250.243 781.457 249.571C781.457 245.564 784.348 242.303 787.905 242.303C791.462 242.303 794.362 245.555 794.362 249.571L794.353 249.58Z" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M796.407 267.142C796.407 270.176 792.75 272.629 788.239 272.629C783.727 272.629 780.071 270.176 780.071 267.142C780.071 265.925 780.656 264.798 781.656 263.899C779.269 262.472 777.738 260.237 777.738 257.712C777.738 255.186 779.287 252.924 781.674 251.497C783.358 250.489 785.474 249.898 787.752 249.898C790.031 249.898 792.354 250.553 794.074 251.652C796.335 253.087 797.775 255.268 797.775 257.721C797.775 260.174 796.47 262.136 794.398 263.553C795.641 264.526 796.398 265.77 796.398 267.151L796.407 267.142Z" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M783.512 243.855C782.936 244.046 779.352 245.282 777.614 249.425C775.398 254.703 778.289 259.7 778.433 259.945L778.415 259.982C778.839 260.799 779.325 261.935 779.667 263.343C780.072 265.015 780.135 266.477 780.117 267.522" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M792.148 243.855C792.725 244.046 796.309 245.282 798.047 249.425C800.262 254.703 797.372 259.7 797.228 259.945L797.327 259.809C797.056 260.39 796.786 261.09 796.588 261.917C796.066 264.061 796.246 265.923 796.453 267.059" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M780.559 256.929C780.73 256.483 780.982 256.029 781.315 256.002C781.837 255.957 782.09 257.029 782.621 257.01C783.224 256.983 783.359 255.593 783.99 255.539C784.485 255.502 784.593 256.338 785.223 256.465C786.097 256.638 786.61 255.193 787.421 255.384C788.078 255.539 788.231 256.62 788.654 256.547C789.087 256.474 789.042 255.312 789.546 255.157C790.095 254.984 790.537 256.202 791.194 256.084C791.806 255.975 791.878 254.839 792.428 254.766C792.815 254.721 793.202 255.248 793.526 255.848" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M783.242 253.685C783.395 253.358 783.656 252.931 784.062 252.831C784.539 252.722 784.746 253.195 785.295 253.14C785.962 253.077 786.061 252.368 786.664 252.368C787.178 252.368 787.268 252.877 787.763 252.831C788.294 252.777 788.465 252.15 788.862 252.214C789.024 252.241 789.258 252.386 789.483 252.986" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M781.457 260.418C781.736 260.109 782.105 259.8 782.484 259.872C782.925 259.963 783.06 260.527 783.375 260.49C783.78 260.436 783.816 259.464 784.195 259.409C784.627 259.345 784.906 260.527 785.428 260.49C785.789 260.472 785.807 259.891 786.32 259.718C786.806 259.545 786.986 260 787.554 259.954C788.373 259.882 788.544 258.891 789.202 258.946C789.715 258.991 789.76 259.618 790.3 259.645C790.841 259.673 791.012 259.055 791.669 259.027C791.903 259.018 791.876 259.109 792.561 259.336C793.245 259.564 793.596 259.682 793.93 259.573C794.092 259.518 794.398 259.373 794.686 258.873" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M783.582 263.898C783.951 263.325 784.393 262.789 784.753 262.889C785.14 262.998 785.167 263.78 785.509 263.816C785.914 263.862 786.068 262.817 786.608 262.735C787.202 262.644 787.517 263.816 788.121 263.743C788.67 263.671 788.796 262.653 789.291 262.662C789.697 262.671 789.805 263.371 790.255 263.435C790.651 263.498 791.048 263.007 791.354 262.508" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M782.07 267.451C782.331 266.86 782.647 266.333 782.962 266.37C783.439 266.415 783.61 267.705 783.988 267.687C784.349 267.669 784.412 266.497 784.808 266.452C785.231 266.397 785.474 267.633 785.979 267.614C786.447 267.596 786.654 266.479 787.005 266.533C787.348 266.579 787.338 267.624 787.69 267.696C788.14 267.787 788.527 266.188 789.131 266.224C789.617 266.252 789.698 267.324 790.229 267.387C790.815 267.451 791.085 266.179 791.877 266.07C792.328 266.006 792.751 266.361 793.048 266.688" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M785.914 270.62C786.346 270.248 786.905 269.912 787.427 270.075C787.94 270.239 788.039 270.775 788.454 270.775C788.994 270.775 789.147 269.866 789.759 269.766C790.156 269.703 790.525 270.012 790.786 270.311" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M820.154 249.58C820.154 250.298 820.055 250.988 819.883 251.642C818.163 250.552 815.957 249.889 813.562 249.889C811.166 249.889 809.167 250.479 807.483 251.488C807.339 250.879 807.258 250.243 807.258 249.571C807.258 245.564 810.149 242.303 813.706 242.303C817.263 242.303 820.163 245.555 820.163 249.571L820.154 249.58Z" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M822.207 267.142C822.207 270.176 818.551 272.629 814.039 272.629C809.528 272.629 805.871 270.176 805.871 267.142C805.871 265.925 806.457 264.798 807.456 263.899C805.07 262.472 803.539 260.237 803.539 257.712C803.539 255.186 805.088 252.924 807.474 251.497C809.158 250.489 811.275 249.898 813.553 249.898C815.831 249.898 818.155 250.553 819.875 251.652C822.135 253.087 823.576 255.268 823.576 257.721C823.576 260.174 822.27 262.136 820.199 263.553C821.442 264.526 822.198 265.77 822.198 267.151L822.207 267.142Z" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M809.313 243.855C808.737 244.046 805.153 245.282 803.415 249.425C801.199 254.703 804.09 259.7 804.234 259.945L804.216 259.982C804.639 260.799 805.126 261.935 805.468 263.343C805.873 265.015 805.936 266.477 805.918 267.522" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M817.949 243.855C818.526 244.046 822.11 245.282 823.848 249.425C826.063 254.703 823.172 259.7 823.028 259.945L823.127 259.809C822.857 260.39 822.587 261.09 822.389 261.917C821.867 264.061 822.047 265.923 822.254 267.059" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M806.359 256.929C806.53 256.483 806.783 256.029 807.116 256.002C807.638 255.957 807.89 257.029 808.422 257.01C809.025 256.983 809.16 255.593 809.79 255.539C810.286 255.502 810.394 256.338 811.024 256.465C811.898 256.638 812.411 255.193 813.222 255.384C813.879 255.539 814.032 256.62 814.455 256.547C814.888 256.474 814.843 255.312 815.347 255.157C815.896 254.984 816.337 256.202 816.995 256.084C817.607 255.975 817.679 254.839 818.229 254.766C818.616 254.721 819.003 255.248 819.327 255.848" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M809.031 253.685C809.184 253.358 809.446 252.931 809.851 252.831C810.328 252.722 810.535 253.195 811.084 253.14C811.751 253.077 811.85 252.368 812.453 252.368C812.967 252.368 813.057 252.877 813.552 252.831C814.083 252.777 814.254 252.15 814.651 252.214C814.813 252.241 815.047 252.386 815.272 252.986" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M807.25 260.418C807.529 260.109 807.898 259.8 808.277 259.872C808.718 259.963 808.853 260.527 809.168 260.49C809.573 260.436 809.609 259.464 809.988 259.409C810.42 259.345 810.699 260.527 811.221 260.49C811.582 260.472 811.6 259.891 812.113 259.718C812.599 259.545 812.779 260 813.347 259.954C814.166 259.882 814.337 258.891 814.995 258.946C815.508 258.991 815.553 259.618 816.093 259.645C816.634 259.673 816.805 259.055 817.462 259.027C817.696 259.018 817.669 259.109 818.354 259.336C819.038 259.564 819.389 259.682 819.723 259.573C819.885 259.518 820.191 259.373 820.479 258.873" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M809.375 263.898C809.744 263.325 810.185 262.789 810.546 262.889C810.933 262.998 810.96 263.78 811.302 263.816C811.707 263.862 811.861 262.817 812.401 262.735C812.995 262.644 813.31 263.816 813.914 263.743C814.463 263.671 814.589 262.653 815.084 262.662C815.49 262.671 815.598 263.371 816.048 263.435C816.444 263.498 816.841 263.007 817.147 262.508" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M807.871 267.451C808.132 266.86 808.447 266.333 808.763 266.37C809.24 266.415 809.411 267.705 809.789 267.687C810.149 267.669 810.213 266.497 810.609 266.452C811.032 266.397 811.275 267.633 811.779 267.614C812.248 267.596 812.455 266.479 812.806 266.533C813.148 266.579 813.139 267.624 813.49 267.696C813.941 267.787 814.328 266.188 814.931 266.224C815.418 266.252 815.499 267.324 816.03 267.387C816.615 267.451 816.886 266.179 817.678 266.07C818.128 266.006 818.552 266.361 818.849 266.688" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M811.707 270.62C812.139 270.248 812.698 269.912 813.22 270.075C813.733 270.239 813.832 270.775 814.247 270.775C814.787 270.775 814.94 269.866 815.552 269.766C815.949 269.703 816.318 270.012 816.579 270.311" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    <path d="M838.671 187.973C840.31 186.456 843.561 182.995 844.434 177.798C845.596 170.848 841.75 165.306 839.904 162.635C828.837 146.654 804.135 146.363 800.65 146.363C797.867 146.363 772.985 146.727 761.395 162.698C759.369 165.488 755.307 171.084 756.595 177.861C757.423 182.25 760.143 185.239 761.746 186.719" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" stroke="#1D1D1B"/>
                    </g>
                    <defs>
                    <clipPath id="clip0_383_3044">
                    <rect width="45.69" height="99.09" fill="white" transform="translate(237 134)"/>
                    </clipPath>
                    <clipPath id="clip1_383_3044">
                    <rect width="91" height="129" fill="white" transform="translate(755 145)"/>
                    </clipPath>
                    </defs>
    </svg>
);

const ForwardRef = forwardRef(SvgLogo);
export default ForwardRef;