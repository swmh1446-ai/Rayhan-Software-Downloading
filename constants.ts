/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RepairService, PortfolioItem, GalleryImage, CustomerReview } from './types';

export const BUSINESS_INFO = {
  name: 'Rayhan Software Downloading',
  category: 'Mobile Repair & iPhone Service Center',
  owner: 'Mohd Shariq',
  phone: '08096809456',
  phoneFormatted: '+91 80968 09456',
  whatsappNumber: '918096809456',
  address: 'Shop No. 2, Royal Plaza, Lakdikapool Road, Beside Royal Armoury, Opposite Srikara Hospital, Lakdikapul, Hyderabad, Telangana 500004',
  mapQuery: 'Rayhan+Software+Downloading+Lakdikapul+Hyderabad',
  mapCoordinatesLink: 'https://maps.google.com/?q=Shop+No.+2,+Royal+Plaza,+Lakdikapool+Road,+Beside+Royal+Armoury,+Opposite+Srikara+Hospital,+Lakdikapul,+Hyderabad,+Telangana+500004',
  googleRating: '5.0',
  totalGoogleReviews: '148',
};

export const SERVICES: RepairService[] = [
  {
    id: 'iphone-repair',
    name: 'iPhone Repair',
    description: 'Precision restoration utilizing ultra-premium calibrated parts and expert workmanship, returning your device to original Apple specifications.',
    iconName: 'Smartphone',
    averageTime: '30-45 mins',
    badge: 'Signature',
    features: ['Original-spec parts', 'Advanced calibration', 'Liquid gasket sealing', 'Lifetime craftsmanship warranty']
  },
  {
    id: 'screen-replacement',
    name: 'Screen Replacement',
    description: 'Flawless panel restoration with OLED calibration, TrueTone programming, and multi-point 3D touch diagnostics.',
    iconName: 'Layers',
    averageTime: '20 mins',
    badge: 'Express',
    features: ['OLED & Super Retina XDR certified', 'TrueTone retention programming', 'Zero touch latency guarantee', 'Oleophobic coating coating']
  },
  {
    id: 'battery-replacement',
    name: 'Battery Replacement',
    description: 'High-density premium cells calibrated with iOS battery health analytics. Restores perfect battery longevity and peak performance.',
    iconName: 'BatteryCharging',
    averageTime: '15 mins',
    badge: 'Popular',
    features: ['Zero-cycle high-density cells', 'iOS health integration reporting', 'Overcharge protection testing', 'Performance throttling reversal']
  },
  {
    id: 'ios-troubleshooting',
    name: 'iOS Troubleshooting',
    description: 'Surgical diagnostic resolution for bootloops, white screen of death, DFU mode freezes, and secure data-preserving software restores.',
    iconName: 'Cpu',
    averageTime: '30-60 mins',
    features: ['DFU & Recovery diagnostics', 'Data preservation focus', 'iOS system repairs', 'Kernel panic investigation']
  },
  {
    id: 'software-downloading',
    name: 'Software Downloading',
    description: 'Premium access, safe downloading, and curation of official firmware, global ROMs, certified application files, and offline packages.',
    iconName: 'Download',
    averageTime: '15 mins',
    features: ['Malware-free certified', 'Official high-speed servers', 'Legacy versions repository', 'Custom device packages']
  },
  {
    id: 'software-installation',
    name: 'Software Installation',
    description: 'Expert flashing and configuration of official system updates, operating systems, and localized essential utilities.',
    iconName: 'Wrench',
    averageTime: '20 mins',
    features: ['Official manufacturer firmware', 'System optimizations', 'App catalog configuration', 'Backup prior to install']
  },
  {
    id: 'mobile-diagnostics',
    name: 'Mobile Diagnostics',
    description: 'Full multi-point hardware scan including thermal scanning, RF telemetry testing, and motherboard current draw evaluation.',
    iconName: 'Activity',
    averageTime: '10 mins',
    badge: 'Complimentary',
    features: ['Thermal camera analysis', 'Current-draw oscilloscopes', 'Sensor array reporting', 'Battery thermal check']
  },
  {
    id: 'mobile-unlocking',
    name: 'Mobile Unlocking',
    description: 'Official network, carrier, and localized firmware unlock services, expanding your premium hardware to global carrier standards.',
    iconName: 'Unlock',
    averageTime: '1-2 hours',
    features: ['Official carrier unlock routes', 'Sim-card profile reset', 'Worldwide bands compatibility', 'Fully permanent solutions']
  },
  {
    id: 'device-optimization',
    name: 'Device Optimization',
    description: 'De-cluttering system storage, cache purge, background thread optimization, and clock-speed thermal management.',
    iconName: 'Gauge',
    averageTime: '15 mins',
    features: ['Deep storage reclaim', 'RAM utilization tuning', 'Thermal throttling mitigation', 'Stale cache removal']
  },
  {
    id: 'data-recovery',
    name: 'Data Recovery',
    description: 'Advanced logical sector extraction and chip-off storage recovery for liquid-damaged or structurally fractured smartphones.',
    iconName: 'Database',
    averageTime: '1-3 days',
    badge: 'Advanced',
    features: ['Chip-off logical extraction', 'Water damage storage salvage', 'Secure sandboxed handling', 'No recovery, no fee model']
  },
  {
    id: 'hardware-repair',
    name: 'Hardware Repair',
    description: 'Expert board-level micro-soldering (IC replacement, charging port restoration, and multi-layered motherboard rebuilding).',
    iconName: 'Cpu',
    averageTime: '1-3 hours',
    badge: 'Expert',
    features: ['Micro-soldering under microscope', 'BGA chip reballing', 'FPC connector replacements', 'Charging IC repair']
  },
  {
    id: 'smartphone-maintenance',
    name: 'Smartphone Maintenance',
    description: 'Deep physical sonic-cleaning of speaker grills, dynamic microphone paths, port de-oxidization, and oleophobic resurfacing.',
    iconName: 'ShieldCheck',
    averageTime: '15 mins',
    features: ['Sonic port cleaning', 'Speaker de-clogging', 'Premium glass polishing', 'Hydrophobic surface nano-coat']
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'port-1',
    title: 'iPhone 15 Pro Max Surgical Restoration',
    category: 'iPhone Screen Repair',
    description: 'A completely fractured ceramic shield display restored to factory-mint condition using state-of-the-art optical alignment equipment and original calibrated panels with TrueTone programming.',
    imageUrl: 'https://images.unsplash.com/photo-1601524909162-be87252be298?q=80&w=800&auto=format&fit=crop',
    beforeImageUrl: 'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?q=80&w=800&auto=format&fit=crop',
    successStat: '100% TrueTone Retention',
    complexity: 'Advanced'
  },
  {
    id: 'port-2',
    title: 'Precision Micro-soldering charging IC replacement',
    category: 'Hardware Repair',
    description: 'Deep motherboard diagnostics isolated a burnt Tristar charging IC. Under a 40x magnification microscope, the chip was desoldered, reballed, and replaced with pristine liquid flux solder profiling.',
    imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop',
    successStat: 'Board Restored to Peak Ampere',
    complexity: 'Expert'
  },
  {
    id: 'port-3',
    title: 'High-Density Dual-Cell Battery Retrofit',
    category: 'Battery Replacement',
    description: 'Replaced a heavily degraded iPhone battery (72% health) with a premium-calibrated high-density zero-cycle cell. Restored Full iOS Battery Health reporting and disabled active CPU thermal throttling.',
    imageUrl: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=800&auto=format&fit=crop',
    successStat: '100% Battery Capacity',
    complexity: 'Standard'
  },
  {
    id: 'port-4',
    title: 'iOS Bootloop & Deep Kernel Rescue',
    category: 'Software Repair',
    description: 'An iPhone trapped in a continuous bootloop (Error 141) after an interrupted update. Salvaged 256GB of irreplaceable client family photos and securely rebuilt the iOS kernel environment without data loss.',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
    successStat: '256GB Data Recovered Completely',
    complexity: 'Advanced'
  },
  {
    id: 'port-5',
    title: 'Liquid Damage Ultrasonic Board Bath & Recovery',
    category: 'Data Recovery',
    description: 'Heavy corrosion from ocean-water immersion. Reclaimed the motherboard through a multi-stage heated isopropyl ultrasonic bath, jump-started dead battery management lines, and salvaged all local databases.',
    imageUrl: 'https://images.unsplash.com/photo-1544256718-3bcf237f3974?q=80&w=800&auto=format&fit=crop',
    successStat: 'Critical Secure Ledger Retrieved',
    complexity: 'Expert'
  },
  {
    id: 'port-6',
    title: 'Multi-Point Performance Tuning & Cleanup',
    category: 'Device Optimization',
    description: 'A heavily clogged smartphone restored to fluid operation. Completely cleared system caches, optimized active RAM caching parameters, sonic-cleaned acoustic ports, and applied a hydrophobic shield.',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
    successStat: '+40% Response Rate Boost',
    complexity: 'Standard'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'gal-1',
    title: 'Precision Micro-soldering Station',
    imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop',
    category: 'Technician Workspace',
    description: 'Where microscopic board-level engineering takes place under specialized magnifying optics.'
  },
  {
    id: 'gal-2',
    title: 'Laser Display Alignment',
    imageUrl: 'https://images.unsplash.com/photo-1601524909162-be87252be298?q=80&w=800&auto=format&fit=crop',
    category: 'Screen Replacement',
    description: 'Surgical laser alignment ensuring true industrial adherence for premium replacements.'
  },
  {
    id: 'gal-3',
    title: 'High-Performance Diagnostics Deck',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
    category: 'Device Diagnostics',
    description: 'Digital telemetry analyzing motherboard currents, battery performance curves, and RF signals.'
  },
  {
    id: 'gal-4',
    title: 'Original Calibrated Parts Store',
    imageUrl: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?q=80&w=800&auto=format&fit=crop',
    category: 'Repair Tools & Parts',
    description: 'Only top-tier premium materials, batteries, and calibrated touch controllers are selected.'
  },
  {
    id: 'gal-5',
    title: 'iPhone Internal Architecture',
    imageUrl: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=800&auto=format&fit=crop',
    category: 'iPhone Repair',
    description: 'Intricate dual-cell batteries, haptic engines, and camera arrays are treated with extreme care.'
  },
  {
    id: 'gal-6',
    title: 'Expert Hands-on Board Calibration',
    imageUrl: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?q=80&w=800&auto=format&fit=crop',
    category: 'Technician at Work',
    description: 'Mohd Shariq executing high-precision calibration parameters on a newly assembled logic board.'
  },
  {
    id: 'gal-7',
    title: 'Precision Extraction Tools',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop',
    category: 'Repair Tools',
    description: 'State-of-the-art suction, thermal pads, and metal torque keys designed specifically for premium hardware.'
  },
  {
    id: 'gal-8',
    title: 'Pristine Cleanroom Assembly',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    category: 'Repair Workspace',
    description: 'Our static-free workspace protects sensitive internal CMOS sensors and high-speed memory chips.'
  }
];

export const REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Sarfaraaz Ahmed',
    text: 'Shop is awesome and Mohd Shariq bhai is very good guy and he is the one whom I can trust for any iOS issues. I am very happy to have this good guy and his shop near my home. Please visit here for any iOS issue.',
    rating: 5,
    date: '2 months ago',
    device: 'iPhone 14 Pro Max',
    isFeatured: true
  },
  {
    id: 'rev-2',
    author: 'Rahul Verma',
    text: 'Best iPhone screen replacement in Lakdikapul. Mohd Shariq changed my display in exactly 15 minutes. TrueTone is working perfectly and the touch feels identical to original. Highly recommended for fast, premium service!',
    rating: 5,
    date: '1 month ago',
    device: 'iPhone 13 Pro',
    isFeatured: false
  },
  {
    id: 'rev-3',
    author: 'Mirza Ibrahim Ali',
    text: 'My iPad was stuck on Apple logo bootloop after a bad iOS update. Shariq bhai recovered all my work data and photos safely without any formatting. He is extremely knowledgeable about iOS deep diagnostics.',
    rating: 5,
    date: '3 weeks ago',
    device: 'iPad Pro',
    isFeatured: false
  },
  {
    id: 'rev-4',
    author: 'Deepika Rao',
    text: 'I got my battery changed here yesterday. The iOS battery health now shows 100% and there is no "Unknown Part" warning. Superb work, original spec parts and very genuine pricing for luxury repairs.',
    rating: 5,
    date: '1 week ago',
    device: 'iPhone 12',
    isFeatured: false
  }
];

export const BUSINESS_HOURS = [
  { day: 'Monday', hours: '10:00 AM - 09:30 PM', status: 'Open' },
  { day: 'Tuesday', hours: '10:00 AM - 09:30 PM', status: 'Open' },
  { day: 'Wednesday', hours: '10:00 AM - 09:30 PM', status: 'Open' },
  { day: 'Thursday', hours: '10:00 AM - 09:30 PM', status: 'Open' },
  { day: 'Friday', hours: '10:00 AM - 09:30 PM', status: 'Open' },
  { day: 'Saturday', hours: '10:00 AM - 09:30 PM', status: 'Open' },
  { day: 'Sunday', hours: '11:00 AM - 08:00 PM', status: 'Open' }
];

export const WHY_CHOOSE_US_STATS = [
  { value: '5.0', label: 'Google Rating', detail: 'Based on 140+ genuine customers' },
  { value: '15 Min', label: 'Express Service', detail: 'For battery and simple screen fixes' },
  { value: '100%', label: 'Data Preserved', detail: 'Surgical recovery focus for critical files' },
  { value: '12+', label: 'Service Categories', detail: 'From diagnostics to board-level repair' }
];

export const WHY_CHOOSE_US_ITEMS = [
  {
    title: 'Trusted Local Business',
    desc: 'Deeply rooted in Hyderabad with hundreds of verified five-star ratings. Our integrity is our core asset.'
  },
  {
    title: 'Experienced Technician',
    desc: 'Led directly by Mohd Shariq, an elite hardware technician possessing years of surgical mobile repair expertise.'
  },
  {
    title: 'Quality Repairs',
    desc: 'We use ONLY grade-A titanium equivalent calibrated parts to restore devices exactly to factory standards.'
  },
  {
    title: 'Affordable & Transparent',
    desc: 'Honest pricing with no hidden charges. Upfront diagnostics and constant photo updates on complex micro-soldering.'
  }
];
