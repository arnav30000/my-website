import { Arrow } from "@/components/v2/Mark";

export default function NotFound() {
  return <main className="lost-page shell"><p className="cover-kicker">404 / Missing page</p><h1>A fold in<br /><em>the map.</em></h1><p>This address has no page. The project index is a good place to pick up the thread.</p><a className="work-action" href="/#work">Back to selected work <Arrow /></a></main>;
}

