import { useEffect, useId, useRef } from 'react';

/**
 * Turns the bird's pupil toward the pointer by a few pixels. Responds directly
 * to the visitor's cursor rather than running an idle loop.
 */
function useWatchingEye() {
    const svgRef = useRef<SVGSVGElement>(null);
    const pupilRef = useRef<SVGCircleElement>(null);

    useEffect(() => {
        const svg = svgRef.current;
        const pupil = pupilRef.current;

        if (!svg || !pupil) {
            return;
        }

        let frame = 0;

        const look = (event: PointerEvent) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const matrix = svg.getScreenCTM();
                if (!matrix) {
                    return;
                }

                const eye = new DOMPoint(102, 100).matrixTransform(matrix);
                const dx = event.clientX - eye.x;
                const dy = event.clientY - eye.y;
                const distance = Math.hypot(dx, dy) || 1;
                const reach = Math.min(5.5, distance / Math.max(matrix.a, 0.25) / 14);

                pupil.setAttribute('transform', `translate(${(dx / distance) * reach} ${(dy / distance) * reach})`);
            });
        };

        window.addEventListener('pointermove', look, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', look);
        };
    }, []);

    return { svgRef, pupilRef };
}

/**
 * The CueCan bird perched on a ledge, blinking occasionally and tracking the
 * pointer with its eye. Supports dark optical stages and daylight paper.
 */
export function PerchedBird({
    tone = 'dark',
    className = 'w-[78px] sm:w-[92px]',
}: {
    tone?: 'dark' | 'light';
    className?: string;
}) {
    const clipId = useId();
    const { svgRef, pupilRef } = useWatchingEye();
    const body = tone === 'dark' ? '#F5F7FC' : '#162456';
    const eyeBg = tone === 'dark' ? '#0B1226' : '#FFFFFF';
    const pupilColor = tone === 'dark' ? '#F5F7FC' : '#0E172E';
    const leg = tone === 'dark' ? '#A7B4CF' : '#162456';

    return (
        <svg
            ref={svgRef}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="40 44 196 204"
            role="img"
            aria-label="The CueCan bird perched on the viewfinder frame"
            className={`block h-auto ${className}`}
        >
            <g stroke={leg} strokeWidth="8" strokeLinecap="round" fill="none">
                <path d="M110 192 L106 238" />
                <path d="M140 178 L142 238" />
            </g>
            <g stroke="#E77539" strokeWidth="8" strokeLinecap="round">
                <path d="M96 240 H116" />
                <path d="M134 240 H154" />
            </g>
            <path
                d="M50.0 84.0A34 34 0 0 1 99.7 53.9L204.5 108.5A22 22 0 0 1 204.5 147.5L99.7 202.1A34 34 0 0 1 50.0 172.0Z"
                fill={body}
            />
            <path d="M156 83.2L204.5 108.5A22 22 0 0 1 204.5 147.5L140 181.1Q110 128.0 156 83.2Z" fill="#E77539" />
            <clipPath id={clipId}>
                <circle cx="102" cy="100" r="16" />
            </clipPath>
            <circle cx="102" cy="100" r="16" fill={eyeBg} />
            <circle ref={pupilRef} cx="102" cy="100" r="7.5" fill={pupilColor} />
            <rect className="cc-lid" x="84" y="82" width="36" height="36" fill={body} clipPath={`url(#${clipId})`} />
        </svg>
    );
}

/**
 * The Field Guide naturalist bird: wearing a pith helmet, standing cleanly on
 * a baseline rule with its field notebook while watching a tiny CueCan fly past.
 */
export function NaturalistBird({ className = 'w-[240px] sm:w-[290px]' }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="36 46 396 276"
            role="img"
            aria-label="The CueCan bird in a pith helmet with a field notebook, watching a small bird fly past"
            className={`block h-auto ${className}`}
        >
            {/* Flying mini CueCan + dashed sighting arc */}
            <g className="cc-nat-fly">
                <g transform="translate(384 90) scale(0.24) translate(-133 -128)">
                    <path
                        d="M50.0 84.0A34 34 0 0 1 99.7 53.9L204.5 108.5A22 22 0 0 1 204.5 147.5L99.7 202.1A34 34 0 0 1 50.0 172.0ZM86 100a16 16 0 1 0 32 0a16 16 0 1 0 -32 0Z"
                        fill="#0E172E"
                        fillRule="evenodd"
                    />
                    <path
                        d="M156 83.2L204.5 108.5A22 22 0 0 1 204.5 147.5L140 181.1Q110 128.0 156 83.2Z"
                        fill="#E77539"
                    />
                </g>
                <path d="M328 86 h18 M332 98 h12" stroke="#9AA6BC" strokeWidth="3" strokeLinecap="round" />
            </g>

            <path
                className="cc-nat-dash"
                d="M210 152 Q 288 96 356 90"
                fill="none"
                stroke="#E77539"
                strokeWidth="2.5"
                strokeDasharray="4 8"
                strokeLinecap="round"
            />

            {/* Main naturalist bird standing on y = 318 baseline */}
            <g transform="translate(36 96) scale(0.92)">
                <g stroke="#0E172E" strokeWidth="8" strokeLinecap="round" fill="none">
                    <path d="M110 192 L106 238" />
                    <path d="M140 178 L142 238" />
                </g>
                <g stroke="#E77539" strokeWidth="8" strokeLinecap="round">
                    <path d="M96 240 H116" />
                    <path d="M134 240 H154" />
                </g>
                <path
                    d="M50.0 84.0A34 34 0 0 1 99.7 53.9L204.5 108.5A22 22 0 0 1 204.5 147.5L99.7 202.1A34 34 0 0 1 50.0 172.0Z"
                    fill="#162456"
                />
                <path d="M156 83.2L204.5 108.5A22 22 0 0 1 204.5 147.5L140 181.1Q110 128.0 156 83.2Z" fill="#E77539" />
                <clipPath id="cc-nat-eye">
                    <circle cx="102" cy="100" r="16" />
                </clipPath>
                <circle cx="102" cy="100" r="16" fill="#FFFFFF" />
                <circle cx="107" cy="94" r="7.5" fill="#0E172E" />
                <rect
                    className="cc-lid"
                    x="84"
                    y="82"
                    width="36"
                    height="36"
                    fill="#162456"
                    clipPath="url(#cc-nat-eye)"
                />
                {/* Pith helmet */}
                <g transform="translate(0 -12)">
                    <ellipse cx="96" cy="66" rx="58" ry="11" fill="#E9DFC9" stroke="#AE986E" strokeWidth="3" />
                    <path
                        d="M58 64 C 60 26, 132 26, 134 64 Z"
                        fill="#E9DFC9"
                        stroke="#AE986E"
                        strokeWidth="3"
                        strokeLinejoin="round"
                    />
                    <path d="M60 58 C 82 64, 110 64, 132 58" fill="none" stroke="#AE986E" strokeWidth="7" />
                </g>
            </g>

            {/* Field notebook resting beside the bird */}
            <g transform="translate(268 264) rotate(-5)">
                <rect width="84" height="54" rx="4" fill="#FFFFFF" stroke="#162456" strokeWidth="3" />
                <rect x="-6" y="-2" width="10" height="58" rx="3" fill="#E77539" />
                <path d="M16 22 H68" stroke="#D5DDE8" strokeWidth="3" strokeLinecap="round" />
                <path d="M16 31 H52" stroke="#D5DDE8" strokeWidth="3" strokeLinecap="round" />
                <path d="M16 40 H64" stroke="#D5DDE8" strokeWidth="3" strokeLinecap="round" />
                <text
                    x="46"
                    y="13"
                    textAnchor="middle"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontSize="7.5"
                    fontWeight="700"
                    letterSpacing="1"
                    fill="#46536E"
                >
                    NO. 1
                </text>
            </g>
        </svg>
    );
}

/**
 * Bespoke Field Guide reader bird: wearing thin reading spectacles, perched
 * beside an open field manual with a vermilion bookmark ribbon.
 */
export function ReaderBird({ className = 'w-[168px]' }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="12 28 244 196"
            role="img"
            aria-label="The CueCan bird in reading glasses beside an open field guide"
            className={`block h-auto ${className}`}
        >
            {/* Open field manual resting on the baseline */}
            <g transform="translate(128 148)">
                <path
                    d="M4 58 Q 34 48 60 56 Q 86 48 116 58 L 116 14 Q 86 4 60 12 Q 34 4 4 14 Z"
                    fill="#FFFFFF"
                    stroke="#162456"
                    strokeWidth="3"
                    strokeLinejoin="round"
                />
                <path d="M60 12 V56" stroke="#162456" strokeWidth="2.5" />
                <path d="M16 25 H48 M16 34 H44 M16 43 H48" stroke="#D5DDE8" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M72 25 H104 M72 34 H98 M72 43 H102" stroke="#D5DDE8" strokeWidth="2.5" strokeLinecap="round" />
                {/* Vermilion bookmark ribbon */}
                <path d="M84 8 V28 L90 23 L96 28 V8 Z" fill="#E77539" />
            </g>

            {/* CueCan bird with reading spectacles */}
            <g transform="translate(0 38) scale(0.72)">
                <g stroke="#162456" strokeWidth="8.5" strokeLinecap="round" fill="none">
                    <path d="M110 192 L106 234" />
                    <path d="M140 178 L142 234" />
                </g>
                <g stroke="#E77539" strokeWidth="8.5" strokeLinecap="round">
                    <path d="M96 236 H116" />
                    <path d="M134 236 H154" />
                </g>
                <path
                    d="M50.0 84.0A34 34 0 0 1 99.7 53.9L204.5 108.5A22 22 0 0 1 204.5 147.5L99.7 202.1A34 34 0 0 1 50.0 172.0Z"
                    fill="#162456"
                />
                <path d="M156 83.2L204.5 108.5A22 22 0 0 1 204.5 147.5L140 181.1Q110 128.0 156 83.2Z" fill="#E77539" />
                <clipPath id="cc-reader-eye">
                    <circle cx="102" cy="100" r="16" />
                </clipPath>
                <circle cx="102" cy="100" r="16" fill="#FFFFFF" />
                <circle cx="108" cy="104" r="7.2" fill="#0E172E" />
                <rect
                    className="cc-lid"
                    x="84"
                    y="82"
                    width="36"
                    height="36"
                    fill="#162456"
                    clipPath="url(#cc-reader-eye)"
                />
                {/* Round reading spectacle rim & temple arm */}
                <circle cx="102" cy="100" r="21" fill="none" stroke="#E77539" strokeWidth="4.5" />
                <path d="M81 98 L56 90" stroke="#E77539" strokeWidth="4" strokeLinecap="round" />
            </g>
        </svg>
    );
}

/**
 * The CueCan bird beside a film clapperboard slate, cleanly styled without
 * floating grey backdrop blobs so it sits natively on crisp white surfaces.
 */
export function SlateBird({ className = 'w-full max-w-[300px]' }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="36 62 418 262"
            role="img"
            aria-label="The CueCan bird smiling beside a film clapperboard slate for scene one, take one"
            className={`block h-auto ${className}`}
        >
            {/* Clapperboard slate */}
            <g transform="translate(242 138)">
                <rect x="0" y="26" width="200" height="150" rx="8" fill="#0E172E" />
                <clipPath id="cc-slate-bar-a">
                    <rect x="0" y="0" width="200" height="26" rx="4" />
                </clipPath>
                <rect x="0" y="0" width="200" height="26" rx="4" fill="#FFFFFF" stroke="#0E172E" strokeWidth="3" />
                <g clipPath="url(#cc-slate-bar-a)">
                    <path d="M-32 26 L-16 0 H0 L-16 26 Z" fill="#0E172E" />
                    <path d="M0 26 L16 0 H32 L16 26 Z" fill="#0E172E" />
                    <path d="M32 26 L48 0 H64 L48 26 Z" fill="#0E172E" />
                    <path d="M64 26 L80 0 H96 L80 26 Z" fill="#0E172E" />
                    <path d="M96 26 L112 0 H128 L112 26 Z" fill="#0E172E" />
                    <path d="M128 26 L144 0 H160 L144 26 Z" fill="#0E172E" />
                    <path d="M160 26 L176 0 H192 L176 26 Z" fill="#0E172E" />
                    <path d="M192 26 L208 0 H224 L208 26 Z" fill="#0E172E" />
                </g>
                <g transform="rotate(-22 6 2)">
                    <clipPath id="cc-slate-bar-b">
                        <rect x="0" y="-26" width="200" height="26" rx="4" />
                    </clipPath>
                    <rect
                        x="0"
                        y="-26"
                        width="200"
                        height="26"
                        rx="4"
                        fill="#FFFFFF"
                        stroke="#0E172E"
                        strokeWidth="3"
                    />
                    <g clipPath="url(#cc-slate-bar-b)">
                        <path d="M-32 0 L-16 -26 H0 L-16 0 Z" fill="#0E172E" />
                        <path d="M0 0 L16 -26 H32 L16 0 Z" fill="#0E172E" />
                        <path d="M32 0 L48 -26 H64 L48 0 Z" fill="#0E172E" />
                        <path d="M64 0 L80 -26 H96 L80 0 Z" fill="#0E172E" />
                        <path d="M96 0 L112 -26 H128 L112 0 Z" fill="#0E172E" />
                        <path d="M128 0 L144 -26 H160 L144 0 Z" fill="#0E172E" />
                        <path d="M160 0 L176 -26 H192 L176 0 Z" fill="#0E172E" />
                        <path d="M192 0 L208 -26 H224 L208 0 Z" fill="#0E172E" />
                    </g>
                </g>
                <circle cx="7" cy="2" r="5" fill="#A7B4CF" stroke="#0E172E" strokeWidth="2" />
                <path d="M14 92 H186 M100 40 V82" stroke="#24335A" strokeWidth="2" />
                <text
                    x="16"
                    y="48"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontSize="9"
                    letterSpacing="1.5"
                    fill="#A7B4CF"
                >
                    SCENE
                </text>
                <text
                    x="16"
                    y="78"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontWeight="600"
                    fontSize="28"
                    fill="#F5F7FC"
                >
                    01
                </text>
                <text
                    x="112"
                    y="48"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontSize="9"
                    letterSpacing="1.5"
                    fill="#A7B4CF"
                >
                    TAKE
                </text>
                <text
                    x="112"
                    y="78"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontWeight="600"
                    fontSize="28"
                    fill="#E77539"
                >
                    1
                </text>
                <text
                    x="16"
                    y="114"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontSize="9"
                    letterSpacing="1.5"
                    fill="#A7B4CF"
                >
                    FRAME
                </text>
                <text
                    x="16"
                    y="132"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontWeight="600"
                    fontSize="12"
                    fill="#F5F7FC"
                >
                    16:9 + 9:16
                </text>
                <text
                    x="16"
                    y="152"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontSize="9"
                    letterSpacing="1.5"
                    fill="#A7B4CF"
                >
                    STATUS
                </text>
                <text
                    x="16"
                    y="168"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontWeight="600"
                    fontSize="12"
                    fill="#E77539"
                >
                    READY
                </text>
            </g>

            {/* Happy CueCan bird */}
            <g transform="translate(46 96) scale(0.9)">
                <g stroke="#162456" strokeWidth="8" strokeLinecap="round" fill="none">
                    <path d="M110 192 L106 238" />
                    <path d="M140 178 L142 238" />
                </g>
                <g stroke="#E77539" strokeWidth="8" strokeLinecap="round">
                    <path d="M96 240 H116" />
                    <path d="M134 240 H154" />
                </g>
                <path
                    d="M50.0 84.0A34 34 0 0 1 99.7 53.9L204.5 108.5A22 22 0 0 1 204.5 147.5L99.7 202.1A34 34 0 0 1 50.0 172.0Z"
                    fill="#162456"
                />
                <path d="M156 83.2L204.5 108.5A22 22 0 0 1 204.5 147.5L140 181.1Q110 128.0 156 83.2Z" fill="#E77539" />
                <path
                    d="M90 106 Q102 92 114 106"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                />
            </g>

            {/* Three subtle vermilion sparkles */}
            <path
                className="cc-sparkle"
                transform="translate(224 80)"
                d="M0 -8 L2.2 -2.2 L8 0 L2.2 2.2 L0 8 L-2.2 2.2 L-8 0 L-2.2 -2.2 Z"
                fill="#E77539"
            />
            <path
                className="cc-sparkle cc-sparkle-delay"
                transform="translate(206 122)"
                d="M0 -6.5 L1.8 -1.8 L6.5 0 L1.8 1.8 L0 6.5 L-1.8 1.8 L-6.5 0 L-1.8 -1.8 Z"
                fill="#E77539"
            />
        </svg>
    );
}
