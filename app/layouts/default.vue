<template>
  <UApp>
    <!-- PWA Splash Screen -->
    <PWASplashScreen />

    <!-- Responsive Header with mobile-first navigation -->
    <ResponsiveHeader />

    <!-- Main content area with mobile-first padding -->
    <UMain class="mobile-container mobile-padding">
      <NuxtPage />
    </UMain>

    <!-- Mobile Bottom Navigation (bottom navigation for mobile) -->
    <MobileNavigation />

    <!-- PWA Install Prompt -->
    <PWAInstallPrompt />

    <!-- Offline Status Banner -->
    <OfflineStatusBanner />

    <!-- PWA Update Notification -->
    <PWAUpdateNotification />

    <!-- Footer with mobile-optimized layout -->
    <UFooter
      class="mobile-padding"
      style="border-top: 1px solid #e5e7eb; background-color: white"
    >
      <template #left>
        <div
          class="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4"
        >
          <p class="text-sm" style="color: #6b7280">
            © {{ new Date().getFullYear() }} Frank's Livery
          </p>
          <div class="flex items-center space-x-4 text-sm">
            <NuxtLink
              to="/privacy"
              class="hover:text-primary-600"
              style="color: #6b7280"
            >
              Privacy Policy
            </NuxtLink>
            <NuxtLink
              to="/terms"
              class="hover:text-primary-600"
              style="color: #6b7280"
            >
              Terms of Service
            </NuxtLink>
          </div>
        </div>
      </template>

      <template #right>
        <div class="flex items-center space-x-3">
          <!-- Social Media Links -->
          <UButton
            to="https://facebook.com/frankslivery"
            target="_blank"
            icon="i-simple-icons-facebook"
            aria-label="Follow us on Facebook"
            color="neutral"
            variant="ghost"
            size="sm"
            class="mobile-button"
          />
          <UButton
            to="https://instagram.com/frankslivery"
            target="_blank"
            icon="i-simple-icons-instagram"
            aria-label="Follow us on Instagram"
            color="neutral"
            variant="ghost"
            size="sm"
            class="mobile-button"
          />

          <!-- Emergency Contact -->
          <UButton
            to="tel:+1234567890"
            icon="i-lucide-phone"
            aria-label="Emergency contact"
            color="error"
            variant="ghost"
            size="sm"
            class="mobile-button"
          />
        </div>
      </template>
    </UFooter>
  </UApp>
</template>

<script setup>
// Mobile-first and PWA optimized head configuration
const title = "Frank's Livery - Paddlesports Rentals & Boat Rentals";
const description =
  "Your go-to destination for kayak, canoe, paddleboard, and boat rentals. Located in the heart of beautiful waterways, we provide quality equipment and expert guidance for all your paddling adventures.";

useHead({
  meta: [
    // Mobile-first viewport configuration
    {
      name: "viewport",
      content: "width=device-width, initial-scale=1, viewport-fit=cover",
    },

    // PWA meta tags
    { name: "mobile-web-app-capable", content: "yes" },
    { name: "apple-mobile-web-app-capable", content: "yes" },
    { name: "apple-mobile-web-app-status-bar-style", content: "default" },
    { name: "apple-mobile-web-app-title", content: "Frank's Livery" },

    // Theme colors for mobile browsers
    { name: "theme-color", content: "#0ea5e9" },
    { name: "msapplication-TileColor", content: "#0ea5e9" },

    // Performance and mobile optimization
    { name: "format-detection", content: "telephone=yes" },
    { name: "HandheldFriendly", content: "true" },
    { name: "MobileOptimized", content: "320" },
  ],
  link: [
    { rel: "icon", href: "/favicon.ico" },

    // Apple touch icons for PWA
    {
      rel: "apple-touch-icon",
      sizes: "180x180",
      href: "/apple-touch-icon.png",
    },
    {
      rel: "icon",
      type: "image/png",
      sizes: "32x32",
      href: "/favicon-32x32.png",
    },
    {
      rel: "icon",
      type: "image/png",
      sizes: "16x16",
      href: "/favicon-16x16.png",
    },

    // Preconnect to external resources for performance
    { rel: "preconnect", href: "https://fonts.googleapis.com" },
    { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
  ],
  script: [
    // Structured data for local business (helps with local SEO)
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Frank's Livery",
        "description": description,
        "url": "https://frankslivery.com",
        "telephone": "+1-234-567-8900",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "123 Waterfront Drive",
          "addressLocality": "Riverside",
          "addressRegion": "State",
          "postalCode": "12345",
          "addressCountry": "US",
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "40.7128",
          "longitude": "-74.0060",
        },
        "openingHours": ["Mo-Su 08:00-18:00"],
        "priceRange": "$",
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Paddlesports Rentals",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Kayak Rental",
              },
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Canoe Rental",
              },
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Paddleboard Rental",
              },
            },
          ],
        },
      }),
    },
  ],
  htmlAttrs: {
    lang: "en",
  },
});

// SEO and social media optimization
useSeoMeta({
  title,
  description,
  "ogTitle": title,
  "ogDescription": description,
  "ogType": "website",
  "ogLocale": "en_US",
  "ogSiteName": "Frank's Livery",

  // Twitter Card optimization
  "twitterCard": "summary_large_image",
  "twitterTitle": title,
  "twitterDescription": description,

  // Local business structured data
  "robots": "index,follow",
  "author": "Frank's Livery",

  // Mobile-specific meta
  "apple-mobile-web-app-title": "Frank's Livery",
});
</script>
