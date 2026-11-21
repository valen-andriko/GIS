// up to `digits` decimals
export function formatNumber(value, locale, digits = 1) {
  return Number(value).toLocaleString(locale, {
    maximumFractionDigits: digits,
  });
}

// exactly `digits` decimals
export function formatFixed(value, locale, digits = 2) {
  return Number(value).toLocaleString(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}
