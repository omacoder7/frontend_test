const DEFAULT_IMAGE_NAME = "portfolio-default.png";

export const DEFAULT_PORTFOLIO_IMAGE = `/portfolio-default.png`;

export function isDefaultPortfolioImage(src?: string | null) {
  if (!src) return false;

  return src.includes(DEFAULT_IMAGE_NAME);
}

