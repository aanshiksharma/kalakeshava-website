import { Suspense } from "react";

type Props = { params: Promise<{ slug: string }> };

export default async function EventPage({ params }: Props) {
  const { slug } = await params;

  return <Suspense fallback={"Loading..."}>{slug}</Suspense>;
}
