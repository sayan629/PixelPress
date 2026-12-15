import { useState } from 'react';
import { Upload, Download, Loader2, Sparkles, RotateCcw } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { Button, Card, Badge } from '../components/ui';
import api from '../api/axios';

const PRESETS = [
  { label: 'Custom Dimensions', width: '', height: '' },
  { label: 'Instagram Post (1080×1080)', width: 1080, height: 1080 },
  { label: 'Instagram Story (1080×1920)', width: 1080, height: 1920 },
  { label: 'YouTube Thumbnail (1280×720)', width: 1280, height: 720 },
  { label: 'Facebook Post (1200×630)', width: 1200, height: 630 },
  { label: 'LinkedIn Post (1200×627)', width: 1200, height: 627 },
];

const TOOL_META = {
  'background-remove': {
    title: 'AI Background Remover',
    desc: 'Remove backgrounds automatically and export crisp transparent PNGs.',
    actionLabel: 'Remove Background',
  },
  resize: {
    title: 'Image Resizer',
    desc: 'Resize images to exact pixel dimensions or social media presets.',
    actionLabel: 'Resize Image',
  },
  compress: {
    title: 'Image Compressor',
    desc: 'Compress images with adjustable quality while preserving visual clarity.',
    actionLabel: 'Compress Image',
  },
  filter: {
    title: 'Image Filters',
    desc: 'Apply grayscale, sepia, vintage, vignette, blur, sharpen, and color adjustments.',
    actionLabel: 'Apply Filters',
  },
  convert: {
    title: 'Format Converter',
    desc: 'Convert images seamlessly between JPG, PNG, WEBP, and AVIF.',
    actionLabel: 'Convert Format',
  },
};

export default function EditorWorkspace({ tool }) {
  const meta = TOOL_META[tool] || TOOL_META['background-remove'];

  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [processedUrl, setProcessedUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sliderPos, setSliderPos] = useState(50);

  // Resize state
  const [width, setWidth] = useState('1080');
  const [height, setHeight] = useState('1080');
  const [maintainAspectRatio, setMaintainAspectRatio] = useState(true);

  // Compress state
  const [quality, setQuality] = useState(75);

  // Filter state
  const [filters, setFilters] = useState({
    grayscale: false,
    sepia: false,
    vintage: false,
    vignette: false,
    blur: 0,
    sharpen: 0,
    brightness: 0,
    contrast: 0,
    saturation: 0,
  });

  // Convert state
  const [targetFormat, setTargetFormat] = useState('webp');

  const handleFile = (selected) => {
    if (!selected) return;
    if (!selected.type.startsWith('image/')) {
      setError('Unsupported file type. Please select JPG, PNG, WEBP, or AVIF.');
      return;
    }
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
    setProcessedUrl('');
    setError('');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files?.[0];
    handleFile(dropped);
  };

  const handleReset = () => {
    setFile(null);
    setPreviewUrl('');
    setProcessedUrl('');
    setError('');
  };

  const compressIfNeeded = (inputFile) => {
    const MAX_CLOUDINARY_BYTES = 9.5 * 1024 * 1024;
    if (inputFile.size <= MAX_CLOUDINARY_BYTES) return Promise.resolve(inputFile);
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = Math.min(1, 2400 / Math.max(img.width, img.height));
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(
          (blob) => {
            resolve(new File([blob], inputFile.name.replace(/\.\w+$/, '.jpg'), { type: 'image/jpeg' }));
          },
          'image/jpeg',
          0.85
        );
      };
      img.src = URL.createObjectURL(inputFile);
    });
  };

  const handleProcess = async () => {
    if (!file) {
      setError('Please upload an image first.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const uploadFile = await compressIfNeeded(file);
      const formData = new FormData();
      formData.append('image', uploadFile);
      if (tool === 'resize') {
        if (width) formData.append('width', width);
        if (height) formData.append('height', height);
        formData.append('maintainAspectRatio', String(maintainAspectRatio));
      } else if (tool === 'compress') {
        formData.append('quality', String(quality));
      } else if (tool === 'filter') {
        Object.entries(filters).forEach(([k, v]) => formData.append(k, String(v)));
      } else if (tool === 'convert') {
        formData.append('format', targetFormat);
      }

      const { data } = await api.post(`/editor/${tool}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setProcessedUrl(data.image.processedImageUrl);
    } catch (err) {
      setError(err.response?.data?.message || 'Processing failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const filterCss =
    tool === 'filter'
      ? [
          filters.grayscale ? 'grayscale(100%)' : '',
          filters.sepia ? 'sepia(80%)' : '',
          filters.vintage ? 'contrast(110%) sepia(30%)' : '',
          filters.blur > 0 ? `blur(${Math.round(filters.blur / 40)}px)` : '',
          `brightness(${100 + filters.brightness}%)`,
          `contrast(${100 + filters.contrast}%)`,
          `saturate(${100 + filters.saturation}%)`,
        ]
          .filter(Boolean)
          .join(' ')
      : undefined;

  const estimatedCompressedKB = file ? Math.max(10, Math.round((file.size / 1024) * (quality / 100))) : 0;
  const savingsPct = 100 - quality;

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-[#F8FAFC] sm:text-3xl">{meta.title}</h1>
            <p className="mt-1 text-sm text-[#A1A1AA]">{meta.desc}</p>
          </div>
          {file && (
            <Button variant="secondary" size="sm" onClick={handleReset}>
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </Button>
          )}
        </div>

        {error && (
          <div className="rounded-xl border border-[#EF4444]/30 bg-[#EF4444]/10 px-4 py-3 text-sm text-[#EF4444]">
            {error}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Controls Panel */}
          <Card className="space-y-5 p-5">
            <div>
              <label className="block text-sm font-medium text-[#F8FAFC]">Upload Image</label>
              <label
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#29293A] bg-[#0B0B12] px-4 py-6 text-center transition hover:border-[#8B5CF6]/60"
              >
                <Upload className="h-6 w-6 text-[#8B5CF6]" />
                <span className="mt-2 text-xs font-medium text-[#F8FAFC]">
                  {file ? file.name : 'Drag & drop or click to upload'}
                </span>
                <span className="mt-1 text-[11px] text-[#A1A1AA]">JPG, PNG, WEBP, AVIF</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFile(e.target.files?.[0])}
                  className="hidden"
                />
              </label>
            </div>

            {tool === 'resize' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#A1A1AA]">Social Media Preset</label>
                  <select
                    onChange={(e) => {
                      const p = PRESETS[Number(e.target.value)];
                      if (p.width) setWidth(String(p.width));
                      if (p.height) setHeight(String(p.height));
                    }}
                    className="mt-1 w-full rounded-xl border border-[#29293A] bg-[#0B0B12] px-3 py-2 text-sm text-[#F8FAFC]"
                  >
                    {PRESETS.map((p, idx) => (
                      <option key={p.label} value={idx}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#A1A1AA]">Width (px)</label>
                    <input
                      type="number"
                      value={width}
                      onChange={(e) => setWidth(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#29293A] bg-[#0B0B12] px-3 py-2 font-mono text-sm text-[#F8FAFC]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#A1A1AA]">Height (px)</label>
                    <input
                      type="number"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#29293A] bg-[#0B0B12] px-3 py-2 font-mono text-sm text-[#F8FAFC]"
                    />
                  </div>
                </div>
                <label className="flex items-center gap-2 text-sm text-[#A1A1AA]">
                  <input
                    type="checkbox"
                    checked={maintainAspectRatio}
                    onChange={(e) => setMaintainAspectRatio(e.target.checked)}
                    className="accent-[#8B5CF6]"
                  />
                  Maintain aspect ratio
                </label>
              </div>
            )}

            {tool === 'compress' && (
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-[#A1A1AA]">Quality</span>
                  <span className="font-mono font-semibold text-[#A78BFA]">{quality}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full accent-[#8B5CF6]"
                />
                {file && (
                  <div className="flex items-center justify-between rounded-xl bg-[#0B0B12] px-3 py-2 text-xs">
                    <span className="font-mono text-[#A1A1AA]">
                      {(file.size / 1024).toFixed(1)} KB → {estimatedCompressedKB} KB
                    </span>
                    <Badge variant="success">-{savingsPct}%</Badge>
                  </div>
                )}
              </div>
            )}

            {tool === 'filter' && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  {['grayscale', 'sepia', 'vintage', 'vignette'].map((f) => (
                    <label key={f} className="flex items-center gap-2 text-sm capitalize text-[#F8FAFC]">
                      <input
                        type="checkbox"
                        checked={filters[f]}
                        onChange={(e) => setFilters({ ...filters, [f]: e.target.checked })}
                        className="accent-[#8B5CF6]"
                      />
                      {f}
                    </label>
                  ))}
                </div>
                {[
                  { key: 'blur', label: 'Blur', min: 0, max: 500 },
                  { key: 'sharpen', label: 'Sharpen', min: 0, max: 400 },
                  { key: 'brightness', label: 'Brightness', min: -50, max: 50 },
                  { key: 'contrast', label: 'Contrast', min: -50, max: 50 },
                  { key: 'saturation', label: 'Saturation', min: -50, max: 50 },
                ].map((s) => (
                  <div key={s.key}>
                    <div className="flex justify-between text-xs text-[#A1A1AA]">
                      <span>{s.label}</span>
                      <span className="font-mono">{filters[s.key]}</span>
                    </div>
                    <input
                      type="range"
                      min={s.min}
                      max={s.max}
                      value={filters[s.key]}
                      onChange={(e) => setFilters({ ...filters, [s.key]: Number(e.target.value) })}
                      className="w-full accent-[#8B5CF6]"
                    />
                  </div>
                ))}
              </div>
            )}

            {tool === 'convert' && (
              <div>
                <label className="block text-xs font-medium text-[#A1A1AA]">Target Format</label>
                <select
                  value={targetFormat}
                  onChange={(e) => setTargetFormat(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#29293A] bg-[#0B0B12] px-3 py-2.5 text-sm uppercase text-[#F8FAFC]"
                >
                  <option value="webp">WEBP</option>
                  <option value="png">PNG</option>
                  <option value="jpg">JPG</option>
                  <option value="avif">AVIF</option>
                </select>
              </div>
            )}

            <Button onClick={handleProcess} disabled={loading || !file} className="w-full" size="lg">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              <span>{loading ? 'Processing...' : meta.actionLabel}</span>
            </Button>
          </Card>

          {/* Preview Area */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            <Card className="p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">Original</p>
              <div className="flex h-72 items-center justify-center overflow-hidden rounded-xl bg-[#0B0B12]">
                {previewUrl ? (
                  <img src={previewUrl} alt="Original" className="max-h-full max-w-full object-contain" />
                ) : (
                  <span className="text-xs text-[#5E5D69]">No image selected</span>
                )}
              </div>
            </Card>

            <Card className="p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A78BFA]">Processed</p>
                {processedUrl && (
                  <a
                    href={processedUrl}
                    download={`pixelpress-${tool}.${tool === 'convert' ? targetFormat : 'png'}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B5CF6] px-3 py-1 text-xs font-semibold text-white hover:bg-[#7C3AED]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>
                )}
              </div>
              <div
                className={`relative flex h-72 items-center justify-center overflow-hidden rounded-xl ${
                  tool === 'background-remove' ? 'checkerboard-bg' : 'bg-[#0B0B12]'
                }`}
              >
                {processedUrl ? (
                  <img
                    src={processedUrl}
                    alt="Processed"
                    style={{ filter: filterCss }}
                    className="max-h-full max-w-full object-contain"
                  />
                ) : (
                  <span className="text-xs text-[#5E5D69]">Result will appear here</span>
                )}
              </div>
              {tool === 'background-remove' && processedUrl && (
                <input
                  type="range"
                  min="5"
                  max="95"
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  className="mt-3 w-full accent-[#8B5CF6]"
                  aria-label="Before and after comparison"
                />
              )}
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
