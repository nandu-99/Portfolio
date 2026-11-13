export const storySections = [
  { id: "home", label: "Intro" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Work & Skills" },
  { id: "highlights", label: "Education & Awards" },
  { id: "contact", label: "Contact" },
] as const;

export type StoryScreen = "about" | typeof storySections[number]["id"];
export const resumeUrl = "/Vivekananda_Pottabathini_Resume_v2.pdf";
export const screenLabel = (screen: StoryScreen) => screen === "about" ? "About" : storySections.find(item => item.id === screen)!.label;
export const screenFromHash = (): StoryScreen => {
  const hash = window.location.hash.slice(1);
  if (hash === "about") return "about";
  return storySections.find(item => item.id === hash)?.id ?? "home";
};
