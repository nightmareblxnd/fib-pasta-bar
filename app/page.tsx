import PromoCarousel from "@/components/promo-carousel";
import NewItems from "@/components/new-items";
import Promotions from "@/components/promotions"; 
import Catalog from "@/components/catalog";
import Delivery from "@/components/delivery";

interface HomeProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const pageParam = params.page;
  
  const currentPage = typeof pageParam === 'string' ? parseInt(pageParam) : 1;

  return (
    <div className="flex flex-col min-h-screen pb-20">
      <PromoCarousel />
      <NewItems />
      <Catalog currentPage={currentPage} />
      <Promotions />
      <Delivery />
    </div>
  );
}