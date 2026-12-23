import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "nebraska-kde-cloud-attached.trycloudflare.com",
  ],
  images: {
    unoptimized: process.env.NODE_ENV === "development",

    // remotePatterns: [new URL('https://web-assets-buckets.s3.ap-south-1.amazonaws.com/**')],
    remotePatterns: [new URL('https://cdn.eveready.in/**')],
  },
  env: {
    API_ENDPOINT: process.env.API_ENDPOINT,
    MEDIA_URL: process.env.MEDIA_URL,
    ACCESS_KEY: process.env.ACCESS_KEY,
    NEXT_PUBLIC_MEDIA_URL: process.env.NEXT_PUBLIC_MEDIA_URL,
    GOOGLE_PROJECT_ID: process.env.GOOGLE_PROJECT_ID,
    GOOGLE_KEY_FILE: process.env.GOOGLE_KEY_FILE

  },
  trailingSlash: true,
   async redirects() {
    return [
     

      {
        source: "/about-us/powering-process/",
        destination: "/about-us/powering-progress/",
        permanent: true,
      },
      {
        source: "/lighting/",
        destination: "/products/lighting/",
        
        permanent: true,
      },
      {
        source: "/products/",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/products/ligthing/5w-led-bulb/",
        destination: "/products/lighting/5w-led-bulb/",
        permanent: true,
      },
      {
        source: "/products/ligthing/aristocrat-f/",
        destination: "/products/lighting/aristocrat-f/",
        permanent: true,
      },
      {
        source: "/products/ligthing/aristocrat-r/",
        destination: "/products/lighting/aristocrat-r/",
        permanent: true,
      },
      {
        source: "/products/ligthing/aristocrat-s-bb/",
        destination: "/products/lighting/aristocrat-s-bb/",
        permanent: true,
      },
      {
        source: "/products/ligthing/aristocrat-td/",
        destination: "/products/lighting/aristocrat-td/",
        permanent: true,
      },
      {
        source: "/products/ligthing/aristocrat-ud/",
        destination: "/products/lighting/aristocrat-ud/",
        permanent: true,
      },
      {
        source: "/products/ligthing/beacon-bollard/",
        destination: "/products/lighting/beacon-bollard/",
        permanent: true,
      },
      {
        source: "/products/ligthing/c-type-bollard/",
        destination: "/products/lighting/c-type-bollard/",
        permanent: true,
      },
      {
        source: "/products/ligthing/citylite-bt/",
        destination: "/products/lighting/citylite-bt/",
        permanent: true,
      },
      {
        source: "/products/ligthing/citylite-he/",
        destination: "/products/lighting/citylite-he/",
        permanent: true,
      },
      {
        source: "/products/ligthing/citylite-max/",
        destination: "/products/lighting/citylite-max/",
        permanent: true,
      },
      {
        source: "/products/ligthing/citylite-mid/",
        destination: "/products/lighting/citylite-mid/",
        permanent: true,
      },
      {
        source: "/products/ligthing/citylite-mini/",
        destination: "/products/lighting/citylite-mini/",
        permanent: true,
      },
      {
        source: "/products/ligthing/citylite-pc-nhai/",
        destination: "/products/lighting/citylite-pc-nhai/",
        permanent: true,
      },
      {
        source: "/products/ligthing/citylite-pc/",
        destination: "/products/lighting/citylite-pc/",
        permanent: true,
      },
      {
        source: "/products/ligthing/cleanz---b-1x1/",
        destination: "/products/lighting/cleanz---b-1x1/",
        permanent: true,
      },
      {
        source: "/products/ligthing/cleanz---b-1x2/",
        destination: "/products/lighting/cleanz---b-1x2/",
        permanent: true,
      },
      {
        source: "/products/ligthing/cleanz---b-2x2/",
        destination: "/products/lighting/cleanz---b-2x2/",
        permanent: true,
      },
      {
        source: "/products/ligthing/cleanz---t/",
        destination: "/products/lighting/cleanz---t/",
        permanent: true,
      },
      {
        source: "/products/ligthing/cylindrical-column-light/",
        destination: "/products/lighting/cylindrical-column-light/",
        permanent: true,
      },
      {
        source: "/products/ligthing/decorative-pole/",
        destination: "/products/lighting/decorative-pole/",
        permanent: true,
      },
      {
        source: "/products/ligthing/easylite-box/",
        destination: "/products/lighting/easylite-box/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/easylite-led-aluminium-al-batten-with-sensor/",
        destination:
          "/products/lighting/easylite-led-aluminium-al-batten-with-sensor/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-3-in1-led-batten---trio-20w/",
        destination: "/products/lighting/eveready-3-in1-led-batten---trio-20w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-3cct-led-panel-trio-15w/",
        destination: "/products/lighting/eveready-3cct-led-panel-trio-15w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-3cct-led-panel-trio-6w/",
        destination: "/products/lighting/eveready-3cct-led-panel-trio-6w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-all-rounder-bulb-lumoshift-15w/",
        destination:
          "/products/lighting/eveready-all-rounder-bulb-lumoshift-15w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-aluminium-led-panel-vesta-10w/",
        destination:
          "/products/lighting/eveready-aluminium-led-panel-vesta-10w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-aluminium-led-panel-vesta-15w/",
        destination:
          "/products/lighting/eveready-aluminium-led-panel-vesta-15w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-aluminium-led-panel-vesta-22w/",
        destination:
          "/products/lighting/eveready-aluminium-led-panel-vesta-22w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-aluminium-led-panel-vesta-5w/",
        destination:
          "/products/lighting/eveready-aluminium-led-panel-vesta-5w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-colour-led-bulb-neonix-9w/",
        destination: "/products/lighting/eveready-colour-led-bulb-neonix-9w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-dazzle-deco-bulb-25w/",
        destination: "/products/lighting/eveready-dazzle-deco-bulb-25w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-deco-led-bulb-05w/",
        destination: "/products/lighting/eveready-deco-led-bulb-05w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-emergency-led-batten-10w/",
        destination: "/products/lighting/eveready-emergency-led-batten-10w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-emergency-led-bulb-hammer-emergency-30w/",
        destination:
          "/products/lighting/eveready-emergency-led-bulb-hammer-emergency-30w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-emergency-led-bulb-instacharge-10w/",
        destination:
          "/products/lighting/eveready-emergency-led-bulb-instacharge-10w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-emergency-led-bulb-neo-12w/",
        destination: "/products/lighting/eveready-emergency-led-bulb-neo-12w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-emergency-led-bulb-neo-14w/",
        destination: "/products/lighting/eveready-emergency-led-bulb-neo-14w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-emergency-led-bulb-neo-9w/",
        destination: "/products/lighting/eveready-emergency-led-bulb-neo-9w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-emergency-led-bulb-xtrabright-14w/",
        destination:
          "/products/lighting/eveready-emergency-led-bulb-xtrabright-14w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-emergency-led-bulb-xtrabright-23w/",
        destination:
          "/products/lighting/eveready-emergency-led-bulb-xtrabright-23w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-hammer-led-bulb-30w/",
        destination: "/products/lighting/eveready-hammer-led-bulb-30w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-hammer-led-bulb-40w/",
        destination: "/products/lighting/eveready-hammer-led-bulb-40w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-hammer-led-bulb-50w/",
        destination: "/products/lighting/eveready-hammer-led-bulb-50w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-hammer-led-bulb-60w/",
        destination: "/products/lighting/eveready-hammer-led-bulb-60w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-2x2-panel-with-clamp-36w/",
        destination:
          "/products/lighting/eveready-led-2x2-panel-with-clamp-36w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-2x2-panel-without-clamp-36w/",
        destination:
          "/products/lighting/eveready-led-2x2-panel-without-clamp-36w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-backlit-panel-lumaglow-10w/",
        destination:
          "/products/lighting/eveready-led-backlit-panel-lumaglow-10w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-backlit-panel-lumaglow-15w/",
        destination:
          "/products/lighting/eveready-led-backlit-panel-lumaglow-15w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-backlit-panel-lumaglow-22w/",
        destination:
          "/products/lighting/eveready-led-backlit-panel-lumaglow-22w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-backlit-panel-lumaglow-6w/",
        destination:
          "/products/lighting/eveready-led-backlit-panel-lumaglow-6w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-batten---ultraslim-10w/",
        destination: "/products/lighting/eveready-led-batten---ultraslim-10w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-batten---ultraslim-20w/",
        destination: "/products/lighting/eveready-led-batten---ultraslim-20w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-batten---ultraslim-5w/",
        destination: "/products/lighting/eveready-led-batten---ultraslim-5w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-batten-metaprima-40w/",
        destination: "/products/lighting/eveready-led-batten-metaprima-40w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-batten-superbright-mini-20w/",
        destination:
          "/products/lighting/eveready-led-batten-superbright-mini-20w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-batten-ultrabright-25w/",
        destination: "/products/lighting/eveready-led-batten-ultrabright-25w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-batten-ultrabright-50w/",
        destination: "/products/lighting/eveready-led-batten-ultrabright-50w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-batten-xtrabright-30w/",
        destination: "/products/lighting/eveready-led-batten-xtrabright-30w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-batten-xtrabright-36w/",
        destination: "/products/lighting/eveready-led-batten-xtrabright-36w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-bulb-10w/",
        destination: "/products/lighting/eveready-led-bulb-10w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-bulb-12w/",
        destination: "/products/lighting/eveready-led-bulb-12w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-bulb-14w/",
        destination: "/products/lighting/eveready-led-bulb-14w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-bulb-18w/",
        destination: "/products/lighting/eveready-led-bulb-18w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-bulb-20w/",
        destination: "/products/lighting/eveready-led-bulb-20w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-bulb-23w/",
        destination: "/products/lighting/eveready-led-bulb-23w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-bulb-29w/",
        destination: "/products/lighting/eveready-led-bulb-29w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-bulb-7w/",
        destination: "/products/lighting/eveready-led-bulb-7w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-bulb-9w/",
        destination: "/products/lighting/eveready-led-bulb-9w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-downlight-8w/",
        destination: "/products/lighting/eveready-led-downlight-8w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-downlight-hilite-ez-12w/",
        destination: "/products/lighting/eveready-led-downlight-hilite-ez-12w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-downlight-hilite-ez-3w/",
        destination: "/products/lighting/eveready-led-downlight-hilite-ez-3w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-downlight-hilite-ez-6w/",
        destination: "/products/lighting/eveready-led-downlight-hilite-ez-6w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-downlight-hilite-ez-9w/",
        destination: "/products/lighting/eveready-led-downlight-hilite-ez-9w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-downlight-mini-3w/",
        destination: "/products/lighting/eveready-led-downlight-mini-3w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-downlight-mini-5w/",
        destination: "/products/lighting/eveready-led-downlight-mini-5w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-downlight-spot-light-2w/",
        destination: "/products/lighting/eveready-led-downlight-spot-light-2w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-downlight-trio-3w/",
        destination: "/products/lighting/eveready-led-downlight-trio-3w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-downlight-trio-5w/",
        destination: "/products/lighting/eveready-led-downlight-trio-5w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-downlight-vistralite-10w/",
        destination:
          "/products/lighting/eveready-led-downlight-vistralite-10w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-downlight-vistralite-12w/",
        destination:
          "/products/lighting/eveready-led-downlight-vistralite-12w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-led-dual-cob-downlight-lumaduo-12w/",
        destination:
          "/products/lighting/eveready-led-dual-cob-downlight-lumaduo-12w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-led-dual-cob-downlight-lumaduo-18w/",
        destination:
          "/products/lighting/eveready-led-dual-cob-downlight-lumaduo-18w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-led-dual-cob-downlight-lumaduo-7w/",
        destination:
          "/products/lighting/eveready-led-dual-cob-downlight-lumaduo-7w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-edgelit-panel-leios-10w/",
        destination: "/products/lighting/eveready-led-edgelit-panel-leios-10w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-edgelit-panel-leios-12w/",
        destination: "/products/lighting/eveready-led-edgelit-panel-leios-12w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-edgelit-panel-leios-15w/",
        destination: "/products/lighting/eveready-led-edgelit-panel-leios-15w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-edgelit-panel-leios-20w/",
        destination: "/products/lighting/eveready-led-edgelit-panel-leios-20w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-edgelit-panel-leios-6w/",
        destination: "/products/lighting/eveready-led-edgelit-panel-leios-6w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-flood-light-gemini-100w/",
        destination: "/products/lighting/eveready-led-flood-light-gemini-100w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-flood-light-gemini-150w/",
        destination: "/products/lighting/eveready-led-flood-light-gemini-150w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-flood-light-gemini-30w/",
        destination: "/products/lighting/eveready-led-flood-light-gemini-30w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-flood-light-gemini-50w/",
        destination: "/products/lighting/eveready-led-flood-light-gemini-50w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-rope-light-45m/",
        destination: "/products/lighting/eveready-led-rope-light-45m/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-streelight-pro-15w/",
        destination: "/products/lighting/eveready-led-streelight-pro-15w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-streelight-pro-25w/",
        destination: "/products/lighting/eveready-led-streelight-pro-25w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-streelight-pro-30w/",
        destination: "/products/lighting/eveready-led-streelight-pro-30w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-streelight-pro-50w/",
        destination: "/products/lighting/eveready-led-streelight-pro-50w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-strip-driver-10a/",
        destination: "/products/lighting/eveready-led-strip-driver-10a/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-strip-driver-5a/",
        destination: "/products/lighting/eveready-led-strip-driver-5a/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-strip-light-cosmo-80w/",
        destination: "/products/lighting/eveready-led-strip-light-cosmo-80w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-surface-panel-rigel-15w/",
        destination: "/products/lighting/eveready-led-surface-panel-rigel-15w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-surface-panel-rigel-8w/",
        destination: "/products/lighting/eveready-led-surface-panel-rigel-8w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-surface-striker-rigel-3w/",
        destination:
          "/products/lighting/eveready-led-surface-striker-rigel-3w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-surface-striker-rigel-5w/",
        destination:
          "/products/lighting/eveready-led-surface-striker-rigel-5w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-led-t--bulb-10w/",
        destination: "/products/lighting/eveready-led-t--bulb-10w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-led-tiltable-cob-downlight-lumatilt-12w/",
        destination:
          "/products/lighting/eveready-led-tiltable-cob-downlight-lumatilt-12w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-led-tiltable-cob-downlight-lumatilt-15w/",
        destination:
          "/products/lighting/eveready-led-tiltable-cob-downlight-lumatilt-15w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-led-tiltable-cob-downlight-lumatilt-18w/",
        destination:
          "/products/lighting/eveready-led-tiltable-cob-downlight-lumatilt-18w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-led-tiltable-cob-downlight-lumatilt-24w/",
        destination:
          "/products/lighting/eveready-led-tiltable-cob-downlight-lumatilt-24w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-led-tiltable-cob-downlight-lumatilt-30w/",
        destination:
          "/products/lighting/eveready-led-tiltable-cob-downlight-lumatilt-30w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-led-tiltable-cob-downlight-lumatilt-3w/",
        destination:
          "/products/lighting/eveready-led-tiltable-cob-downlight-lumatilt-3w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-led-tiltable-cob-downlight-lumatilt-7w/",
        destination:
          "/products/lighting/eveready-led-tiltable-cob-downlight-lumatilt-7w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-led-tiltable-cob-downlight-lumatilt-9w/",
        destination:
          "/products/lighting/eveready-led-tiltable-cob-downlight-lumatilt-9w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-motion-sensor-batten-sense-glow-20w/",
        destination:
          "/products/lighting/eveready-motion-sensor-batten-sense-glow-20w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-motion-sensor-bulb-sense-glow-9w/",
        destination:
          "/products/lighting/eveready-motion-sensor-bulb-sense-glow-9w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-multicolour-led-panel-colourwave-12w/",
        destination:
          "/products/lighting/eveready-multicolour-led-panel-colourwave-12w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-multicolour-led-panel-colourwave-6w/",
        destination:
          "/products/lighting/eveready-multicolour-led-panel-colourwave-6w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-plug-deco-bulb-05w/",
        destination: "/products/lighting/eveready-plug-deco-bulb-05w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-ultima-led-recess-downlight-fusion-15w/",
        destination:
          "/products/lighting/eveready-ultima-led-recess-downlight-fusion-15w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-ultima-led-recess-downlight-fusion-8w/",
        destination:
          "/products/lighting/eveready-ultima-led-recess-downlight-fusion-8w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-ultima-led-surface-downlight-orion-12w/",
        destination:
          "/products/lighting/eveready-ultima-led-surface-downlight-orion-12w/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-ultima-led-surface-downlight-orion-7w/",
        destination:
          "/products/lighting/eveready-ultima-led-surface-downlight-orion-7w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-ultima-led-tracklight-lyric-12w/",
        destination:
          "/products/lighting/eveready-ultima-led-tracklight-lyric-12w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-ultima-led-tracklight-lyric-20w/",
        destination:
          "/products/lighting/eveready-ultima-led-tracklight-lyric-20w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-ultima-led-tracklight-lyric-30w/",
        destination:
          "/products/lighting/eveready-ultima-led-tracklight-lyric-30w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-ultima-led-tracklight-lyric-40w/",
        destination:
          "/products/lighting/eveready-ultima-led-tracklight-lyric-40w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-utsav-led-bubble-string-lights/",
        destination:
          "/products/lighting/eveready-utsav-led-bubble-string-lights/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-utsav-led-curtain-light-sphere/",
        destination:
          "/products/lighting/eveready-utsav-led-curtain-light-sphere/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-utsav-led-curtain-light-star/",
        destination:
          "/products/lighting/eveready-utsav-led-curtain-light-star/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-utsav-led-curtain-light-waterfall/",
        destination:
          "/products/lighting/eveready-utsav-led-curtain-light-waterfall/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-utsav-led-ladi-light-10m-rg-rb-8-mm/",
        destination:
          "/products/lighting/eveready-utsav-led-ladi-light-10m-rg-rb-8-mm/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-utsav-led-ladi-light-10m-rg-rb/",
        destination:
          "/products/lighting/eveready-utsav-led-ladi-light-10m-rg-rb/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-utsav-led-lantern-string-lights/",
        destination:
          "/products/lighting/eveready-utsav-led-lantern-string-lights/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-utsav-led-pixel-ladi-light-10m-8-mm/",
        destination:
          "/products/lighting/eveready-utsav-led-pixel-ladi-light-10m-8-mm/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-utsav-led-pixel-ladi-light-10m/",
        destination:
          "/products/lighting/eveready-utsav-led-pixel-ladi-light-10m/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-utsav-led-pixel-ladi-light-15-m/",
        destination:
          "/products/lighting/eveready-utsav-led-pixel-ladi-light-15-m/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/eveready-utsav-led-rice-light-with-3-aa-battery/",
        destination:
          "/products/lighting/eveready-utsav-led-rice-light-with-3-aa-battery/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-utsav-led-rice-lights-with-cork/",
        destination:
          "/products/lighting/eveready-utsav-led-rice-lights-with-cork/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-utsav-led-string-light-crystal/",
        destination:
          "/products/lighting/eveready-utsav-led-string-light-crystal/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-utsav-led-string-light-droplet/",
        destination:
          "/products/lighting/eveready-utsav-led-string-light-droplet/",
        permanent: true,
      },
      {
        source: "/products/ligthing/eveready-utsav-led-string-light-drum/",
        destination: "/products/lighting/eveready-utsav-led-string-light-drum/",
        permanent: true,
      },
      {
        source: "/products/ligthing/explorer-l/",
        destination: "/products/lighting/explorer-l/",
        permanent: true,
      },
      {
        source: "/products/ligthing/explorer-n/",
        destination: "/products/lighting/explorer-n/",
        permanent: true,
      },
      {
        source: "/products/ligthing/explorer-pc/",
        destination: "/products/lighting/explorer-pc/",
        permanent: true,
      },
      {
        source: "/products/ligthing/glitz-c-36w/",
        destination: "/products/lighting/glitz-c-36w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/glitz-cd/",
        destination: "/products/lighting/glitz-cd/",
        permanent: true,
      },
      {
        source: "/products/ligthing/glitz-t-36w/",
        destination: "/products/lighting/glitz-t-36w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/glitz-tr/",
        destination: "/products/lighting/glitz-tr/",
        permanent: true,
      },
      {
        source: "/products/ligthing/glitz-w/",
        destination: "/products/lighting/glitz-w/",
        permanent: true,
      },
      {
        source: "/products/ligthing/glorica/",
        destination: "/products/lighting/glorica/",
        permanent: true,
      },
      {
        source: "/products/ligthing/high-mast/",
        destination: "/products/lighting/high-mast/",
        permanent: true,
      },
      {
        source: "/products/ligthing/hilite-d/",
        destination: "/products/lighting/hilite-d/",
        permanent: true,
      },
      {
        source: "/products/ligthing/hilite-l/",
        destination: "/products/lighting/hilite-l/",
        permanent: true,
      },
      {
        source: "/products/ligthing/hilite-t/",
        destination: "/products/lighting/hilite-t/",
        permanent: true,
      },
      {
        source: "/products/ligthing/hilite-tr/",
        destination: "/products/lighting/hilite-tr/",
        permanent: true,
      },
      {
        source: "/products/ligthing/hilite-u/",
        destination: "/products/lighting/hilite-u/",
        permanent: true,
      },
      {
        source: "/products/ligthing/hilite/",
        destination: "/products/lighting/hilite/",
        permanent: true,
      },
      {
        source: "/products/ligthing/holly/",
        destination: "/products/lighting/holly/",
        permanent: true,
      },
      {
        source: "/products/ligthing/horizalite-pc-executive/",
        destination: "/products/lighting/horizalite-pc-executive/",
        permanent: true,
      },
      {
        source: "/products/ligthing/horizalite-pc-ultra/",
        destination: "/products/lighting/horizalite-pc-ultra/",
        permanent: true,
      },
      {
        source: "/products/ligthing/horizalite-ultra/",
        destination: "/products/lighting/horizalite-ultra/",
        permanent: true,
      },
      {
        source: "/products/ligthing/integrated-solar-street-light/",
        destination: "/products/lighting/integrated-solar-street-light/",
        permanent: true,
      },
      {
        source: "/products/ligthing/jasmine/",
        destination: "/products/lighting/jasmine/",
        permanent: true,
      },
      {
        source: "/products/ligthing/led-rope-light---rectifier-kit-driver/",
        destination:
          "/products/lighting/led-rope-light---rectifier-kit-driver/",
        permanent: true,
      },
      {
        source: "/products/ligthing/led-strip-light/",
        destination: "/products/lighting/led-strip-light/",
        permanent: true,
      },
      {
        source: "/products/ligthing/lily-s/",
        destination: "/products/lighting/lily-s/",
        permanent: true,
      },
      {
        source: "/products/ligthing/m-type-bollard/",
        destination: "/products/lighting/m-type-bollard/",
        permanent: true,
      },
      {
        source:
          "/products/ligthing/masterlite-2-x2-1-x-4-with-occupancy-sensor-/",
        destination:
          "/products/lighting/masterlite-2-x2-1-x-4-with-occupancy-sensor-/",
        permanent: true,
      },
      {
        source: "/products/ligthing/masterlite-executive-n-masterlite-bb/",
        destination: "/products/lighting/masterlite-executive-n-masterlite-bb/",
        permanent: true,
      },
      {
        source: "/products/ligthing/masterlite-executive-ns-nsg/",
        destination: "/products/lighting/masterlite-executive-ns-nsg/",
        permanent: true,
      },
      {
        source: "/products/ligthing/masterlite-hx/",
        destination: "/products/lighting/masterlite-hx/",
        permanent: true,
      },
      {
        source: "/products/ligthing/masterlite-tunning-and-dimming/",
        destination: "/products/lighting/masterlite-tunning-and-dimming/",
        permanent: true,
      },
      {
        source: "/products/ligthing/minimight-ii---with-sensor/",
        destination: "/products/lighting/minimight-ii---with-sensor/",
        permanent: true,
      },
      {
        source: "/products/ligthing/minimight-ii/",
        destination: "/products/lighting/minimight-ii/",
        permanent: true,
      },
      {
        source: "/products/ligthing/nulite-d/",
        destination: "/products/lighting/nulite-d/",
        permanent: true,
      },
      {
        source: "/products/ligthing/nulite-f/",
        destination: "/products/lighting/nulite-f/",
        permanent: true,
      },
      {
        source: "/products/ligthing/nulite-nulite-bb/",
        destination: "/products/lighting/nulite-nulite-bb/",
        permanent: true,
      },
      {
        source: "/products/ligthing/nulite-surface/",
        destination: "/products/lighting/nulite-surface/",
        permanent: true,
      },
      {
        source: "/products/ligthing/octogonal-street-pole/",
        destination: "/products/lighting/octogonal-street-pole/",
        permanent: true,
      },
      {
        source: "/products/ligthing/orotip-al/",
        destination: "/products/lighting/orotip-al/",
        permanent: true,
      },
      {
        source: "/products/ligthing/orotip-pc/",
        destination: "/products/lighting/orotip-pc/",
        permanent: true,
      },
      {
        source: "/products/ligthing/pendant-light/",
        destination: "/products/lighting/pendant-light/",
        permanent: true,
      },
      {
        source: "/products/ligthing/perforbay-ii-executive-pc/",
        destination: "/products/lighting/perforbay-ii-executive-pc/",
        permanent: true,
      },
      {
        source: "/products/ligthing/perforbay-ii-ultra-pc-wb/",
        destination: "/products/lighting/perforbay-ii-ultra-pc-wb/",
        permanent: true,
      },
      {
        source: "/products/ligthing/perforbay-ii-ultra-pc/",
        destination: "/products/lighting/perforbay-ii-ultra-pc/",
        permanent: true,
      },
      {
        source: "/products/ligthing/perforbay-iii-executive-wb/",
        destination: "/products/lighting/perforbay-iii-executive-wb/",
        permanent: true,
      },
      {
        source: "/products/ligthing/perforbay-iii-executive/",
        destination: "/products/lighting/perforbay-iii-executive/",
        permanent: true,
      },
      {
        source: "/products/ligthing/perforbay-n-perforbay-n-pc/",
        destination: "/products/lighting/perforbay-n-perforbay-n-pc/",
        permanent: true,
      },
      {
        source: "/products/ligthing/performax-f/",
        destination: "/products/lighting/performax-f/",
        permanent: true,
      },
      {
        source: "/products/ligthing/performax-h/",
        destination: "/products/lighting/performax-h/",
        permanent: true,
      },
      {
        source: "/products/ligthing/performax-l/",
        destination: "/products/lighting/performax-l/",
        permanent: true,
      },
      {
        source: "/products/ligthing/performax-m/",
        destination: "/products/lighting/performax-m/",
        permanent: true,
      },
      {
        source: "/products/ligthing/performax/",
        destination: "/products/lighting/performax/",
        permanent: true,
      },
      {
        source: "/products/ligthing/projector-spot-light/",
        destination: "/products/lighting/projector-spot-light/",
        permanent: true,
      },
      {
        source: "/products/ligthing/rope-light-rgb-tricolour/",
        destination: "/products/lighting/rope-light-rgb-tricolour/",
        permanent: true,
      },
      {
        source: "/products/ligthing/side-bollard/",
        destination: "/products/lighting/side-bollard/",
        permanent: true,
      },
      {
        source: "/products/ligthing/skith/",
        destination: "/products/lighting/skith/",
        permanent: true,
      },
      {
        source: "/products/ligthing/square-column-light/",
        destination: "/products/lighting/square-column-light/",
        permanent: true,
      },
      {
        source: "/products/ligthing/standalone-solar-street-light/",
        destination: "/products/lighting/standalone-solar-street-light/",
        permanent: true,
      },
      {
        source: "/products/ligthing/suprex-ultra-suprex-ultra-with-cradle/",
        destination:
          "/products/lighting/suprex-ultra-suprex-ultra-with-cradle/",
        permanent: true,
      },
      {
        source: "/products/ligthing/suprex/",
        destination: "/products/lighting/suprex/",
        permanent: true,
      },
      {
        source: "/products/ligthing/tear-drop/",
        destination: "/products/lighting/tear-drop/",
        permanent: true,
      },
      {
        source: "/products/ligthing/victor/",
        destination: "/products/lighting/victor/",
        permanent: true,
      },
      {
        source: "/products/ligthing/zebra-pole/",
        destination: "/products/lighting/zebra-pole/",
        permanent: true,
      },
      {
        source:
          "/products/mosquitoRacquet-liquidVaporiser-products/2-in-1-electric-mosquito-racquet-zapper/",
        destination:
          "/products/mosquito-racquets-and-liquid-vaporisers/2-in-1-electric-mosquito-racquet-zapper/",
        permanent: true,
      },
      {
        source:
          "/products/mosquitoRacquet-liquidVaporiser-products/eveready-powerzap-pro-mosquito-racquet/",
        destination:
          "/products/mosquito-racquets-and-liquid-vaporisers/eveready-powerzap-pro-mosquito-racquet/",
        permanent: true,
      },
      {
        source:
          "/products/mosquitoRacquet-liquidVaporiser-products/eveready-ultima-mosquito-repellent-machine-refill-combi-pack/",
        destination:
          "/products/mosquito-racquets-and-liquid-vaporisers/eveready-ultima-mosquito-repellent-machine-refill-combi-pack/",
        permanent: true,
      },
      {
        source:
          "/products/mosquitoRacquet-liquidVaporiser-products/eveready-ultima-mosquito-repellent-refill/",
        destination:
          "/products/mosquito-racquets-and-liquid-vaporisers/eveready-ultima-mosquito-repellent-refill/",
        permanent: true,
      },
      {
        source:
          "/products/mosquitoRacquet-liquidVaporiser-products/eveready-ultima-portable-mosquito-repellent-machine-refill/",
        destination:
          "/products/mosquito-racquets-and-liquid-vaporisers/eveready-ultima-mosquito-repellent-refill/",
        permanent: true,
      },
      {
        source:
          "/products/mosquitoRacquet-liquidVaporiser-products/eveready-zap-on-the-go-mosquito-racquet/",
        destination:
          "/products/mosquito-racquets-and-liquid-vaporisers/eveready-zap-on-the-go-mosquito-racquet/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
