import type { PropertyAttrs } from '../models/Property.js'

/** Development seed inventory for Sri Krishna Real Estate. */
export const sampleProperties: PropertyAttrs[] = [
  {
    title: "Krishna Elite 3BHK Residences",
    slug: "krishna-elite-3bhk-whitefield",
    description: "East-facing 3BHK in a newly launched 12-storey tower off Hagadur Main Road. Wide living-dining space, utility off the kitchen and a covered balcony on every bedroom. The project sits 2.4 km from ITPL and has an approved OC timeline for December 2026.",
    price: 13500000,
    priceLabel: "₹1.35 Cr",
    propertyType: "Apartment",
    listingType: "Sale",
    status: "New Launch",
    areaSqft: 1680,
    bedrooms: 3,
    bathrooms: 3,
    furnishing: "Semi furnished",
    possession: "Dec 2026",
    address: "Krishna Elite, Hagadur Main Road, Whitefield, Bengaluru 560066",
    locality: "Whitefield",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560066",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Krishna%20Elite%20Hagadur%20Main%20Road%20Whitefield%20Bengaluru",
    contactName: "Ravi Prasad",
    contactNumber: "+91 98450 12345",
    whatsappNumber: "+91 98450 12345",
    images: [
      {
        url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=70",
        alt: "Apartment tower exterior at dusk"
      },
      {
        url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=70",
        alt: "Bright living room with sofa"
      },
      {
        url: "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=1200&q=70",
        alt: "Modular kitchen with island"
      },
      {
        url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=70",
        alt: "Bedroom with large window"
      }
    ],
    highlights: [
      "Clubhouse & gym",
      "Vastu compliant",
      "2 covered parkings"
    ],
    amenities: [
      "Swimming pool",
      "Children play area",
      "Power backup",
      "CCTV security",
      "Rainwater harvesting"
    ],
    featured: true,
    published: true
  },
  {
    title: "Tulasi Garden Villa",
    slug: "tulasi-garden-villa-sarjapur",
    description: "A ready-to-move four bedroom villa on a 30x50 plot inside a 42-villa gated enclave. Double-height living room, a ground floor bedroom suitable for elders, dedicated home office and a private lawn on two sides.",
    price: 29000000,
    priceLabel: "₹2.90 Cr",
    propertyType: "Villa",
    listingType: "Sale",
    status: "For Sale",
    areaSqft: 3200,
    bedrooms: 4,
    bathrooms: 5,
    furnishing: "Unfurnished",
    possession: "Ready to move",
    address: "Tulasi Gardens, Off Sarjapur Road, Bengaluru 560035",
    locality: "Sarjapur Road",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560035",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Tulasi%20Gardens%20Sarjapur%20Road%20Bengaluru",
    contactName: "Ravi Prasad",
    contactNumber: "+91 98450 12345",
    whatsappNumber: "+91 98450 12345",
    images: [
      {
        url: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=70",
        alt: "Contemporary villa with front lawn"
      },
      {
        url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=70",
        alt: "Villa driveway and entrance"
      },
      {
        url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=70",
        alt: "Double height living area"
      },
      {
        url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=70",
        alt: "Bedroom with wooden flooring"
      }
    ],
    highlights: [
      "Private garden",
      "Home office",
      "Solar water heating"
    ],
    amenities: [
      "Gated community",
      "Clubhouse",
      "Landscaped park",
      "Visitor parking",
      "24x7 water supply"
    ],
    featured: true,
    published: true
  },
  {
    title: "Gokul Heights 2BHK",
    slug: "gokul-heights-2bhk-hebbal",
    description: "Semi furnished 2BHK on the 7th floor with an unobstructed view of Hebbal lake. Comes with wardrobes, modular kitchen, geysers and two ACs. Ten months deposit, no brokerage for a 24 month lease.",
    price: 38000,
    priceLabel: "₹38,000 / month",
    propertyType: "Apartment",
    listingType: "Rent",
    status: "For Rent",
    areaSqft: 1120,
    bedrooms: 2,
    bathrooms: 2,
    furnishing: "Semi furnished",
    possession: "Immediate",
    address: "Gokul Heights, Kempapura Main Road, Hebbal, Bengaluru 560024",
    locality: "Hebbal",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560024",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Gokul%20Heights%20Kempapura%20Hebbal%20Bengaluru",
    contactName: "Lakshmi Iyer",
    contactNumber: "+91 98860 44321",
    whatsappNumber: "+91 98860 44321",
    images: [
      {
        url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=70",
        alt: "Bright living room with large windows"
      },
      {
        url: "https://images.unsplash.com/photo-1560448075-bb485b067938?auto=format&fit=crop&w=1200&q=70",
        alt: "Dining area next to kitchen"
      },
      {
        url: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=70",
        alt: "Furnished bedroom"
      },
      {
        url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=70",
        alt: "Modern bathroom"
      }
    ],
    highlights: [
      "Semi furnished",
      "Lake view",
      "Metro in 1.2 km"
    ],
    amenities: [
      "Lift",
      "Power backup",
      "Gym",
      "Covered parking",
      "Piped gas"
    ],
    featured: true,
    published: true
  },
  {
    title: "Radha Signature Corner Plot",
    slug: "radha-signature-corner-plot-devanahalli",
    description: "BMRDA approved 40x60 corner plot on a 40 foot road, 12 km from Kempegowda International Airport. Layout has completed roads, streetlights and underground drainage; A-khata with a clear single-owner title.",
    price: 8500000,
    priceLabel: "₹85 Lakh",
    propertyType: "Plot",
    listingType: "Sale",
    status: "For Sale",
    areaSqft: 2400,
    bedrooms: 0,
    bathrooms: 0,
    furnishing: "Not applicable",
    possession: "Immediate registration",
    address: "Radha Signature Layout, Bettakote, Devanahalli, Bengaluru 562110",
    locality: "Devanahalli",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "562110",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Bettakote%20Devanahalli%20Bengaluru",
    contactName: "Suresh Kumar",
    contactNumber: "+91 99011 77820",
    whatsappNumber: "+91 99011 77820",
    images: [
      {
        url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=70",
        alt: "Open plot of land under clear sky"
      },
      {
        url: "https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?auto=format&fit=crop&w=1200&q=70",
        alt: "Layout road with streetlights"
      },
      {
        url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=70",
        alt: "Aerial view of a plotted layout"
      }
    ],
    highlights: [
      "BMRDA approved",
      "Clear title",
      "12 km from airport"
    ],
    amenities: [
      "40 ft tar road",
      "Underground drainage",
      "Street lighting",
      "Water connection",
      "Park in layout"
    ],
    featured: true,
    published: true
  },
  {
    title: "Sri Krishna Business Square",
    slug: "sri-krishna-business-square-indiranagar",
    description: "Plug and play office floor on 100 Feet Road with 70 workstations, four cabins, a boardroom and a pantry. DG backup for the full floor, two service lifts and dedicated parking for 30 cars in the basement.",
    price: 175000,
    priceLabel: "₹1.75 Lakh / month",
    propertyType: "Commercial",
    listingType: "Rent",
    status: "For Rent",
    areaSqft: 4500,
    bedrooms: 0,
    bathrooms: 4,
    furnishing: "Fully furnished",
    possession: "Immediate",
    address: "100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038",
    locality: "Indiranagar",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560038",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=100%20Feet%20Road%20Indiranagar%20Bengaluru",
    contactName: "Lakshmi Iyer",
    contactNumber: "+91 98860 44321",
    whatsappNumber: "+91 98860 44321",
    images: [
      {
        url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=70",
        alt: "Open plan office with desks"
      },
      {
        url: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=70",
        alt: "Meeting room with glass walls"
      },
      {
        url: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=70",
        alt: "Office lounge seating"
      }
    ],
    highlights: [
      "Plug and play",
      "24x7 power backup",
      "30 car parkings"
    ],
    amenities: [
      "Central air conditioning",
      "Fire safety compliant",
      "Server room",
      "Cafeteria",
      "Metro in 600 m"
    ],
    featured: true,
    published: true
  },
  {
    title: "Yashoda Lakeview Duplex",
    slug: "yashoda-lakeview-duplex-yelahanka",
    description: "Lake facing duplex with a private terrace garden, sold in March 2026. Listed here as a reference for similar inventory we expect in the same enclave later this year.",
    price: 34000000,
    priceLabel: "₹3.40 Cr",
    propertyType: "Villa",
    listingType: "Sale",
    status: "Sold",
    areaSqft: 2950,
    bedrooms: 4,
    bathrooms: 4,
    furnishing: "Fully furnished",
    possession: "Sold in Mar 2026",
    address: "Yashoda Lakeview, Puttenahalli Road, Yelahanka, Bengaluru 560064",
    locality: "Yelahanka",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560064",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Puttenahalli%20Yelahanka%20Bengaluru",
    contactName: "Suresh Kumar",
    contactNumber: "+91 99011 77820",
    whatsappNumber: "+91 99011 77820",
    images: [
      {
        url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=70",
        alt: "Duplex house exterior with driveway"
      },
      {
        url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=70",
        alt: "Living room with lake view"
      },
      {
        url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=70",
        alt: "Terrace garden seating"
      }
    ],
    highlights: [
      "Lake facing",
      "Private terrace",
      "Gated community"
    ],
    amenities: [
      "Gated community",
      "Jogging track",
      "Amphitheatre",
      "Solar lighting"
    ],
    featured: true,
    published: true
  },
  {
    title: "Vrindavan Compact 1BHK",
    slug: "vrindavan-1bhk-jayanagar",
    description: "Fully furnished 1BHK ideal for a working professional, a two minute walk from the Jayanagar 9th Block market. Rent includes maintenance; bed, wardrobe, fridge and washing machine stay with the flat.",
    price: 21500,
    priceLabel: "₹21,500 / month",
    propertyType: "Apartment",
    listingType: "Rent",
    status: "For Rent",
    areaSqft: 620,
    bedrooms: 1,
    bathrooms: 1,
    furnishing: "Fully furnished",
    possession: "From 1 Sep 2026",
    address: "Vrindavan Apartments, 9th Block, Jayanagar, Bengaluru 560069",
    locality: "Jayanagar",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560069",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Jayanagar%209th%20Block%20Bengaluru",
    contactName: "Lakshmi Iyer",
    contactNumber: "+91 98860 44321",
    whatsappNumber: "+91 98860 44321",
    images: [
      {
        url: "https://images.unsplash.com/photo-1505873242700-f289a29e1e0f?auto=format&fit=crop&w=1200&q=70",
        alt: "Compact furnished studio living space"
      },
      {
        url: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=70",
        alt: "Small kitchen with appliances"
      },
      {
        url: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=70",
        alt: "Bedroom with wardrobe"
      }
    ],
    highlights: [
      "Fully furnished",
      "Walk to market",
      "Maintenance included"
    ],
    amenities: [
      "Lift",
      "Covered parking",
      "Water purifier",
      "24x7 security"
    ],
    featured: false,
    published: true
  },
  {
    title: "Madhava Retail Showroom",
    slug: "madhava-retail-showroom-rajajinagar",
    description: "Ground plus mezzanine showroom with 32 feet of frontage on Dr Rajkumar Road. Currently leased to a apparel brand until early 2027, giving an in-place yield of about 5.4 percent.",
    price: 42000000,
    priceLabel: "₹4.20 Cr",
    propertyType: "Commercial",
    listingType: "Sale",
    status: "For Sale",
    areaSqft: 2600,
    bedrooms: 0,
    bathrooms: 2,
    furnishing: "Unfurnished",
    possession: "Ready to move",
    address: "Dr Rajkumar Road, 4th Block, Rajajinagar, Bengaluru 560010",
    locality: "Rajajinagar",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560010",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Dr%20Rajkumar%20Road%20Rajajinagar%20Bengaluru",
    contactName: "Ravi Prasad",
    contactNumber: "+91 98450 12345",
    whatsappNumber: "+91 98450 12345",
    images: [
      {
        url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=70",
        alt: "Retail showroom frontage"
      },
      {
        url: "https://images.unsplash.com/photo-1567521464027-f127ff144326?auto=format&fit=crop&w=1200&q=70",
        alt: "Interior of a retail store"
      },
      {
        url: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1200&q=70",
        alt: "Shop display shelving"
      }
    ],
    highlights: [
      "32 ft frontage",
      "Leased till 2027",
      "Corner unit"
    ],
    amenities: [
      "Mezzanine floor",
      "Three phase power",
      "Shutter frontage",
      "Customer parking"
    ],
    featured: false,
    published: true
  },
  {
    title: "Gopala Farmhouse Plot",
    slug: "gopala-farmhouse-plot-kanakapura",
    description: "Quarter-acre managed farmland parcel with 40 mango and 20 coconut saplings planted at handover. Maintenance contract for the first three years is bundled into the price.",
    price: 5600000,
    priceLabel: "₹56 Lakh",
    propertyType: "Plot",
    listingType: "Sale",
    status: "New Launch",
    areaSqft: 10890,
    bedrooms: 0,
    bathrooms: 0,
    furnishing: "Not applicable",
    possession: "Jun 2027",
    address: "Gopala Farms, Harohalli, Kanakapura Road, Bengaluru 562112",
    locality: "Kanakapura Road",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "562112",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Harohalli%20Kanakapura%20Road%20Bengaluru",
    contactName: "Suresh Kumar",
    contactNumber: "+91 99011 77820",
    whatsappNumber: "+91 99011 77820",
    images: [
      {
        url: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1200&q=70",
        alt: "Green farmland with trees"
      },
      {
        url: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=70",
        alt: "Rows of saplings in a farm"
      },
      {
        url: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1200&q=70",
        alt: "Country road beside farmland"
      }
    ],
    highlights: [
      "Managed farmland",
      "Fenced parcel",
      "3 yr maintenance"
    ],
    amenities: [
      "Drip irrigation",
      "Borewell",
      "Fencing",
      "Caretaker on site"
    ],
    featured: false,
    published: true
  }
]
