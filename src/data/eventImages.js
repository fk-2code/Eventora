const eventImages = {
  Technology:
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",

  Music: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800",

  Education:
    "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800",

  Business: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800",

  Sports: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800",

  Other: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800",
};

export default function getEventImage(category) {
  return eventImages[category] || eventImages.Other;
}
