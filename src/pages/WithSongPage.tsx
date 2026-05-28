import { useCallback, useEffect, useRef, useState } from "react";
import {
  Download,
  ImagePlus,
  Loader2,
  RotateCcw,
  Share2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Cropper, { type Area } from "react-easy-crop";
import Seo from "../components/Seo";

const MAX_INPUT_BYTES = 12 * 1024 * 1024;

type CardSpec = {
  id: "card45" | "profile11";
  label: string;
  cta: string;
  width: number;
  height: number;
  photoTop: number;
  photoSize: number;
  frameUrl: string;
  fallbackBandY: number;
  filename: string;
};

const CARD_45: CardSpec = {
  id: "card45",
  label: "공유 카드 (4:5)",
  cta: "카드를 SNS에 공유해보세요! 가족, 지인에게 보내주세요!",
  width: 1080,
  height: 1350,
  photoTop: 389,
  photoSize: 485,
  frameUrl: "/withsong-frame-4x5.png",
  fallbackBandY: 1080,
  filename: "songssamone-withsong-card.jpg",
};

const CARD_11: CardSpec = {
  id: "profile11",
  label: "프로필 사진 (1:1)",
  cta: "프로필사진을 바꿔보세요!",
  width: 1080,
  height: 1080,
  photoTop: 0,
  photoSize: 1080,
  frameUrl: "/withsong-frame-1x1.png",
  fallbackBandY: 940,
  filename: "songssamone-withsong-profile.jpg",
};

const SPECS: CardSpec[] = [CARD_45, CARD_11];

const SAMPLE_PHOTOS = [
  "/withsong-sample-1.jpg",
  "/withsong-sample-2.jpg",
  "/withsong-sample-3.jpg",
];
const SAMPLE_CYCLE_MS = 2000;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("이미지 로드 실패"));
    img.src = src;
  });
}

function centerSquareCrop(img: HTMLImageElement): Area {
  const size = Math.min(img.naturalWidth, img.naturalHeight);
  return {
    x: (img.naturalWidth - size) / 2,
    y: (img.naturalHeight - size) / 2,
    width: size,
    height: size,
  };
}

async function compose(
  spec: CardSpec,
  photo: HTMLImageElement,
  crop: Area,
  frame: HTMLImageElement | null,
): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = spec.width;
  canvas.height = spec.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas context 없음");

  ctx.fillStyle = "#0d1219";
  ctx.fillRect(0, 0, spec.width, spec.height);

  const photoX = (spec.width - spec.photoSize) / 2;
  ctx.drawImage(
    photo,
    crop.x,
    crop.y,
    crop.width,
    crop.height,
    photoX,
    spec.photoTop,
    spec.photoSize,
    spec.photoSize,
  );

  if (frame) {
    ctx.drawImage(frame, 0, 0, spec.width, spec.height);
  } else {
    ctx.fillStyle = "#0d1219";
    ctx.fillRect(
      0,
      spec.fallbackBandY,
      spec.width,
      spec.height - spec.fallbackBandY,
    );
    ctx.fillStyle = "#eeff00";
    ctx.fillRect(0, spec.fallbackBandY, spec.width, 6);
    ctx.fillStyle = "#eeff00";
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.font = `700 24px SUIT, system-ui, sans-serif`;
    ctx.fillText("참좋은교육감 송영기와 함께", 60, spec.fallbackBandY + 60);
  }

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("이미지 생성 실패"))),
      "image/jpeg",
      0.9,
    );
  });
}

type CardState = {
  spec: CardSpec;
  frame: HTMLImageElement | null;
  blob: Blob | null;
  url: string | null;
};

type SampleMap = Record<CardSpec["id"], string[]>;

export default function WithSongPage() {
  const [src, setSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [pixelCrop, setPixelCrop] = useState<Area | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cards, setCards] = useState<Record<CardSpec["id"], CardState>>(() =>
    Object.fromEntries(
      SPECS.map((s) => [
        s.id,
        { spec: s, frame: null, blob: null, url: null },
      ]),
    ) as Record<CardSpec["id"], CardState>,
  );
  const [sampleComposites, setSampleComposites] = useState<SampleMap>({
    card45: [],
    profile11: [],
  });
  const [samplesReady, setSamplesReady] = useState(false);
  const [sampleIndex, setSampleIndex] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const hasUploaded = Boolean(src && pixelCrop);

  useEffect(() => {
    let cancelled = false;
    const createdUrls: string[] = [];
    (async () => {
      try {
        const frameResults = await Promise.all(
          SPECS.map((s) =>
            loadImage(s.frameUrl)
              .then((img) => ({ id: s.id, img }))
              .catch(() => ({ id: s.id, img: null as HTMLImageElement | null })),
          ),
        );
        if (cancelled) return;
        setCards((prev) => {
          const next = { ...prev };
          for (const r of frameResults) {
            next[r.id] = { ...next[r.id], frame: r.img };
          }
          return next;
        });

        const sampleImgs = await Promise.all(
          SAMPLE_PHOTOS.map((u) => loadImage(u)),
        );
        if (cancelled) return;

        const composites: SampleMap = { card45: [], profile11: [] };
        for (const spec of SPECS) {
          const frame =
            frameResults.find((f) => f.id === spec.id)?.img ?? null;
          for (const sampleImg of sampleImgs) {
            const crop = centerSquareCrop(sampleImg);
            const blob = await compose(spec, sampleImg, crop, frame);
            const url = URL.createObjectURL(blob);
            createdUrls.push(url);
            composites[spec.id].push(url);
          }
        }
        if (cancelled) return;
        setSampleComposites(composites);
        setSamplesReady(true);
      } catch (e) {
        if (!cancelled) {
          console.warn("샘플 합성 실패", e);
          setSamplesReady(true);
        }
      }
    })();
    return () => {
      cancelled = true;
      createdUrls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  useEffect(() => {
    if (hasUploaded || !samplesReady) return;
    if (sampleComposites.card45.length <= 1) return;
    const t = window.setInterval(() => {
      setSampleIndex((i) => (i + 1) % SAMPLE_PHOTOS.length);
    }, SAMPLE_CYCLE_MS);
    return () => window.clearInterval(t);
  }, [hasUploaded, samplesReady, sampleComposites.card45.length]);

  const regen = useCallback(async () => {
    if (!src || !pixelCrop) return;
    setBusy(true);
    setError(null);
    try {
      const photo = await loadImage(src);
      const results = await Promise.all(
        SPECS.map(async (s) => {
          const blob = await compose(s, photo, pixelCrop, cards[s.id].frame);
          return { id: s.id, blob };
        }),
      );
      setCards((prev) => {
        const next = { ...prev };
        for (const r of results) {
          if (next[r.id].url) URL.revokeObjectURL(next[r.id].url!);
          next[r.id] = {
            ...next[r.id],
            blob: r.blob,
            url: URL.createObjectURL(r.blob),
          };
        }
        return next;
      });
    } catch (e: unknown) {
      const msg =
        e instanceof Error ? e.message : "카드 생성 중 문제가 발생했습니다.";
      setError(msg);
    } finally {
      setBusy(false);
    }
    // cards.frame은 mount 후 한번 세팅되므로 의존성에서 제외
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, pixelCrop]);

  useEffect(() => {
    void regen();
  }, [regen]);

  const triggeredRef = useRef(false);
  useEffect(() => {
    if (hasUploaded && !triggeredRef.current) {
      triggeredRef.current = true;
      setCelebrate(true);
      const t = window.setTimeout(() => setCelebrate(false), 2200);
      return () => window.clearTimeout(t);
    }
  }, [hasUploaded]);

  const onPick = (f: File | null) => {
    setError(null);
    if (!f) {
      setSrc(null);
      setPixelCrop(null);
      setCards((prev) => {
        const next = { ...prev };
        for (const id of Object.keys(next) as CardSpec["id"][]) {
          if (next[id].url) URL.revokeObjectURL(next[id].url!);
          next[id] = { ...next[id], blob: null, url: null };
        }
        return next;
      });
      triggeredRef.current = false;
      return;
    }
    if (!f.type.startsWith("image/")) {
      setError("이미지 파일만 올릴 수 있습니다.");
      return;
    }
    if (f.size > MAX_INPUT_BYTES) {
      setError("최대 12MB까지 올릴 수 있습니다.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setSrc(reader.result as string);
    reader.readAsDataURL(f);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
  };

  const download = (spec: CardSpec) => {
    const c = cards[spec.id];
    if (!c.url) return;
    const a = document.createElement("a");
    a.href = c.url;
    a.download = spec.filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const share = async (spec: CardSpec) => {
    const c = cards[spec.id];
    if (!c.blob) return;
    const file = new File([c.blob], spec.filename, { type: "image/jpeg" });
    const canShareFile =
      typeof navigator !== "undefined" &&
      typeof navigator.canShare === "function" &&
      navigator.canShare({ files: [file] });
    if (canShareFile && typeof navigator.share === "function") {
      try {
        await navigator.share({
          files: [file],
          title: "참좋은교육감 송영기와 함께합니다.",
          text: "아이가 먼저다. 송영기와 함께해 주세요.",
        });
        return;
      } catch (e) {
        if (e instanceof Error && e.name === "AbortError") return;
      }
    }
    download(spec);
  };

  return (
    <>
      <Seo
        title="함께해주세요"
        description="송영기를 지지하는 내 사진으로 만드는 지지선언 카드."
        path="/withsong"
      />

      <section className="bg-navy-900 text-white">
        <div className="mx-auto max-w-screen-xl px-5 pt-24 pb-12 sm:px-6 sm:pt-32 sm:pb-16 lg:px-8">
          <p className="text-base font-bold text-yellow-brand">
            송영기를 알려주세요!
          </p>
          <h1 className="mt-3 text-4xl leading-[1.05] font-bold tracking-[-0.03em] sm:text-6xl">
            송영기를 지지하는 내 사진을 올려주세요!
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
            사진을 올리면, SNS 공유 카드와 프로필 사진 두 종류가 자동으로
            만들어집니다.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-screen-xl gap-10 px-5 py-16 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-12 lg:px-8">
          <div>
            <p className="text-base font-bold text-cyan-brand">1. 사진 선택</p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-navy-900 sm:text-3xl">
              정사각형으로 잘릴 사진을 골라 주세요.
            </h2>

            <div className="mt-6">
              {src ? (
                <div>
                  <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-navy-900">
                    <Cropper
                      image={src}
                      crop={crop}
                      zoom={zoom}
                      aspect={1}
                      onCropChange={setCrop}
                      onZoomChange={setZoom}
                      onCropComplete={(_, area) => setPixelCrop(area)}
                      cropShape="rect"
                      showGrid
                      objectFit="contain"
                    />
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <RotateCcw className="h-4 w-4 shrink-0 text-navy-400" />
                    <input
                      type="range"
                      min={1}
                      max={3}
                      step={0.01}
                      value={zoom}
                      onChange={(e) => setZoom(Number(e.target.value))}
                      className="h-1 flex-1 accent-navy-900"
                      aria-label="확대"
                    />
                    <button
                      type="button"
                      onClick={() => onPick(null)}
                      className="rounded-full bg-navy-100 px-3 py-1.5 text-xs font-bold text-navy-700 hover:bg-navy-200"
                    >
                      다른 사진
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-navy-400">
                    드래그로 위치 조정, 슬라이더로 확대·축소합니다.
                  </p>
                </div>
              ) : (
                <label
                  htmlFor="withsong-file"
                  className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-navy-200 bg-navy-50/50 text-navy-500 transition-colors hover:border-navy-300 hover:bg-navy-50"
                >
                  <ImagePlus className="h-8 w-8" />
                  <span className="text-base font-bold">탭하여 사진 선택</span>
                  <span className="text-sm">
                    최대 12MB · 정사각형으로 잘려요
                  </span>
                </label>
              )}
              <input
                id="withsong-file"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => onPick(e.target.files?.[0] ?? null)}
              />
            </div>

            {error && (
              <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </p>
            )}
          </div>

          <div className="space-y-10">
            {SPECS.map((spec) => (
              <CardPreview
                key={spec.id}
                spec={spec}
                state={cards[spec.id]}
                samplesReady={samplesReady}
                sampleUrls={sampleComposites[spec.id]}
                sampleIndex={sampleIndex}
                hasUploaded={hasUploaded}
                busy={busy}
                celebrate={celebrate && spec.id === "card45"}
                onShare={() => share(spec)}
                onDownload={() => download(spec)}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ============================================================== */
/* CardPreview                                                      */
/* ============================================================== */

function CardPreview({
  spec,
  state,
  samplesReady,
  sampleUrls,
  sampleIndex,
  hasUploaded,
  busy,
  celebrate,
  onShare,
  onDownload,
}: {
  spec: CardSpec;
  state: CardState;
  samplesReady: boolean;
  sampleUrls: string[];
  sampleIndex: number;
  hasUploaded: boolean;
  busy: boolean;
  celebrate: boolean;
  onShare: () => void;
  onDownload: () => void;
}) {
  const ready = hasUploaded && Boolean(state.url) && !busy;
  const showUser = hasUploaded && Boolean(state.url);
  const aspectStyle = { aspectRatio: `${spec.width} / ${spec.height}` };
  const safeSampleUrl =
    sampleUrls.length > 0
      ? sampleUrls[sampleIndex % sampleUrls.length]
      : undefined;

  return (
    <div>
      <p className="text-base font-bold text-cyan-brand">{spec.label}</p>
      <h3 className="mt-2 text-xl font-bold tracking-[-0.025em] text-navy-900 sm:text-2xl">
        {spec.cta}
      </h3>

      <div className="mt-5">
        <div
          className="relative mx-auto w-full max-w-[420px] overflow-hidden rounded-2xl border border-navy-100 bg-navy-50"
          style={aspectStyle}
        >
          <AnimatePresence initial={false} mode="wait">
            {showUser ? (
              <motion.img
                key="user"
                src={state.url!}
                alt={`${spec.label} 미리보기`}
                initial={{ x: "100%", opacity: 0.4 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: "-100%", opacity: 0.4 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : samplesReady && safeSampleUrl ? (
              <motion.div
                key="samples"
                initial={false}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: "-100%", opacity: 0.4 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <AnimatePresence initial={false} mode="sync">
                  <motion.img
                    key={sampleIndex}
                    src={safeSampleUrl}
                    alt={`예시 ${sampleIndex + 1}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Loader2 className="h-6 w-6 animate-spin text-navy-400" />
              </motion.div>
            )}
          </AnimatePresence>

          {busy && hasUploaded && !state.url && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/60">
              <Loader2 className="h-6 w-6 animate-spin text-navy-500" />
            </div>
          )}

          <Celebration show={celebrate} />
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onShare}
            disabled={!ready}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-navy-900 px-6 py-4 text-base font-bold text-white transition-colors hover:bg-navy-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Share2 className="h-5 w-5" />
            공유하기
          </button>
          <button
            type="button"
            onClick={onDownload}
            disabled={!ready}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-navy-200 px-6 py-4 text-base font-bold text-navy-900 transition-colors hover:border-navy-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download className="h-5 w-5" />
            이미지 저장
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================== */
/* Celebration                                                      */
/* ============================================================== */

const PARTICLE_COLORS = ["#00b1e0", "#eeff00", "#ffffff"];
const PARTICLE_COUNT = 18;

function Celebration({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
            const angle = (i / PARTICLE_COUNT) * Math.PI * 2;
            const distance = 110 + (i % 3) * 30;
            const size = 8 + (i % 4) * 3;
            const color = PARTICLE_COLORS[i % PARTICLE_COLORS.length];
            return (
              <motion.span
                key={i}
                initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                animate={{
                  x: Math.cos(angle) * distance,
                  y: Math.sin(angle) * distance,
                  scale: 1,
                  opacity: 0,
                }}
                transition={{ duration: 1.3, ease: "easeOut" }}
                style={{
                  position: "absolute",
                  width: size,
                  height: size,
                  borderRadius: "50%",
                  background: color,
                  boxShadow: "0 0 12px rgba(255,255,255,0.4)",
                }}
              />
            );
          })}
          <motion.div
            initial={{ y: 14, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ delay: 0.1, duration: 0.35 }}
            className="rounded-2xl bg-navy-900 px-5 py-3 text-base font-bold text-white shadow-2xl sm:text-lg"
          >
            함께해주셔서 감사합니다!
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
