import type { Artwork } from "../types/artwork";

export const fetchArtworks = async (page: number, limit: number) => {
  const res = await fetch(
    `https://api.artic.edu/api/v1/artworks?page=${page}&limit=${limit}`
  );

  const data = await res.json();

  return {
    artworks: data.data as Artwork[],
    total: data.pagination.total
  };
};