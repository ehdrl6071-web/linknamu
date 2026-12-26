import Image from "next/image";
import LinkList from "@/components/LinkList";

const profile = {
  name: "안동기",
  bio: "숭실대학교 경제학과 25학번",
};

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-7 py-16">
      <Image
        src="/claude.svg"
        alt={`${profile.name} 프로필 사진`}
        width={112}
        height={112}
        priority
        className="rounded-full shadow-[0_16px_32px_-10px_rgba(150,80,45,0.4),0_2px_6px_rgba(150,80,45,0.12)] ring-4 ring-white/70 dark:ring-white/10"
      />

      <h1 className="mt-7 text-[1.75rem] font-bold leading-tight tracking-tight">{profile.name}</h1>
      <p className="mt-2 text-[0.9375rem] text-foreground opacity-75">{profile.bio}</p>

      <LinkList />
    </main>
  );
}
