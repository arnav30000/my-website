"use client";

import { motion } from "framer-motion";
import { droneVideos } from "@/data/interests";

/** Real drone footage — thumbnail cards linking out to the YouTube upload. */
export function DroneReel() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {droneVideos.map((video, i) => (
        <motion.a
          key={video.id}
          href={`https://youtu.be/${video.youtubeId}`}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06, duration: 0.6 }}
          className="group focus-ring relative aspect-video overflow-hidden rounded-xl border border-line bg-gradient-to-br from-white/[0.05] to-transparent"
        >
          {/* Plain <img>, not next/image: this thumbnail is already tiny
              (~10-20KB) and loads straight from YouTube's own CDN, so
              running it through Vercel's image optimizer would only spend
              quota without saving any bytes. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
            alt={video.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-void/10 to-transparent" />

          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-void/60 backdrop-blur-sm ring-1 ring-white/20 transition-transform group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5 fill-ink">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>

          <div className="absolute inset-x-0 bottom-0 p-3">
            <p className="text-sm font-semibold text-ink">{video.title}</p>
            <p className="mono mt-0.5 text-[10px] uppercase tracking-wide text-neon-cyan">
              {video.location} · DJI Mini 4 Pro
            </p>
          </div>
        </motion.a>
      ))}
    </div>
  );
}
