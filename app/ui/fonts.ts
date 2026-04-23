import { Inter, Lusitana } from 'next/font/google';

// Make an instance of it available for export and set the subset 
export const inter = Inter({ subsets: ['latin'] }); 

export const lusitana = Lusitana({ subsets: ["latin"], weight: ["400", "700"]})
