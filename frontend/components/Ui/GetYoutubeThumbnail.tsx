import React from "react";

export default function GetYoutubeThumbnail(url: string) {
  let id = "";

  if (url.includes("youtu.be/")) {
    id = url.split("youtu.be/")[1].split("?")[0];
  } else if (url.includes("youtube.com/watch?v=")) {
    id = url.split("v=")[1].split("&")[0];
  }

  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}
