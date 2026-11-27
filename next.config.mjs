import createMDX from "@next/mdx";

export default createMDX()({
  pageExtensions: ["ts", "tsx", "mdx"],
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/projects/workshop-guide", destination: "/projects/ai-wearable-hackathon", permanent: true },
    ];
  },
});
