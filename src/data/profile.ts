export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 경로(예: "/profile.jpg") 또는 placehold.co URL. 비워두면 이름 첫 글자가 표시됩니다. */
  image?: string;
  links: LinkItem[];
};

// 보여주기용 더미 값입니다. 실제 내용은 나중에 여기만 바꾸면 됩니다.
export const profile: Profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  // 화면 최대 144px → 레티나 대응으로 2배 크기(288px) PNG 사용
  image: "https://placehold.co/288x288/orange/white.png",
  links: [
    { id: "github", title: "😘 깃허브", url: "https://github.com/newfacekr-design" },
    { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
    { id: "blog", title: "Blog", url: "https://example.com" },
  ],
};
