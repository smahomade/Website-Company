import { useParams } from 'react-router-dom';
import Landing from '@/components/site/Landing.jsx';
import { SECTORS } from '@/data/sectors.js';
import { LOCATIONS, LOCATION_LINKS, SECTOR_LINKS } from '@/data/landings.js';
import NotFound from './NotFound.jsx';

/* /web-design/<id>: websites for one kind of business (data/sectors.js) or one area
   (LOCATIONS in data/landings.js) */
export default function Sector() {
  const { id } = useParams();
  const path = '/web-design/' + id;
  const sector = SECTORS.find((x) => x.id === id);
  if (sector) {
    const links = SECTOR_LINKS.filter(([to]) => to !== path);
    return <Landing page={{ ...sector, projects: [sector.project] }} path={path} related={{ title: 'We also build websites for', links }} />;
  }
  const place = LOCATIONS.find((x) => x.id === id);
  if (place) return <Landing page={place} path={path} related={{ title: 'Websites for your kind of business', links: SECTOR_LINKS }} />;
  return <NotFound />;
}
