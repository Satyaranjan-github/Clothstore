'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play, X, ZoomIn } from 'lucide-react';
import { galleryItems } from '@/lib/data';
import type { GalleryItem } from '@/lib/data';

function VideoCard({ item }: { item: GalleryItem }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="gallery-item group relative overflow-hidden rounded-2xl bg-[#1A1A1A] cursor-pointer"
         onClick={() => setPlaying(true)}>
      {/* Thumbnail */}
      <div className="relative h-full min-h-[220px]">
        <Image
          src={item.src}
          alt={item.caption}
          fill
          className="object-cover opacity-60 transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E85D04] text-white shadow-xl shadow-[#E85D04]/50 transition-transform duration-300 group-hover:scale-110">
            <Play size={22} fill="white" />
          </div>
        </div>
        {/* Caption */}
        <div className="absolute bottom-0 inset-x-0 p-4">
          <span className="rounded-full bg-[#E85D04] px-3 py-1 text-xs font-semibold text-white">
            Video
          </span>
          <p className="mt-2 text-sm font-semibold text-white">{item.caption}</p>
        </div>
      </div>

      {/* Video modal */}
      {playing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6"
          onClick={(e) => { e.stopPropagation(); setPlaying(false); }}
        >
          <div className="relative w-full max-w-3xl rounded-2xl overflow-hidden bg-[#111] aspect-video flex items-center justify-center">
            <p className="text-white/60 text-sm">Video player would appear here</p>
            <button
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white hover:bg-[#E85D04]"
              onClick={() => setPlaying(false)}
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ImageCard({ item }: { item: GalleryItem }) {
  const [lightbox, setLightbox] = useState(false);

  return (
    <>
      <div
        className="gallery-item group relative overflow-hidden rounded-2xl cursor-pointer"
        onClick={() => setLightbox(true)}
      >
        <div className="relative h-full min-h-[220px]">
          <Image
            src={item.src}
            alt={item.caption}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {/* Hover overlay */}
          <div className="gallery-overlay absolute inset-0 flex flex-col items-center justify-center bg-[#E85D04]/80 opacity-0 transition-opacity duration-300">
            <ZoomIn size={28} className="text-white mb-2" />
            <p className="text-sm font-semibold text-white">{item.caption}</p>
          </div>
          {/* Caption bar */}
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/50 to-transparent p-4 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <p className="text-xs font-medium text-white">{item.caption}</p>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          onClick={() => setLightbox(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl w-full overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={item.src}
              alt={item.caption}
              width={900}
              height={700}
              className="w-full h-auto object-contain"
            />
            <button
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white hover:bg-[#E85D04] backdrop-blur-sm"
              onClick={() => setLightbox(false)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent p-5">
              <p className="text-white font-semibold">{item.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function GalleryGrid() {
  const [filter, setFilter] = useState<'all' | 'image' | 'video'>('all');

  const filtered = galleryItems.filter(
    (item) => filter === 'all' || item.type === filter
  );

  return (
    <section className="py-16 px-6 bg-white">
      <div className="mx-auto max-w-7xl">
        {/* Filter tabs */}
        <div className="mb-8 flex items-center justify-center gap-3">
          {(['all', 'image', 'video'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold capitalize transition-all ${
                filter === f
                  ? 'bg-[#E85D04] text-white shadow-lg shadow-[#E85D04]/30'
                  : 'bg-[#F5F5F5] text-[#666] hover:bg-[#FFF0E0] hover:text-[#E85D04]'
              }`}
            >
              {f === 'all' ? 'All Media' : f === 'image' ? '📸 Photos' : '🎬 Videos'}
            </button>
          ))}
        </div>

        {/* Masonry-style grid */}
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 space-y-4">
          {filtered.map((item) => (
            <div key={item.id} className="break-inside-avoid">
              {item.type === 'video' ? (
                <VideoCard item={item} />
              ) : (
                <ImageCard item={item} />
              )}
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center text-[#AAA]">No items found.</div>
        )}
      </div>
    </section>
  );
}
