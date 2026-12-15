import Link from "next/link";
export default function NotFound(){return <div className="wrap page-space"><div className="empty-state"><h1>Not quite the <em>right shade.</em></h1><p>We couldn't find that page or product.</p><Link href="/collection" className="button primary">Return to collection</Link></div></div>}
