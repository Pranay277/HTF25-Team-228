import { useEffect, useRef, useState, type ChangeEvent, type DragEvent } from 'react'
import { Camera, CheckCircle2, ImagePlus, RotateCcw, Upload, X } from 'lucide-react'
import { Button, Eyebrow, Tag } from '../components/ui'
import { useWardrobe } from '../context/WardrobeContext'
import { useToast } from '../components/Toast'
import { capitalize, categoryLabel, colorToHex } from '../lib/format'
import type { WardrobeItem } from '../types/api'

const ANALYZING_CAPTIONS = [
  'IDENTIFYING CUT, COLOR & STYLE',
  'READING FABRIC & SILHOUETTE',
  'MATCHING STYLE TAGS',
  'CATALOGUING YOUR PIECE',
]

const MAX_SIZE_BYTES = 10 * 1024 * 1024

interface AddGarmentScreenProps {
  onDone: () => void
}

export function AddGarmentScreen({ onDone }: AddGarmentScreenProps) {
  const { addItem } = useWardrobe()
  const { notify } = useToast()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [captionIndex, setCaptionIndex] = useState(0)
  const [result, setResult] = useState<WardrobeItem | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!uploading) return
    const timer = window.setInterval(
      () => setCaptionIndex((i) => (i + 1) % ANALYZING_CAPTIONS.length),
      900,
    )
    return () => window.clearInterval(timer)
  }, [uploading])

  useEffect(() => {
    return () => {
      if (preview?.startsWith('blob:')) URL.revokeObjectURL(preview)
    }
  }, [preview])

  const selectFile = (candidate: File | undefined) => {
    if (!candidate) return
    setError(null)
    setResult(null)
    if (!candidate.type.startsWith('image/')) {
      setError('Please choose an image file (JPG, PNG, or WebP).')
      return
    }
    if (candidate.size > MAX_SIZE_BYTES) {
      setError('That image is over 10 MB. Try a smaller photo.')
      return
    }
    if (preview?.startsWith('blob:')) URL.revokeObjectURL(preview)
    setFile(candidate)
    setPreview(URL.createObjectURL(candidate))
  }

  const onInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    selectFile(e.target.files?.[0])
    e.target.value = ''
  }

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragging(false)
    selectFile(e.dataTransfer.files?.[0])
  }

  const reset = () => {
    setFile(null)
    setPreview(null)
    setResult(null)
    setError(null)
    setCaptionIndex(0)
  }

  const handleSubmit = async () => {
    if (!file || uploading) return
    setUploading(true)
    setError(null)
    try {
      const item = await addItem(file)
      setResult(item)
      notify(`${item.description} added to your wardrobe`, 'success')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not analyze that image. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="animate-fade-up mx-auto max-w-xl">
      <section className="mb-6 flex items-start gap-3">
        <button
          type="button"
          onClick={onDone}
          aria-label="Back to wardrobe"
          className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink hover:bg-surface-soft"
        >
          <RotateCcw className="h-5 w-5 rotate-180" strokeWidth={1.7} />
        </button>
        <div>
          <Eyebrow className="mb-1 text-brass">NEW PIECE</Eyebrow>
          <h1 className="font-display text-[32px] leading-[1.2] tracking-[-0.015em] text-ink">
            Add to your collection
          </h1>
          <p className="mt-1.5 font-body text-[14px] leading-relaxed text-ink-soft">
            Snap or upload a garment — Stylo&apos;s AI reads the cut, color, and vibe.
          </p>
        </div>
      </section>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={onInputChange}
        className="sr-only"
        aria-label="Choose a garment photo"
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={onInputChange}
        className="sr-only"
        aria-label="Take a garment photo"
      />

      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`relative w-full overflow-hidden rounded-card border border-dashed transition-colors duration-180 ${
          dragging ? 'border-brass bg-brass-wash/20' : 'border-hairline bg-paper'
        } ${preview ? '' : 'aspect-[4/3] sm:aspect-[3/4]'}`}
      >
        {preview ? (
          <div className="relative aspect-[3/4] w-full">
            <img src={preview} alt="Selected garment preview" className="h-full w-full object-cover" />
            {!uploading && !result && (
              <button
                type="button"
                onClick={reset}
                aria-label="Remove selected photo"
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-paper/95 text-ink hover:bg-paper"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-hairline bg-surface-soft text-brass">
              <ImagePlus className="h-6 w-6" strokeWidth={1.5} />
            </span>
            <div>
              <p className="font-display text-[22px] text-ink">Drop a garment here</p>
              <p className="mt-1 font-body text-[13px] text-ink-soft">
                Or choose a photo from your device — flat-lay or on hanger works best.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button variant="secondary" onClick={() => fileInputRef.current?.click()}>
                <Upload className="h-4 w-4" />
                Choose a photo
              </Button>
              <Button variant="secondary" onClick={() => cameraInputRef.current?.click()}>
                <Camera className="h-4 w-4" />
                Take a photo
              </Button>
            </div>
          </div>
        )}

        {uploading && (
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-t from-paper via-paper/90 to-transparent p-4">
            <div className="flex items-center justify-between gap-3">
              <Eyebrow className="text-brass">AI ANALYZING...</Eyebrow>
              <Eyebrow className="text-ink-muted">{ANALYZING_CAPTIONS[captionIndex]}</Eyebrow>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-surface-high">
              <div className="animate-brass-progress h-full rounded-full bg-brass" />
            </div>
          </div>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-field border border-red-200 bg-red-50 px-4 py-3 font-body text-[13px] text-error">
          {error}
        </p>
      )}

      {result && (
        <section aria-label="AI detected garment tags" className="animate-fade-up mt-5 rounded-card border border-hairline bg-paper p-5">
          <div className="mb-4 flex items-center justify-between border-b border-hairline/70 pb-3">
            <Eyebrow className="text-ink">AI TAGS</Eyebrow>
            <span className="eyebrow inline-flex items-center gap-1.5 text-olive-deep">
              <CheckCircle2 className="h-3.5 w-3.5" />
              VERIFIED
            </span>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Eyebrow className="mb-1.5 text-ink-muted">Description</Eyebrow>
                <p className="font-body text-[14px] font-semibold text-ink">{result.description}</p>
              </div>
              <div>
                <Eyebrow className="mb-1.5 text-ink-muted">Category</Eyebrow>
                <Tag>{categoryLabel(result.category)}</Tag>
              </div>
              <div>
                <Eyebrow className="mb-1.5 text-ink-muted">Subcategory</Eyebrow>
                <Tag>{result.subcategory ? capitalize(result.subcategory) : '—'}</Tag>
              </div>
              <div>
                <Eyebrow className="mb-1.5 text-ink-muted">Pattern</Eyebrow>
                <Tag>{result.pattern ? capitalize(result.pattern) : '—'}</Tag>
              </div>
            </div>

            {(result.colors?.length ?? 0) > 0 && (
              <div>
                <Eyebrow className="mb-1.5 text-ink-muted">Color</Eyebrow>
                <div className="flex flex-wrap gap-2">
                  {result.colors?.map((color, i) => (
                    <Tag key={`${color}-${i}`} className="gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-hairline"
                        style={{ backgroundColor: colorToHex(color) }}
                      />
                      {capitalize(color)}
                    </Tag>
                  ))}
                </div>
              </div>
            )}

            {(result.style_tags?.length ?? 0) > 0 && (
              <div>
                <Eyebrow className="mb-1.5 text-ink-muted">Style</Eyebrow>
                <div className="flex flex-wrap gap-2">
                  {result.style_tags?.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-hairline/70 pt-3">
              <Eyebrow className="text-ink-muted">FORMALITY {result.formality_level ?? '—'} / 5</Eyebrow>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((level) => (
                  <span
                    key={level}
                    className={`h-2 w-2 rounded-full ${
                      (result.formality_level ?? 0) >= level
                        ? 'bg-espresso'
                        : 'border border-hairline bg-transparent'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="mt-5 flex items-center gap-3">
        {result ? (
          <>
            <Button variant="secondary" onClick={reset}>
              Add another
            </Button>
            <Button fullWidth onClick={onDone}>
              View Wardrobe
            </Button>
          </>
        ) : (
          <>
            <Button variant="secondary" onClick={reset} disabled={!file || uploading}>
              Retake
            </Button>
            <Button fullWidth onClick={() => void handleSubmit()} loading={uploading} disabled={!file}>
              Analyze &amp; Add to Wardrobe
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
