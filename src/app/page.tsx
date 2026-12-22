import Image from "next/image";

const profile = {
  name: "안동기",
  bio: "숭실대학교 경제학과 25학번",
};

const links = [
  { title: "🐙 깃허브", url: "https://github.com/ehdrl6071-web" },
  { title: "✏️ 블로그", url: "https://blog.naver.com/chemiecosty" },
  { title: "✉️ 이메일", url: "mailto:ehdrl6071@naver.com" },
  { title: "📷 인스타그램", url: "https://www.instagram.com/iggnod12/" },
];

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

      <ul className="mt-12 flex w-full flex-col gap-5">
        {links.map((link) => (
          <li key={link.title}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full rounded-3xl border border-white/70 bg-white/40 px-6 py-[1.125rem] text-center font-medium shadow-[0_8px_24px_-12px_rgba(150,80,45,0.3),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-xl transition-colors duration-200 hover:bg-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground dark:border-white/10 dark:bg-white/5 dark:shadow-none dark:hover:bg-white/10"
            >
              {link.title}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
