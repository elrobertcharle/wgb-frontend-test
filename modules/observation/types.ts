// // services/flickr.ts
// export interface Photo {
//   id: string;
//   src: string;
//   width: number;
//   height: number;
//   alt: string;
// }

// // The shape of the photo object directly from the Flickr API response.
// interface FlickrPhoto {
//   id: string;
//   secret: string;
//   server: string;
//   farm: number;
//   title: string;
//   url_l?: string;   // URL for the large image size
//   width_l?: number; // Width of the large image
//   height_l?: number;// Height of the large image
// }

// // The shape of the entire Flickr API response.
// export interface FlickrApiResponse {
//   photos: {
//     page: number;
//     pages: number;
//     perpage: number;
//     total: number;
//     photo: FlickrPhoto[];
//   };
//   stat: string;
// }

// /lib/types.ts

// The basic photo object from your API service
export interface Photo {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
}

// A photo that has been processed by the layout algorithm
export interface LayoutPhoto<TPhoto extends Photo = Photo> {
  photo: TPhoto;
  index: number;
  width: number;
  height: number;
  top?: number;
  left?: number;
}

// A track (row or column) of photos in the layout
export interface Track<TPhoto extends Photo = Photo> {
  photos: LayoutPhoto<TPhoto>[];
}

// The complete layout model returned by the computation functions
export interface LayoutModel<TPhoto extends Photo = Photo> {
  spacing: number;
  padding: number;
  containerWidth: number;
  tracks: Track<TPhoto>[];
  horizontal: boolean; // true for rows, false for columns/masonry
}