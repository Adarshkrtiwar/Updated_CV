import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="h1">There’s no page here</h1>
      <p className="mt-6">
        The address may be from an older version of this site. <Link className="link" href="/">See my work</Link>.
      </p>
    </>
  );
}
