import Link from "next/link";

export default function NotFound() {
  return (
    <article className="legal wrap">
      <h1>Page not found</h1>
      <p className="upd">This address does not exist on our website.</p>
      <Link className="btn btn-gold" href="/">Go to the home page</Link>
    </article>
  );
}
