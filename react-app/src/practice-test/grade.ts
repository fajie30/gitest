export const grade = (score: number = 0) => {
  let grade;
  if (score > 100 || score < 0) grade = "invalid";
  else if (score >= 90) grade = "A";
  else if (score >= 80) grade = "B";
  else if (score >= 50) grade = "C";
  else grade = "F";

  return grade;
};
