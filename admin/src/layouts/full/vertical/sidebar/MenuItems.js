import { uniqueId } from 'lodash';

import {
  IconAward,
  IconBoxMultiple,
  IconAlertCircle,
  IconMoodSmile,
  IconPackage,
  IconMessage2,
  IconAperture,
  IconHelp,
  IconFileCheck,
  IconArticle,
  IconChefHat,
} from '@tabler/icons-react';

const Menuitems = [
  {
    navlabel: true,
    subheader: 'Home',
  },

  {
    id: uniqueId(),
    title: 'Dashboard',
    icon: IconAperture,
    href: '/dashboards/modern',
    // chip: 'New',
    chipColor: 'secondary',
  },
  {
    navlabel: true,
    subheader: 'Apps',
  },
  {
    id: uniqueId(),
    title: 'Service',
    icon: IconPackage,
    // chip: '2',
    chipColor: 'secondary',
    href: '/apps/service',
  },
  {
    id: uniqueId(),
    title: 'Sub Service',
    icon: IconBoxMultiple,
    chipColor: 'secondary',
    href: '/apps/subservice',
  },
  // {
  //   id: uniqueId(),
  //   title: 'Why Need Points',
  //   icon: IconAlertCircle,
  //   chipColor: 'secondary',
  //   href: '/apps/whyneed',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'Why Done Points',
  //   icon: IconAward,
  //   chipColor: 'secondary',
  //   href: '/apps/whydone',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'Faqs',
  //   icon: IconHelp,
  //   chipColor: 'secondary',
  //   href: '/apps/faqs',
  // },
  {
    id: uniqueId(),
    title: 'Podcast',
    icon: IconMessage2,
    chipColor: 'secondary',
    href: '/apps/podcast',
  },
  {
    id: uniqueId(),
    title: 'Testimonial',
    icon: IconMoodSmile,
    chipColor: 'secondary',
    href: '/apps/testimonial',
  },
  {
    id: uniqueId(),
    title: 'Form',
    icon: IconFileCheck,
    chipColor: 'secondary',
    href: '/apps/form',
  },
  {
    id: uniqueId(),
    title: 'Blogs',
    icon: IconArticle,
    chipColor: 'secondary',
    href: '/apps/blogs',
  },
  // {
  //   id: uniqueId(),
  //   title: 'Recipe',
  //   icon: IconChefHat,
  //   chipColor: 'secondary',
  //   href: '/apps/recipe',
  // },
];

export default Menuitems;
