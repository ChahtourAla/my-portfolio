"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Trophy, ExternalLink } from "lucide-react";
import { DATA } from "@/data/resume";

export default function LeadershipSection() {
  const leadership = DATA.leadership;
  const images: ReadonlyArray<{
    src: string;
    alt: string;
    caption: string;
  }> = leadership.images;

  const [activeIndex, setActiveIndex] = useState(0);

  // Automatically move to the next image every 5 seconds
  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  // Previous image
  const previousImage = () => {
    setActiveIndex((current) => (current - 1 + images.length) % images.length);
  };

  // Next image
  const nextImage = () => {
    setActiveIndex((current) => (current + 1) % images.length);
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Section Header */}
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="rounded-xl bg-primary px-4 py-1">
          <span className="text-sm font-medium text-background">
            Leadership & Achievements
          </span>
        </div>

        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
          {leadership.title}
        </h2>

        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {leadership.description}
        </p>
      </div>

      {/* Image Carousel */}
      {images.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-muted/30 p-10 text-center text-sm text-muted-foreground">
          Workshop photographs will appear here.
        </div>
      ) : (
        <div className="space-y-4">
          <div className="overflow-hidden rounded-xl border bg-muted">
            <div
              className="flex transition-transform duration-500 ease-in-out motion-reduce:transition-none"
              style={{
                transform: `translateX(-${activeIndex * 100}%)`,
              }}
            >
              {images.map((image) => (
                <figure key={image.src} className="w-full shrink-0">
                  <div className="relative aspect-video">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 672px"
                      className="object-cover"
                    />
                  </div>

                  <figcaption className="bg-card px-4 py-3 text-center text-sm text-muted-foreground">
                    {image.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* Carousel Controls */}
          {images.length > 1 && (
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={previousImage}
                aria-label="Previous workshop photo"
                className="rounded-lg border p-2 transition-colors hover:bg-muted"
              >
                <ChevronLeft className="size-5" />
              </button>

              {/* Navigation Dots */}
              <div className="flex items-center gap-2">
                {images.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Go to photo ${index + 1}`}
                    aria-current={activeIndex === index ? "true" : undefined}
                    className={`size-2.5 rounded-full transition-colors ${
                      activeIndex === index
                        ? "bg-foreground"
                        : "bg-muted-foreground/30"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextImage}
                aria-label="Next workshop photo"
                className="rounded-lg border p-2 transition-colors hover:bg-muted"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          )}

          <p className="text-center text-xs text-muted-foreground">
            {activeIndex + 1} / {images.length}
          </p>

          {/* Achievements & Awards */}
          <div className="space-y-5">
            <h3 className="text-xl font-bold tracking-tight">
              Achievements & Awards
            </h3>

            <div className="grid gap-4">
              {leadership.achievements.map((achievement) => (
                <div
                  key={achievement.title}
                  className="flex gap-4 rounded-xl border bg-card p-5"
                >
                  {/* Trophy Icon */}
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-muted">
                    <Trophy className="size-5" />
                  </div>

                  {/* Achievement Details */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-base font-semibold">
                        {achievement.title}
                      </h4>

                      <span className="rounded-md bg-muted px-2 py-0.5 text-xs">
                        {achievement.year}
                      </span>
                    </div>

                    <p className="text-sm font-medium">{achievement.event}</p>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {achievement.description}
                    </p>

                    {/* Evidence Link */}
                    {achievement.evidenceUrl && (
                      <a
                        href={achievement.evidenceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium hover:underline"
                      >
                        View Achievement
                        <ExternalLink className="size-4" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
