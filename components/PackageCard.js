import Link from "next/link";
import { Users } from "lucide-react";
import { formatBDT } from "@/lib/format";

export default function PackageCard({ pkg }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-box border border-base-300 bg-base-100 transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-base-200">
        {pkg.image && (
          <img
            src={pkg.image}
            alt={pkg.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-base-100/95 px-3 py-1 text-xs font-semibold text-primary">
          {pkg.categoryName || pkg.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-1 font-display text-xl font-semibold">
          {pkg.name}
        </h3>
        <p className="mt-2 line-clamp-2 min-h-10 text-sm text-base-content/70">
          {pkg.shortDescription}
        </p>

        <div className="mt-4 flex items-end justify-between">
          <p>
            <span className="text-2xl font-bold text-primary">
              {formatBDT(pkg.pricePerPerson)}
            </span>
            <span className="text-sm text-base-content/60"> / person</span>
          </p>
          <p className="flex items-center gap-1 text-sm text-base-content/70">
            <Users size={15} /> Min {pkg.minGuests}
          </p>
        </div>

        <Link href={`/packages/${pkg._id}`} className="btn btn-primary mt-auto w-full">
          View Details
        </Link>
      </div>
    </article>
  );
}