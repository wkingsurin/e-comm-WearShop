import { getFavorites } from "@/features/favorites/services/favorites.service";
import { FavoritesClient } from "./client";
import getCurrentUser from "@/lib/auth/get-current-user";

export default async function Favorites() {
  const user = await getCurrentUser();

  const favorites = user ? await getFavorites(user.id) : undefined;

  return <FavoritesClient initialData={favorites} />;
}
