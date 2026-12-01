export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 경로 (예: "/profile.jpg"). 비워두면 이름 첫 글자가 표시됩니다. */
  image?: string;
  links: LinkItem[];
};

// 보여주기용 더미 값입니다. 실제 내용은 나중에 여기만 바꾸면 됩니다.
export const profile: Profile = {
  name: "김정호",
  bio: "세계 최강 바이브코더",
  image: "/profile-dummy.svg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com" },
    { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
    { id: "blog", title: "Blog", url: "https://example.com" },
  ],
};
