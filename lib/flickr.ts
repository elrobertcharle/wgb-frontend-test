const FLICKR_API_KEY = process.env.NEXT_PUBLIC_FLICKR_API_KEY!;

export interface FlickrPhoto {
  id: string;
  farm: number;
  server: string;
  secret: string;
  title: string;
}

export interface ImageSize {
  url: string;
  width: number;
  height: number;
}

export async function fetchFlickrImages(page: number): Promise<FlickrPhoto[]> {
  const url = new URL("https://www.flickr.com/services/rest/");
  url.searchParams.set("method", "flickr.photos.getRecent");
  url.searchParams.set("api_key", FLICKR_API_KEY);
  url.searchParams.set("per_page", "30");
  url.searchParams.set("page", page.toString());
  url.searchParams.set("format", "json");
  url.searchParams.set("nojsoncallback", "1");

  const res = await fetch(url.toString());
  const json = await res.json();
  return json.photos.photo;
}

export async function fetchImageSizes(photoId: string): Promise<ImageSize> {
  const url = new URL("https://www.flickr.com/services/rest/");
  url.searchParams.set("method", "flickr.photos.getSizes");
  url.searchParams.set("api_key", FLICKR_API_KEY);
  url.searchParams.set("photo_id", photoId);
  url.searchParams.set("format", "json");
  url.searchParams.set("nojsoncallback", "1");

  const res = await fetch(url.toString());
  const json = await res.json();

  const large = json.sizes.size.find((s: any) => s.label === "Medium 640") || json.sizes.size.at(-1);
  return {
    url: large.source,
    width: parseInt(large.width),
    height: parseInt(large.height),
  };
}
