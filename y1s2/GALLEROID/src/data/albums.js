// Category names map to the existing public page names.
export const categories = {
  Portrait: "portfolio-portrait",
  "Landscape & Nature": "portfolio-landscape-nature",
  Street: "portfolio-street",
  Travel: "portfolio-travel",
  Events: "portfolio-events",
  "Fashion & Editorial": "portfolio-fashion-editorial",
  Lifestyle: "portfolio-lifestyle",
};
// The first photograph is the cover. Keep IDs stable for saved favourites.
export const albums = [
  {
    slug: "after-hours",
    title: "After Hours",
    category: "Street",
    year: 2025,
    demo: true,
    layout: "editorial",
    description:
      "A study of what the city becomes when daylight gives way to artificial light.",
    photos: [
      {
        id: "after-hours/city.jpg",
        src: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=max&w=1920&q=85",
        alt: "City skyline after dark",
      },
      {
        id: "after-hours/street.jpg",
        src: "https://images.unsplash.com/photo-1514924013411-cbf25faa35bb?auto=format&fit=max&w=1920&q=85",
        alt: "An urban street at night",
      },
    ],
  },
  {
    slug: "quiet-portraits",
    title: "Quiet Portraits",
    category: "Portrait",
    year: 2025,
    demo: true,
    layout: "masonry",
    description: "Portraits shaped by expression, gesture, and natural light.",
    photos: [
      {
        id: "quiet-portraits/portrait.jpg",
        src: "https://images.unsplash.com/photo-1534528741775-53994a69da69?auto=format&fit=max&w=1920&q=85",
        alt: "A woman looking directly at the camera",
      },
      {
        id: "quiet-portraits/portrait-two.jpg",
        src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=max&w=1920&q=85",
        alt: "A softly lit outdoor portrait",
      },
    ],
  },
  {
    slug: "still-waters",
    title: "Still Waters",
    category: "Landscape & Nature",
    year: 2025,
    demo: true,
    layout: "masonry",
    description: "Open landscapes and the changing character of natural light.",
    photos: [
      {
        id: "still-waters/lake.jpg",
        src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=max&w=1920&q=85",
        alt: "Soft morning light across an open landscape",
      },
      {
        id: "still-waters/mountains.jpg",
        src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=max&w=1920&q=85",
        alt: "A rugged mountain range beneath clouds",
      },
    ],
  },
];
