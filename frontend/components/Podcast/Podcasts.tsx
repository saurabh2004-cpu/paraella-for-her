"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { MyUserContext } from "@/context/MyUserContext";
import GetYoutubeThumbnail from "../Ui/GetYoutubeThumbnail";
import { Modal } from "../Ui/Modal";
import VideoPlayer from "../Ui/VideoPlayer";
// import { useImages } from "@/public/Assets/assets";

export function Podcasts() {
  const context = useContext(MyUserContext);
  if (!context) return null;

  const { fetchPodcastList, podcastList } = context;

  const [open, setOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  // const images = useImages();

  useEffect(() => {
    fetchPodcastList();
  }, []);

  const handleOpenVideo = (url: string) => {
    setSelectedVideo(url);
    setOpen(true);
  };

  return (
    <section className="w-full py-8 bg-[#FDEFF3]">
      <div className="py-8 px-4 sm:px-6 lg:px-16 bg-white">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-900">
              Listen to Our Podcasts
            </h3>
            {/* 
            <button className="bg-[#E8F5DB] hover:bg-[#cfeac6] px-8 py-2 rounded-full text-gray-900 text-md font-medium transition-all whitespace-nowrap cursor-pointer">
              Show more
            </button> */}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {podcastList.map((podcast, index) => (
              <div
                key={index}
                className="relative rounded-xl overflow-hidden group"
              >
                <div className="relative w-full h-[200px]">
                  <Image
                    src={GetYoutubeThumbnail(podcast.source)}
                    alt={podcast.name}
                    fill
                    className="object-cover"
                  />

                  <div className="absolute inset-0 bg-black/30" />
                  {/* <div className="absolute top-3 left-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
                    {podcast.name}
                  </div> */}
                  <button
                    onClick={() => handleOpenVideo(podcast.source)}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition cursor-pointer">
                      <Play size={28} className="text-white" />
                    </div>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Modal
        isOpen={open}
        onClose={() => {
          setOpen(false);
          setSelectedVideo(null);
        }}
      >
        {selectedVideo && <VideoPlayer url={selectedVideo} />}
      </Modal>
    </section>
  );
}
