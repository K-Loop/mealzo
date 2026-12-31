import logoTransparent from '../assets/logo/mealzo-logo-transparent.png';
import emblemTransparent from '../assets/logo/mealzo-emblem-transparent.png';
import officialFullBadge from '../assets/logo/mealzo-official-full.webp';

import layerRing from '../assets/logo/layers/layer-ring.png';
import layerFork from '../assets/logo/layers/layer-fork.png';
import layerSpoon from '../assets/logo/layers/layer-spoon.png';
import layerM from '../assets/logo/layers/layer-m.png';
import layerHat from '../assets/logo/layers/layer-hat.png';
import layerLeaf from '../assets/logo/layers/layer-leaf.png';
import layerFlame from '../assets/logo/layers/layer-flame.png';
import layerMealzo from '../assets/logo/layers/layer-mealzo.png';
import layerSubtext from '../assets/logo/layers/layer-subtext.png';

import heroDesktop from '../assets/images/hero-buffet.webp';
import heroMobile from '../assets/images/hero-mobile.webp';
import aboutOperation from '../assets/images/about-operation.webp';

import dailyMeals from '../assets/images/services/daily-meals.webp';
import catering from '../assets/images/services/catering.webp';
import snacksBeverages from '../assets/images/services/snacks-beverages.webp';
import bulkOrders from '../assets/images/services/bulk-orders.webp';
import multiVendor from '../assets/images/services/multi-vendor.webp';

import step01 from '../assets/images/workflow/step-01.webp';
import step02 from '../assets/images/workflow/step-02.webp';
import step03 from '../assets/images/workflow/step-03.webp';
import step04 from '../assets/images/workflow/step-04.webp';
import step05 from '../assets/images/workflow/step-05.webp';

import itParks from '../assets/images/industries/it-parks.webp';
import techCampuses from '../assets/images/industries/tech-campuses.webp';
import coworking from '../assets/images/industries/coworking.webp';
import hospitals from '../assets/images/industries/hospitals.webp';
import events from '../assets/images/industries/events.webp';

import orgPartner from '../assets/images/partnership/organizations.webp';
import kitchenPartner from '../assets/images/partnership/partners.webp';

export const BRAND_ASSETS = {
  logoTransparent,
  emblemTransparent,
  officialFullBadge,
  logoLayers: {
    ring: layerRing,
    fork: layerFork,
    spoon: layerSpoon,
    m: layerM,
    hat: layerHat,
    leaf: layerLeaf,
    flame: layerFlame,
    mealzo: layerMealzo,
    subtext: layerSubtext,
  },
  heroDesktop,
  heroMobile,
  aboutOperation,
  services: [dailyMeals, catering, snacksBeverages, bulkOrders, multiVendor],
  workflow: [step01, step02, step03, step04, step05],
  industries: [itParks, techCampuses, coworking, hospitals, events],
  partnership: {
    organizations: orgPartner,
    partners: kitchenPartner,
  },
};
