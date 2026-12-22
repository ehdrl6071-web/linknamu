// 더미 데이터: 실제 내용으로 나중에 교체
const profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
};

const links = [
  { title: "GitHub", url: "https://github.com/" },
  { title: "LinkedIn", url: "https://www.linkedin.com/" },
  { title: "Blog", url: "https://example.com/" },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center px-6 py-16">
      {/* 프로필 사진 자리: 실제 사진으로 교체 예정 */}
      <div
        role="img"
        aria-label={`${profile.name} 프로필 사진`}
        className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-sky-500 text-4xl font-bold text-white"
      >
        {profile.name[0]}
      </div>

      <h1 className="mt-6 text-2xl font-bold">{profile.name}</h1>
      <p className="mt-2 text-neutral-500 dark:text-neutral-400">{profile.bio}</p>

      <ul className="mt-10 flex w-full flex-col gap-4">
        {links.map((link) => (
          <li key={link.title}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full rounded-2xl border border-neutral-300 px-6 py-4 text-center font-medium transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
            >
              {link.title}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
