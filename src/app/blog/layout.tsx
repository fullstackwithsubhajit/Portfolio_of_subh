import BlogSplashIntro from "@/components/blog/BlogSplashIntro";

export default function BlogLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <BlogSplashIntro />
      {children}
    </>
  );
}
