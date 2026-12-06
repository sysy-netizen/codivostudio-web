export const profile = {
  name: "Kasey",
  role: "Data Analyst & Developer",
  areas: ["데이터 분석", "Python 개발", "데이터 처리", "업무 자동화"],
  // TODO: 확인된 경력·이력만 추가 (임의의 연차·성과 금지)
  history: [] as { period: string; title: string; description?: string }[],
  // TODO: 프로필 사진이 준비되면 /images/profile/ 에 두고 경로 지정
  photo: undefined as string | undefined,
  intro:
    "CODIVO STUDIO는 데이터 분석과 소프트웨어 개발을 통해 복잡하고 반복적인 실무를 더 단순하고 효율적으로 만드는 기술 스튜디오입니다. 다양한 업무의 데이터 처리와 프로그램 제작 문제를 해결합니다.",
};

export const philosophy = [
  { title: "정확성", description: "데이터 검증과 품질을 가장 먼저 확인합니다." },
  { title: "실용성", description: "실제로 사용할 수 있는 기능을 우선합니다." },
  { title: "효율성", description: "반복 작업과 불필요한 과정을 최소화합니다." },
];
