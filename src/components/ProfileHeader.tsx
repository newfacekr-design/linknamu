import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-gray-900 bg-gray-100 sm:h-36 sm:w-36 dark:border-gray-100 dark:bg-gray-800">
        {image ? (
          <Image src={image} alt={`${name} 프로필 사진`} fill sizes="144px" className="object-cover" priority unoptimized={image.endsWith(".svg")} />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-4xl font-bold text-gray-500 dark:text-gray-300">
            {name.charAt(0)}
          </span>
        )}
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-widest">{name}</h1>
      <p className="mt-3 text-base text-gray-600 dark:text-gray-400">{bio}</p>
    </header>
  );
}
