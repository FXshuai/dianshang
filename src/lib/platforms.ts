export type Platform = {
  id:
    | "oopbuy"
    | "hoobuy"
    | "acbuy"
    | "allchinabuy"
    | "cssbuy"
    | "kameymall"
    | "joyagoo"
    | "mulebuy"
    | "kakobuy"
    | "ponybuy";
  name: string;
  // Placeholder: replace with your real purchase URLs later.
  baseUrl: string;
};

export const platforms: Platform[] = [
  { id: "oopbuy", name: "oopbuy", baseUrl: "https://oopbuy.com" },
  { id: "hoobuy", name: "hoobuy", baseUrl: "https://hoobuy.com" },
  { id: "acbuy", name: "acbuy", baseUrl: "https://acbuy.com" },
  { id: "allchinabuy", name: "allchinabuy", baseUrl: "https://allchinabuy.com" },
  { id: "cssbuy", name: "cssbuy", baseUrl: "https://cssbuy.com" },
  { id: "kameymall", name: "kameymall", baseUrl: "https://kameymall.com" },
  { id: "joyagoo", name: "joyagoo", baseUrl: "https://joyagoo.com" },
  { id: "mulebuy", name: "mulebuy", baseUrl: "https://mulebuy.com" },
  { id: "kakobuy", name: "kakobuy", baseUrl: "https://kakobuy.com" },
  { id: "ponybuy", name: "ponybuy", baseUrl: "https://ponybuy.com" },
];

export function buildPlatformLink(baseUrl: string, productSlug: string) {
  // For now, just attach product slug as a query param.
  // Replace with the exact platform deep-link rules later.
  const url = new URL(baseUrl);
  url.searchParams.set("product", productSlug);
  return url.toString();
}

