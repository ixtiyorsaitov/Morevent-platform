import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, LocateIcon, MapPin } from "lucide-react";
import { useLocale } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const EventCard = () => {
  const locale = useLocale();
  return (
    <div className="group relative w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-lg backdrop-blur-md transition-transform hover:scale-[1.02] hover:shadow-2xl">
      {/* Image */}
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src="/images/concert.png"
          alt="Image of concert"
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        {/* Tag */}
        <span className="absolute bottom-3 left-3 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 px-3 py-1 text-xs font-semibold text-white shadow-md">
          Live Music
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 p-5">
        <h1 className="text-lg font-bold text-black transition-colors group-hover:text-rose-400">
          Jazz Night at Blue Moon Cafe
        </h1>
        <p className="text-sm leading-relaxed text-gray-300">
          Experience smooth jazz music with local artists in an intimate
          setting. Perfect for a relaxing evening with friends.
        </p>

        {/* Date */}
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Calendar className="h-4 w-4 text-rose-400" />
          <span>2024-01-15 • 20:00</span>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <MapPin className="h-4 w-4 text-amber-400" />
          <span>Navoiy, Karmana</span>
        </div>

        {/* Button */}
        <Link href={`${locale}/events/eventid`}>
          <Button variant={"secondary"}>View Details</Button>
        </Link>
      </div>
    </div>
  );
};

export default EventCard;

export const EventCardSkeleton = () => {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-lg backdrop-blur-md">
      {/* Image skeleton */}
      <div className="relative h-56 w-full">
        <Skeleton className="h-full w-full rounded-none" />

        {/* Live Music tag skeleton (gradient) */}
        <div className="absolute bottom-3 left-3 h-6 w-20 animate-pulse rounded-full bg-gradient-to-r from-rose-500 to-amber-500" />
      </div>

      {/* Content skeleton */}
      <div className="flex flex-col gap-3 p-5">
        {/* Title */}
        <Skeleton className="h-5 w-3/4 rounded" />

        {/* Description */}
        <div className="flex flex-col gap-2">
          <Skeleton className="h-3 w-full rounded" />
          <Skeleton className="h-3 w-5/6 rounded" />
        </div>

        {/* Date */}
        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-4 rounded-full" />
          <Skeleton className="h-3 w-28 rounded" />
        </div>

        {/* Location */}
        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-4 rounded-full" />
          <Skeleton className="h-3 w-32 rounded" />
        </div>

        {/* View Details button skeleton (secondary color) */}
        <div className="bg-secondary absolute bottom-5 h-9 w-28 animate-pulse rounded-lg bg-gradient-to-r from-rose-500 to-amber-500" />
      </div>
    </div>
  );
};
