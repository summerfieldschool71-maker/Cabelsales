import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { videos } from "@/data/videos";
import { Card, CardContent } from "@/components/ui/card";

export function VideoGallery() {
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">See CableSale in Action</h2>
          <div className="w-16 h-1.5 bg-accent mx-auto mb-6 rounded-full" />
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            Take a look inside the advanced manufacturing facilities where our premium cables are produced and tested.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden h-full flex flex-col border border-slate-200 hover:border-primary/20 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 rounded-2xl">
                <div className="relative aspect-video bg-slate-900">
                  {playingVideoId === video.id ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full border-0"
                    />
                  ) : (
                    <>
                      <img
                        src={`https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`}
                        alt={video.title}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity group-hover:scale-105 duration-700 ease-out"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
                        }}
                      />
                      <button
                        onClick={() => setPlayingVideoId(video.id)}
                        className="absolute inset-0 w-full h-full flex items-center justify-center group/btn focus:outline-none"
                        aria-label={`Play ${video.title}`}
                      >
                        <div className="w-14 h-14 bg-accent/90 group-hover/btn:bg-accent text-white rounded-full flex items-center justify-center shadow-lg transform group-hover/btn:scale-110 transition-all backdrop-blur-sm border border-white/20 group-hover/btn:shadow-[0_0_15px_rgba(250,135,25,0.6)]">
                          <Play className="w-6 h-6 ml-1" fill="currentColor" />
                        </div>
                      </button>
                    </>
                  )}
                </div>
                <CardContent className="p-5 sm:p-6 flex-1 flex flex-col bg-white">
                  <h3 className="font-bold text-slate-900 text-lg mb-2 line-clamp-1 group-hover:text-primary transition-colors">{video.title}</h3>
                  <p className="text-sm text-slate-600 font-medium line-clamp-2 flex-1">{video.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
