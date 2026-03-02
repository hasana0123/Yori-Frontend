import { JobPost, Product } from "./types";

// Dummy supplier jobs for artisan feed
export const dummyJobs: JobPost[] = [
  {
    id: "job1",
    title: "Knit 50 Wool Scarves",
    description: "Need scarves knitted in various colors for winter orders.",
    supplierId: "2",
    bookedBy: "", // empty = available
  },
  {
    id: "job2",
    title: "Crochet 20 Baby Hats",
    description: "Soft cotton hats for newborns.",
    supplierId: "2",
    bookedBy: "1", // booked by artisan id "1"
  },
  {
    id: "job3",
    title: "Knit 30 Sweaters",
    description: "Medium-size sweaters for adults.",
    supplierId: "2",
  },
];

// Dummy products for artisan marketplace
export const dummyProducts: Product[] = [
  {
    id: "prod1",
    name: "Handmade Wool Scarf",
    image: "/images/scarf.webp",
    price: 1200,
    artisanName: "Prachi",
  },
  {
    id: "prod2",
    name: "Crochet Baby Hat",
    image: "/images/hat.jpg",
    price: 800,
    artisanName: "Sita",
  },
  {
    id: "prod3",
    name: "Handmade Sweater",
    image: "/images/sweater.jpeg",
    price: 2500,
    artisanName: "Mangala",
  },
];