/** @returns {Promise<Array<{id:string,title:string,year:number,image:string,price:number}>>} */
export async function loadVehicles() {
  const res = await fetch("data/vehicles.json");
  if (!res.ok) {
    throw new Error("Failed to load inventory");
  }
  return res.json();
}

/** @param {number} n */
export function formatPrice(n) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}
