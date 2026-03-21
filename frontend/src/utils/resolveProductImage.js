const assetModules = import.meta.glob("../assets/*", {
  eager: true,
  import: "default",
});

const assetUrlMap = Object.fromEntries(
  Object.entries(assetModules).map(([path, url]) => [path.split("/").pop(), url])
);

const FALLBACK_IMAGE =
  "https://placehold.co/600x600/F5E6D3/8B4513?text=Sweet+Bites";

export function resolveProductImage(imageUrl) {
  if (!imageUrl) {
    return FALLBACK_IMAGE;
  }

  if (
    imageUrl.startsWith("http://") ||
    imageUrl.startsWith("https://") ||
    imageUrl.startsWith("data:") ||
    imageUrl.startsWith("blob:")
  ) {
    return imageUrl;
  }

  if (imageUrl.startsWith("/uploads/")) {
    return `${import.meta.env.VITE_BACKEND_URL || ""}${imageUrl}`;
  }

  if (imageUrl.startsWith("/src/assets/")) {
    const fileName = imageUrl.split("/").pop();
    return assetUrlMap[fileName] || FALLBACK_IMAGE;
  }

  return imageUrl;
}

export { FALLBACK_IMAGE };
