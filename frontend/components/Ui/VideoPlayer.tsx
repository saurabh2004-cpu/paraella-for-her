"use client";

interface VideoPlayerProps {
  url: string;
}

export default function VideoPlayer({ url }: VideoPlayerProps) {
  const getEmbedUrl = (link: string) => {
    let id = "";

    if (link.includes("youtu.be/")) {
      id = link.split("youtu.be/")[1]?.split("?")[0];
    } else if (link.includes("watch?v=")) {
      id = link.split("v=")[1]?.split("&")[0];
    }

    return `https://www.youtube.com/embed/${id}?autoplay=1`;
  };

  return (
    // <div className="w-full aspect-video">
    <div className="lg:h-[80vh] aspect-video max-w-full mx-auto">
      <iframe
        src={getEmbedUrl(url)}
        title="YouTube video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture web-share"
        allowFullScreen
        className="w-full h-full rounded-xl z-10"
        // style={{
        //   width: "100%",
        //   height: "100%",
        //   border: 0,
        // }}
      />
    </div>
  );
}
