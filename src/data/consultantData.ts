export interface ConsultantStat {
  id: string;
  label: string;
  value: number;
  color: "purple" | "blue" | "yellow" | "green";
  iconName: "folder" | "file" | "checkList" | "pen" | "check";
}

export interface ConsultantProject {
  id: string;
  companyName: string;
  type: string;
  scale: string;
  status: "인터뷰 대기" | "로드맵 완료" | "양식 확정" | "초안 작성 중";
  lastActive: string;
  badgeText: string;
}

export interface ConsultantActivity {
  id: string;
  content: string;
  category: "로드맵" | "인터뷰";
  date: string;
  iconType: "document" | "user";
}

export const consultantDashboardData = {
  stats: [
    { id: "total", label: "전체 프로젝트", value: 2, color: "purple", iconName: "folder" },
    { id: "pending_interview", label: "인터뷰 대기", value: 1, color: "blue", iconName: "file" },
    { id: "completed_interview", label: "인터뷰 완료", value: 0, color: "yellow", iconName: "checkList" },
    { id: "drafting", label: "초안 작성 중", value: 0, color: "purple", iconName: "pen" },
    { id: "confirmed", label: "양식 확정", value: 1, color: "green", iconName: "check" },
  ] as ConsultantStat[],
  
  projects: [
    {
      id: "p1",
      companyName: "(주)제토그림",
      type: "제조업",
      scale: "소기업",
      status: "인터뷰 대기",
      lastActive: "6일 전",
      badgeText: "로드맵"
    },
    {
      id: "p2",
      companyName: "(주)정양SG",
      type: "제조업",
      scale: "소기업",
      status: "로드맵 완료",
      lastActive: "6월 17일",
      badgeText: "로드맵"
    }
  ] as ConsultantProject[],

  activities: [
    {
      id: "a1",
      content: "(주)정양SG의 로드맵을 최종 확정했습니다.",
      category: "로드맵",
      date: "6월 17일",
      iconType: "document"
    },
    {
      id: "a2",
      content: "(주)정양SG의 로드맵을 생성했습니다.",
      category: "로드맵",
      date: "6월 15일",
      iconType: "document"
    },
    {
      id: "a3",
      content: "(주)정양SG의 인터뷰를 수정했습니다.",
      category: "인터뷰",
      date: "6월 15일",
      iconType: "user"
    }
  ] as ConsultantActivity[]
};
