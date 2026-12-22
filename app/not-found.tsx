import Link from "next/link";
import { Arrow } from "@/components/Text";

export default function NotFound() {
  return (
    <section className="notfound wrap">
      <h1>
        4<em className="serif">0</em>4
      </h1>
      <p>This page wandered off. The work is still here though.</p>
      <Link href="/work" className="btn btn--dark">
        Browse portfolio <span className="btn__ico"><Arrow /></span>
      </Link>
    </section>
  );
}
