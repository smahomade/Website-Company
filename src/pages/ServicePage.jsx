import { useParams } from 'react-router-dom';
import Landing from '@/components/site/Landing.jsx';
import { SERVICE_PAGES, SERVICE_LINKS } from '@/data/landings.js';
import NotFound from './NotFound.jsx';

/* /services/<id>: one service people search for by name (SERVICE_PAGES in data/landings.js) */
export default function ServicePage() {
  const { id } = useParams();
  const path = '/services/' + id;
  const page = SERVICE_PAGES.find((x) => x.id === id);
  if (!page) return <NotFound />;
  return <Landing page={page} path={path} parent={['Services', '/services']} related={{ title: 'Also from PixelFold', links: SERVICE_LINKS.filter(([to]) => to !== path) }} />;
}
