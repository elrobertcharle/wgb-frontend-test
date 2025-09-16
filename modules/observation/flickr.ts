// services/flickr.ts
import { Photo } from './types';

// The shape of the photo object directly from the Flickr API response.
interface FlickrPhoto {
  id: string;
  secret: string;
  server: string;
  farm: number;
  title: string;
  url_l?: string;   // URL for the large image size
  width_l?: number; // Width of the large image
  height_l?: number;// Height of the large image
}

// The shape of the entire Flickr API response.
 interface FlickrApiResponse {
  photos: {
    page: number;
    pages: number;
    perpage: number;
    total: number;
    photo: FlickrPhoto[];
  };
  stat: string;
}

const API_KEY = process.env.FLICKR_API_KEY;

export async function fetchImages({ page = 1, limit = 20 }): Promise<Photo[]> {
  if (!API_KEY) {
    throw new Error("Flickr API key is not configured.");
  }

  // Construct the Flickr API URL
  const flickrApiUrl = new URL("https://api.flickr.com/services/rest/");
  flickrApiUrl.searchParams.set("method", "flickr.interestingness.getList");
  flickrApiUrl.searchParams.set("api_key", API_KEY);
  flickrApiUrl.searchParams.set("per_page", String(limit));
  flickrApiUrl.searchParams.set("page", String(page));
  // 'extras' is crucial for getting the image URL and dimensions directly
  flickrApiUrl.searchParams.set("extras", "url_l,owner_name"); 
  flickrApiUrl.searchParams.set("format", "json");
  flickrApiUrl.searchParams.set("nojsoncallback", "1");

  try {
    const response = await fetch(flickrApiUrl.toString());
    if (!response.ok) {
      throw new Error(`Flickr API error: ${response.statusText}`);
    }
    const data: FlickrApiResponse = await response.json();

    if (data.stat !== 'ok') {
      throw new Error("Flickr API did not return a successful response.");
    }

    // Map the Flickr data to our application's Photo type
    // We filter out any photos that don't have the large size available
    const photos: Photo[] = data.photos.photo
      .filter(p => p.url_l && p.width_l && p.height_l)
      .map(p => ({
        id: p.id,
        src: p.url_l!,
        width: p.width_l!,
        height: p.height_l!,
        alt: p.title,
      }));
      
    return photos;

  } catch (error) {
    console.error("Failed to fetch images from Flickr:", error);
    return []; // Return an empty array on error to prevent crashes
  }
}