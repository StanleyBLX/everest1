import { useQuery } from "@tanstack/react-query";
import { MENU_ITEMS, MENU_CATEGORIES } from "@/data/menu";

// A mock hook to simulate fetching menu data from an API
// This ensures the application is architected correctly for a real backend
export function useMenu() {
  return useQuery({
    queryKey: ["/api/menu"],
    queryFn: async () => {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 300));
      return {
        categories: MENU_CATEGORIES,
        items: MENU_ITEMS,
      };
    },
  });
}

export function usePopularItems() {
  return useQuery({
    queryKey: ["/api/menu/popular"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 200));
      return MENU_ITEMS.filter((item) => item.popular);
    },
  });
}
