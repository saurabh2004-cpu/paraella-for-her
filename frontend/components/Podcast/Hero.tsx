"use client";

import { useContext, useEffect, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { SubHeader } from "../Ui/SubHeader";
import GetYoutubeThumbnail from "../Ui/GetYoutubeThumbnail";
import { PodcastModal } from "../Ui/PodcastModal";
import VideoPlayer from "../Ui/VideoPlayer";
import { MyUserContext } from "@/context/MyUserContext";

export function Hero() {
  const context = useContext(MyUserContext);
  if (!context) return null;

  const { fetchPodcastList, podcastList } = context;

  const [open, setOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  useEffect(() => {
    fetchPodcastList();
  }, []);

  const handleOpenVideo = (url: string) => {
    setSelectedVideo(url);
    setOpen(true);
  };

  const mainPodcast = podcastList[0];
  const sidePodcast = podcastList.slice(1, 3);
  const sidePodcast2 = podcastList.slice(3, 5);

  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-16 bg-white mt-24">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center max-w-6xl mx-auto space-y-4">
          <SubHeader title="Podcasts" />

          <p className="text-lg text-gray-600 leading-relaxed">
            Welcome to a space where compassion meets medical wisdom. The
            Women’s Health Voice brings together expert gynecologists and
            healthcare professionals to discuss the topics that matter most to
            women. From menstrual health to motherhood, wellness to emotional
            care - every conversation aims to educate, comfort, and inspire.
            Through real stories and honest discussions, we bridge the gap
            between doctors and patients, helping women understand their bodies
            with confidence and care.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 items-center gap-10">
          <div className="space-y-10 lg:space-y-40">
            {sidePodcast.map((podcast, index) => (
              // <div
              //   key={item.id}
              //   className="relative w-full min-h-[200px] md:min-h-[300px] lg:min-h-[200px] rounded-2xl overflow-hidden"
              // >
              //   <Image
              //     src={item.image}
              //     alt="Podcast"
              //     fill
              //     className="object-cover"
              //   />
              // </div>
              <div
                key={index}
                className="relative rounded-xl overflow-hidden group"
              >
                <div className="relative w-full min-h-[200px] md:min-h-[300px] lg:min-h-[200px] rounded-2xl">
                  <Image
                    src={GetYoutubeThumbnail(podcast.source)}
                    alt={podcast.name}
                    fill
                    className="object-cover"
                  />

                  <div className="absolute inset-0 bg-black/30" />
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

          {mainPodcast && (
            <div className="col-span-1 lg:col-span-2 flex justify-cente">
              <div className="relative w-full h-[420px] rounded-2xl overflow-hidden group">
                <Image
                  src={GetYoutubeThumbnail(mainPodcast.source)}
                  alt={mainPodcast.name}
                  fill
                  className="object-cover"
                />

                <button
                  onClick={() => handleOpenVideo(mainPodcast.source)}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition cursor-pointer">
                    <Play size={28} className="text-white" />
                  </div>
                </button>
              </div>
            </div>
          )}

          <div className="space-y-10 lg:space-y-40">
            {sidePodcast2.map((podcast, index) => (
              <div
                key={index}
                className="relative rounded-xl overflow-hidden group"
              >
                <div className="relative w-full min-h-[200px] md:min-h-[300px] lg:min-h-[200px] rounded-2xl">
                  <Image
                    src={GetYoutubeThumbnail(podcast.source)}
                    alt={podcast.name}
                    fill
                    className="object-cover"
                  />

                  <div className="absolute inset-0 bg-black/30" />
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

      <PodcastModal
        isOpen={open}
        onClose={() => {
          setOpen(false);
          setSelectedVideo(null);
        }}
      >
        {selectedVideo && <VideoPlayer url={selectedVideo} />}
      </PodcastModal>
    </section>
  );
}
