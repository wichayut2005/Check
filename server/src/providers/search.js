// Marketplace adapters belong here. Only add sources backed by an approved API
// and credentials; never silently present sample data as live offers.
const providers = [];

export function getProviderStatus() {
  return providers.map(({ name }) => ({ name, configured: true }));
}

export async function searchProducts(query) {
  const responses = await Promise.allSettled(
    providers.map((provider) => provider.search(query)),
  );

  const results = responses.flatMap((response) =>
    response.status === 'fulfilled' ? response.value : [],
  );

  return results.sort((a, b) => a.price - b.price);
}
