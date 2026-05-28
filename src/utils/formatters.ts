export const formatINR = (n: number): string => {
  const abs = Math.abs(n);
  let str: string;
  if (abs >= 10_000_000) str = (abs / 10_000_000).toFixed(2) + " Cr";
  else if (abs >= 100_000) str = (abs / 100_000).toFixed(2) + " L";
  else if (abs >= 1_000) str = (abs / 1_000).toFixed(2) + "K";
  else str = abs.toFixed(2);
  return (n < 0 ? "-" : "") + "₹" + str;
};

export const formatINRFull = (n: number): string =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

export const formatNumber = (n: number, decimals = 4): string =>
  n.toLocaleString("en-IN", { maximumFractionDigits: decimals });
