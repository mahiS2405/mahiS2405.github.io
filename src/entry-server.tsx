import { renderToString } from 'react-dom/server';
import { App } from './App';
import { PROJECTS } from './data/portfolioData';
import { getRouteSeo, SITE_URL, type RouteView } from './seo/metadata';

export { PROJECTS, SITE_URL, getRouteSeo };

export function renderRouteHtml(route: RouteView): string {
  return renderToString(<App initialRoute={route} />);
}
