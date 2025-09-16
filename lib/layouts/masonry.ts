
// /lib/layouts/masonry.ts

import { Photo, LayoutModel } from '@/modules/observation/types'; // Adjust path to your types if needed
import { ratio } from './rows'; // Assumes ratio function is exported from rows.ts

export default function computeMasonryLayout<TPhoto extends Photo>(
  photos: TPhoto[],
  spacing: number,
  padding: number,
  containerWidth: number,
  columns: number,
): LayoutModel<TPhoto> | undefined {
  if (!containerWidth) return undefined;

  const columnWidth = (containerWidth - (columns - 1) * spacing - 2 * padding * columns) / columns;
  
  if (columnWidth <= 0) return undefined;

  const columnHeights = Array(columns).fill(0);
  const tracks = Array.from({ length: columns }, () => ({ photos: [] as any[] }));

  photos.forEach((photo, index) => {
    const photoHeight = columnWidth / ratio(photo);

    // Find the shortest column
    const shortestColumnIndex = columnHeights.indexOf(Math.min(...columnHeights));

    const top = columnHeights[shortestColumnIndex];
    columnHeights[shortestColumnIndex] += photoHeight + spacing;

    tracks[shortestColumnIndex].photos.push({
      photo,
      index,
      width: columnWidth,
      height: photoHeight,
      top,
      left: shortestColumnIndex * (columnWidth + spacing) + padding,
    });
  });

  return { spacing, padding, containerWidth, tracks, horizontal: false };
}