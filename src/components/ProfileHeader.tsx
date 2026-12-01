import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative h-28 w-28 overflow-hidden rounded-full bg-orange-100 shadow-[0_12px_32px_-8px_rgba(194,110,60,0.45)] ring-4 ring-white/80 sm:h-32 sm:w-32 dark:bg-stone-800 dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.7)] dark:ring-white/10">
        {image ? (
          <Image src={image} alt={`${name} 프로필 사진`} fill sizes="128px" className="object-cover" priority unoptimized={image.endsWith(".svg")} />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-4xl font-bold text-stone-500 dark:text-stone-300">
            {name.charAt(0)}
          </span>
        )}
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-stone-500 dark:text-stone-400">{bio}</p>
    </header>
  );
}
