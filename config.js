/**
 * ============================================================================
 *  EBOOK LANDING PAGE — CENTRAL CONFIGURATION
 *  Edit values below to connect your real payment link, downloads,
 *  support email, and analytics without touching HTML markup.
 * ============================================================================
 */
window.SITE_CONFIG = {
  // Brand & Product
  brandName: 'NextGen Digital Products',
  productTitle: '2027 में Online Income कैसे शुरू करें? – Beginner Action Guide',
  productId: 'online-income-guide-2027',
  currency: 'INR',
  offerPrice: 99,

  // Only set originalPrice to a number (e.g., 299) if it was a GENUINE previous price.
  // Leave as null to avoid showing any strike-through discount.
  originalPrice: null,

  // Payment Checkout URL (e.g., Razorpay Payment Page, Superprofile, Cosmofeed, Cashfree)
  // Leave empty ('') to show the built-in setup placeholder modal instead of a broken link.
  checkoutUrl: 'https://superprofile.bio/vp/6b2bf3fa65525d0007d5b54e',

  // Digital delivery URLs used on thank-you.html (replace with signed/hosted PDF links)
  ebookDownloadUrl: '',
  bonusTrackerDownloadUrl: '',
  bonusPromptsDownloadUrl: '',

  // Support / Contact Info (replace with your real business email / WhatsApp)
  supportEmail: 'support@example.com',
  supportNote: 'Response typically within 24–48 business hours',
  businessLocation: 'India',

  // Optional genuine offer deadline note (leave empty for no urgency text)
  // Example: 'Launch pricing valid until 31 Jan 2027'
  genuineDeadlineNote: '',

  // Analytics Placeholders (leave empty '' until you add your real IDs)
  metaPixelId: '',      // e.g., '1234567890123456'
  ga4MeasurementId: '', // e.g., 'G-XXXXXXXXXX'

  // Optional VERIFIED live purchase notifications API endpoint.
  // MUST return JSON: { message: "A new order was received", timeAgo: "2m ago" }
  // Leave empty ('') to show only the static honest trust message.
  liveOrdersEndpoint: '',

  // Last updated date for legal pages
  legalUpdatedDate: '23 December 2026'
};
