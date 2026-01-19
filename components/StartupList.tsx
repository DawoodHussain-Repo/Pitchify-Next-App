"use client";

import { StartupTypeCard } from "@/components/StartupCard";
import StartupCard from "@/components/StartupCard";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function StartupList({ posts }: { posts: StartupTypeCard[] }) {
  const containerRef = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      if (containerRef.current && posts.length > 0) {
        gsap.from(containerRef.current.children, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      }
    },
    { scope: containerRef, dependencies: [posts] },
  );

  return (
    <ul ref={containerRef} className="mt-7 card_grid">
      {posts.length > 0 ? (
        posts.map((post: StartupTypeCard) => (
          <li key={post._id} className="h-full">
            <StartupCard post={post} />
          </li>
        ))
      ) : (
        <h1 className="text-30-semibold">No Startup Listed Yet :(</h1>
      )}
    </ul>
  );
}
