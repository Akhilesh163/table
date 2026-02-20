import { useEffect, useState } from "react";
import { fetchArtworks } from "../api/artworks";
import type { Artwork } from "../types/artwork";

export const useArtworks = (page: number, rows: number) => {
  const [data, setData] = useState<Artwork[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
            const loadData = async () => {
      setLoading(true);
           const result = await fetchArtworks(page, rows);
            setData(result.artworks);
            setTotal(result.total);
               setLoading(false);};
            loadData();}, [page, rows]);
            return { data, total, loading };
          };