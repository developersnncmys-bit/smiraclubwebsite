import ScreenBar from '@/components/ui/ScreenBar';
import OffersScreen from '@/components/offers/OffersScreen';
import { packageOffers, promoOffers } from '@/lib/content';
import { image } from '@/lib/images';
import { deskOffers } from '@/lib/desk';

// The desk's coupon offers change on the panel; read them again every minute.
export const revalidate = 60;

export const metadata = {
  title: 'Offers',
  description:
    'Package prices, weekend deals and partner offers on restaurants and water parks.',
};

/** Reached from View All on Grab Offers, and from the services tiles. */
export default async function Page() {
  // Resolved here because image() reads the filesystem.
  const art = Object.fromEntries(
    [...packageOffers, ...promoOffers].map((o) => [o.id, image(o.image)]),
  );

  return (
    <>
      <ScreenBar title="Offers" backHref="/" />
      <OffersScreen
        art={art}
        // What the desk has put live on the panel's Offers page, with a code to type.
        desk={(await deskOffers()).filter((o) => o.coupon && !o.flash)}
      />
    </>
  );
}
