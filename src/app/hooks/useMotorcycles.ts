import { useCallback, useEffect, useState } from "react";
import type { Motorcycle } from "../data/motorcycles";
import {
  fetchAllMotorcycles,
  fetchCatalogMotorcycles,
  fetchPublishedMotorcycles,
  getMockAll,
  getMockCatalog,
  getMockPublished,
} from "../services/motorcycles.service";

type PublicScope = "catalog" | "published";

export function usePublicMotorcycles(scope: PublicScope = "catalog") {
  const [motos, setMotos] = useState<Motorcycle[]>([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<"supabase" | "mock">("mock");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data =
        scope === "published"
          ? await fetchPublishedMotorcycles()
          : await fetchCatalogMotorcycles();
      setMotos(data);
      setSource("supabase");
    } catch {
      setMotos(scope === "published" ? getMockPublished() : getMockCatalog());
      setSource("mock");
    } finally {
      setLoading(false);
    }
  }, [scope]);

  useEffect(() => {
    load();
  }, [load]);

  return { motos, loading, source, refetch: load };
}

export function useAdminMotorcycles() {
  const [motos, setMotos] = useState<Motorcycle[]>([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<"supabase" | "mock">("mock");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchAllMotorcycles();
      setMotos(data);
      setSource("supabase");
    } catch {
      setMotos(getMockAll());
      setSource("mock");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { motos, setMotos, loading, source, refetch: load };
}
