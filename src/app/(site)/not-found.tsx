import { PillLink } from "@/components/site/pill-link";

export default function NotFound() {
  return (
    <div className="wrap pb-32 pt-[190px] text-center">
      <h1 className="t-hero text-white">Page not found.</h1>
      <p className="t-lead mx-auto mt-6 max-w-[46ch]">That page has moved or never existed. The home page has everything we build.</p>
      <div className="mt-10 flex justify-center">
        <PillLink href="/">Go to the home page</PillLink>
      </div>
    </div>
  );
}
