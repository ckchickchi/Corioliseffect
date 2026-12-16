import { ExternalLink, Maximize2, Minimize2, Monitor, SlidersHorizontal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { RightMediaConfig } from '../types/lesson';

type EmbedScaleMode = 'fit-16-9' | 'fill';

interface RightMediaStageProps {
  media: RightMediaConfig;
  isExpanded: boolean;
  onToggleExpand: () => void;
}

export function RightMediaStage({
  media,
  isExpanded,
  onToggleExpand,
}: RightMediaStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scaleMode, setScaleMode] = useState<EmbedScaleMode>('fit-16-9');
  const [containerSize, setContainerSize] = useState({ width: 800, height: 500 });
  const [iframeLoadedUrl, setIframeLoadedUrl] = useState<string | null>(null);
  const [selectedLatitude, setSelectedLatitude] = useState<'pole' | 'taiwan' | 'equator'>('taiwan');

  const baseWidth = media.preferredWidth ?? 1280;
  const baseHeight = media.preferredHeight ?? 720;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      setContainerSize({ width: rect.width, height: rect.height });
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, [isExpanded, media.type]);

  // Calculate uniform scale factor so full-screen webpages fit cleanly inside right half
  const padding = 24;
  const availW = Math.max(containerSize.width - padding, 240);
  const availH = Math.max(containerSize.height - padding, 180);
  const scaleFactor = Math.min(availW / baseWidth, availH / baseHeight, 1.35);

  const isLoading = Boolean(media.url && iframeLoadedUrl !== media.url);

  const latitudeInfo = {
    pole: {
      label: '北極點（90° N）',
      angle: '0°（地平面垂直自轉軸）',
      effect: '100% 等同平面旋轉圓盤',
      formula: 'ω_eff = ω · sin(90°) = 1.00 ω',
    },
    taiwan: {
      label: '中低緯度（23.5° N）',
      angle: '66.5°（傾斜切平面）',
      effect: '僅自轉垂直分量產生水平偏轉',
      formula: 'ω_eff = ω · sin(23.5°) ≈ 0.40 ω',
    },
    equator: {
      label: '赤道（0°）',
      angle: '90°（地平面平行自轉軸）',
      effect: '水平面無旋轉分量，幾無水平科氏偏轉',
      formula: 'ω_eff = ω · sin(0°) = 0',
    },
  }[selectedLatitude];

  return (
    <section className="flex h-full flex-col bg-slate-900 text-slate-100">
      {/* Workspace Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-950/70 px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <h2 className="truncate text-sm font-semibold text-white">{media.title}</h2>
          <p className="truncate text-xs text-slate-400">{media.subtitle}</p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {/* Scale mode switcher for embedded full-screen simulation webpages */}
          {media.type === 'webpage' && (
            <div
              className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
              role="group"
              aria-label="右側模擬器顯示比例"
            >
              <button
                type="button"
                onClick={() => setScaleMode('fit-16-9')}
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  scaleMode === 'fit-16-9'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                <span>等比例 16:9</span>
              </button>
              <button
                type="button"
                onClick={() => setScaleMode('fill')}
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  scaleMode === 'fill'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>填滿視窗</span>
              </button>
            </div>
          )}

          {/* Expand / Restore Left Panel Toggle (not shown on summary sheet) */}
          {media.type !== 'summary-sheet' && (
            <button
              type="button"
              onClick={onToggleExpand}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              {isExpanded ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>顯示左側問答</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>展開模擬區</span>
                </>
              )}
            </button>
          )}

          {/* Fallback / Open in new tab */}
          {media.url && (
            <a
              href={media.url.replace('/embed/', '/watch?v=')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
              title="在新分頁開啟"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">原視窗開啟</span>
            </a>
          )}
        </div>
      </div>

      {/* Main Viewport Frame */}
      <div
        ref={containerRef}
        className={`relative flex flex-1 justify-center bg-slate-900 ${
          media.type === 'summary-sheet'
            ? 'items-start overflow-y-auto p-5 sm:p-8'
            : 'items-center overflow-hidden p-3'
        }`}
      >
        {isLoading && (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-slate-900/70 text-xs text-slate-300">
            正在載入右側互動內容...
          </div>
        )}

        {media.type === 'youtube' && media.url && (
          <div className="aspect-video w-full max-w-5xl overflow-hidden rounded-xl border border-slate-800 bg-black shadow-2xl">
            <iframe
              key={media.url}
              src={`${media.url}?rel=0`}
              title={media.title}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              onLoad={() => setIframeLoadedUrl(media.url ?? null)}
            />
          </div>
        )}

        {media.type === 'webpage' && media.url && (
          <div
            style={
              scaleMode === 'fit-16-9'
                ? {
                    width: `${baseWidth * scaleFactor}px`,
                    height: `${baseHeight * scaleFactor}px`,
                  }
                : {
                    width: '100%',
                    height: '100%',
                  }
            }
            className="relative overflow-hidden rounded-lg border border-slate-700 bg-white shadow-2xl"
          >
            <iframe
              key={media.url}
              src={media.url}
              title={media.title}
              style={
                scaleMode === 'fit-16-9'
                  ? {
                      width: `${baseWidth}px`,
                      height: `${baseHeight}px`,
                      transform: `scale(${scaleFactor})`,
                      transformOrigin: 'top left',
                    }
                  : {
                      width: '100%',
                      height: '100%',
                    }
              }
              className="border-0 bg-white"
              onLoad={() => setIframeLoadedUrl(media.url ?? null)}
            />
          </div>
        )}

        {media.type === 'preview-diagram' && (
          <div className="flex w-full max-w-2xl flex-col items-center gap-6 rounded-xl border border-slate-800 bg-slate-950/60 p-6 sm:p-8">
            {/* Interactive Earth Latitude Schematic */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {(['pole', 'taiwan', 'equator'] as const).map((latKey) => {
                const labels = {
                  pole: '北極 (90°N)',
                  taiwan: '中緯度 (23.5°N)',
                  equator: '赤道 (0°)',
                };
                const active = selectedLatitude === latKey;
                return (
                  <button
                    key={latKey}
                    type="button"
                    onClick={() => setSelectedLatitude(latKey)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {labels[latKey]}
                  </button>
                );
              })}
            </div>

            <svg
              viewBox="0 0 420 260"
              className="w-full max-w-md"
              role="img"
              aria-label="立體地球不同緯度切平面與自轉軸夾角示意圖"
            >
              {/* Rotation Axis */}
              <line
                x1="210"
                y1="16"
                x2="210"
                y2="244"
                stroke="#38BDF8"
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />
              <text x="218" y="26" fill="#7DD3FC" fontSize="11">
                地球自轉軸 (ω)
              </text>

              {/* Earth Sphere */}
              <circle
                cx="210"
                cy="130"
                r="86"
                fill="#0F172A"
                stroke="#334155"
                strokeWidth="2"
              />
              {/* Equator line */}
              <ellipse
                cx="210"
                cy="130"
                rx="86"
                ry="18"
                fill="none"
                stroke="#475569"
                strokeWidth="1"
                strokeDasharray="3 3"
              />

              {/* Highlighted tangent plane based on selected latitude */}
              {selectedLatitude === 'pole' && (
                <g>
                  <line x1="150" y1="44" x2="270" y2="44" stroke="#34D399" strokeWidth="3" />
                  <circle cx="210" cy="44" r="5" fill="#34D399" />
                  <text x="278" y="48" fill="#6EE7B7" fontSize="11">
                    極區切平面
                  </text>
                </g>
              )}

              {selectedLatitude === 'taiwan' && (
                <g>
                  <line x1="252" y1="54" x2="320" y2="146" stroke="#38BDF8" strokeWidth="3" />
                  <circle cx="286" cy="100" r="5" fill="#38BDF8" />
                  <line
                    x1="210"
                    y1="130"
                    x2="286"
                    y2="100"
                    stroke="#94A3B8"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <text x="326" y="102" fill="#7DD3FC" fontSize="11">
                    當地地平面
                  </text>
                </g>
              )}

              {selectedLatitude === 'equator' && (
                <g>
                  <line x1="296" y1="78" x2="296" y2="182" stroke="#FBBF24" strokeWidth="3" />
                  <circle cx="296" cy="130" r="5" fill="#FBBF24" />
                  <text x="306" y="134" fill="#FDE68A" fontSize="11">
                    赤道切平面
                  </text>
                </g>
              )}
            </svg>

            <div className="grid w-full grid-cols-1 gap-3 border-t border-slate-800 pt-4 text-xs sm:grid-cols-3">
              <div className="rounded-lg border border-slate-800 bg-slate-900 p-3">
                <div className="text-slate-400">選取位置</div>
                <div className="mt-1 font-semibold text-white">{latitudeInfo.label}</div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900 p-3">
                <div className="text-slate-400">當地等效轉速</div>
                <div className="mt-1 font-mono font-medium text-sky-300 tabular-nums">
                  {latitudeInfo.formula}
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900 p-3">
                <div className="text-slate-400">空間效果差異</div>
                <div className="mt-1 text-slate-200">{latitudeInfo.effect}</div>
              </div>
            </div>
          </div>
        )}

        {media.type === 'summary-sheet' && media.summaryPoints && (
          <div className="w-full max-w-3xl space-y-4">
            {media.summaryPoints.map((point) => (
              <div
                key={point.number}
                className="rounded-xl border border-slate-800 bg-slate-950/70 p-5 sm:p-6"
              >
                <div className="flex items-start gap-3">
                  <span className="font-mono text-base font-semibold text-sky-400 tabular-nums">
                    {point.number}
                  </span>
                  <div className="min-w-0 flex-1 space-y-3">
                    <p className="text-[15px] font-semibold leading-relaxed text-white sm:text-base">
                      {point.title}
                    </p>

                    {point.subItems && point.subItems.length > 0 && (
                      <ul className="space-y-2.5 border-t border-slate-800/80 pt-3">
                        {point.subItems.map((sub) => (
                          <li key={sub.label} className="space-y-2">
                            <div className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
                              <span className="shrink-0 font-mono text-xs font-medium text-sky-300 tabular-nums pt-0.5">
                                {sub.label}
                              </span>
                              <span>{sub.text}</span>
                            </div>

                            {sub.formula && (
                              <div className="ml-6 rounded-lg border border-sky-500/30 bg-slate-900 px-4 py-3 text-center font-mono text-sm font-semibold tracking-wide text-sky-300 tabular-nums sm:text-base">
                                {sub.formula}
                              </div>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
