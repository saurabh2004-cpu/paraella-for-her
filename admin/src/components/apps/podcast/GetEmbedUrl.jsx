export const getYoutubeEmbedUrl = (url) => {
  let id = '';

  if (url.includes('youtu.be/')) {
    id = url.split('youtu.be/')[1].split('?')[0];
  } else if (url.includes('watch?v=')) {
    id = url.split('v=')[1].split('&')[0];
  }

  return `https://www.youtube.com/embed/${id}`;
};
