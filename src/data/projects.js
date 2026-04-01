export const projectFilters = ['All', 'Box Cricket', 'Football', 'Basketball', 'Multi-Sport'];

const cricketImage = 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=800';
const footballImage = 'https://images.unsplash.com/photo-1524169358666-79f22534bc6e?w=800';
const basketballImage = 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800';
const multiSportImage = 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800';
const padelImage = 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800';

export const projects = [
  {
    name: '@Turf and Treat',
    location: 'Uppal, Hyderabad',
    category: 'Box Cricket',
    desc: '2 premium pickleball courts and box cricket with unmatched quality grass.',
    image: cricketImage,
    heightClass: 'h-72',
  },
  {
    name: '@Spinz Pickleball',
    location: 'Trivandrum, Kerala',
    category: 'Multi-Sport',
    desc: '2 premium pickleball courts with clean lines, fast play, pro-standard finishes.',
    image: padelImage,
    heightClass: 'h-56',
  },
  {
    name: 'Victory Acrylic Court',
    location: 'Guntur, Andhra Pradesh',
    category: 'Basketball',
    desc: 'Competition-ready basketball court with layered acrylic surfacing.',
    image: basketballImage,
    heightClass: 'h-72',
  },
  {
    name: 'Coastline Multi Court',
    location: 'Kakinada, Andhra Pradesh',
    category: 'Multi-Sport',
    desc: 'Flexible sports deck combining volleyball, futsal, and community recreation.',
    image: multiSportImage,
    heightClass: 'h-56',
  },
  {
    name: 'RK Elite Box Arena',
    location: 'Visakhapatnam, Andhra Pradesh',
    category: 'Box Cricket',
    desc: 'Compact premium cricket arena optimized for league nights and community tournaments.',
    image: cricketImage,
    heightClass: 'h-72',
  },
  {
    name: 'Harbourline Football Turf',
    location: 'Vijayawada, Andhra Pradesh',
    category: 'Football',
    desc: 'Floodlit football turf with reinforced drainage and high-durability synthetic grass.',
    image: footballImage,
    heightClass: 'h-56',
  },
];
