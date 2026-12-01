// Product range studio photos (client-supplied, Nov 2026), used by the Home "Product range" cards and
// the /products overview tiles. Each is a square crop of the studio shot; `backdrop` is the photo's
// left/right edge colours sampled top to bottom, so the card behind it continues the studio backdrop
// seamlessly when the card is wider than the photo.
import solidCarbide from '../assets/home-range-sc.webp';
import pcd from '../assets/home-range-pcd.webp';
import brazed from '../assets/home-range-brazed.webp';
import specialized from '../assets/home-range-specialized.webp';

export type RangePhoto = { src: string; alt: string; backdrop: string };

export const rangePhotos: Record<'solid-carbide' | 'pcd' | 'brazed' | 'specialized', RangePhoto> = {
  'solid-carbide': {
    src: solidCarbide,
    alt: 'Three RIDDHI solid carbide tools: a coated end mill, a straight-fluted reamer and a step drill',
    backdrop: 'linear-gradient(180deg, #D6D6D6 0%, #D7D7D7 5%, #D9D9D9 10%, #DBDBDB 15%, #DDDDDD 20%, #DEDEDE 25%, #E0E0E0 30%, #E1E1E1 35%, #E2E2E2 40%, #E3E3E3 45%, #E5E5E5 50%, #EDEDED 55%, #F8F8F8 60%, #FDFDFD 65%, #FAFAFA 70%, #ECECEC 75%, #E1E1E1 80%, #E6E6E6 85%, #EFEFEF 90%, #F5F5F5 95%, #F8F8F8 100%)',
  },
  pcd: {
    src: pcd,
    alt: 'Three RIDDHI PCD tools with brazed PCD cutting tips on carbide bodies',
    backdrop: 'linear-gradient(180deg, #D6D6D6 0%, #D8D8D7 5%, #D9D9D9 10%, #DBDBDB 15%, #DDDDDD 20%, #DFDFDF 25%, #E0E0E0 30%, #E1E1E1 35%, #E2E2E2 40%, #E3E3E3 45%, #E5E5E5 50%, #ECECEC 55%, #F8F8F8 60%, #FDFDFD 65%, #FAFAFA 70%, #ECECEC 75%, #E1E1E1 80%, #E6E6E6 85%, #EFEFEF 90%, #F5F5F5 95%, #F8F8F8 100%)',
  },
  brazed: {
    src: brazed,
    alt: 'RIDDHI brazed carbide tools: a carbide-tipped step tool, a coated reamer and a T-slot milling cutter',
    backdrop: 'linear-gradient(180deg, #E8E8E8 0%, #E9E9E9 5%, #EAEAEA 10%, #ECECEC 15%, #EDEDED 20%, #EEEEEE 25%, #EFEFEF 30%, #F0F0F0 35%, #F0F0F0 40%, #F0F0F0 45%, #F2F2F2 50%, #F6F6F6 55%, #FCFCFC 60%, #FEFEFE 65%, #FDFDFD 70%, #F6F6F6 75%, #F0F0F0 80%, #F2F2F2 85%, #F8F8F8 90%, #FBFBFB 95%, #FCFCFC 100%)',
  },
  // Client studio shot, 1 Dec 2026.
  specialized: {
    src: specialized,
    alt: 'Three RIDDHI special tools: a long multi-flute reamer, a stepped tool and a stepped form tool',
    backdrop: 'linear-gradient(180deg, #D5D5D5 0%, #D7D7D7 5%, #D9D9D9 10%, #DBDBDB 15%, #DDDDDD 20%, #DEDEDE 25%, #E0E0E0 30%, #E1E1E1 35%, #E2E2E2 40%, #E3E3E3 45%, #E4E4E4 50%, #EAEAEA 55%, #F4F4F4 60%, #FDFDFD 65%, #FDFDFD 70%, #F3F3F3 75%, #E3E3E3 80%, #E3E3E3 85%, #EDEDED 90%, #F4F4F4 95%, #F7F7F7 100%)',
  },
};
