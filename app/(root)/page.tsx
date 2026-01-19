import SearchForm from "../../components/SearchForm";
import StartupList from "@/components/StartupList";
import { STARTUPS_QUERY } from "@/sanity/lib/queries";
import { sanityFetch, SanityLive } from "@/sanity/lib/live";
import { auth } from "@/auth";
import HeroAnimation from "@/components/animations/HeroAnimation";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ query?: string }>;
}) {
  const query = (await searchParams).query;
  const params = { search: query || null };

  const session = await auth();
  const { data: POSTS } = await sanityFetch({ query: STARTUPS_QUERY, params });
  return (
    <>
      <section className="pink_container">
        <HeroAnimation>
          <div className="flex flex-col items-center">
            <h1 className="heading hero-element mb-6">
              Pitch Your Startup, <br />
              Connect With Entrepreneurs
            </h1>

            <p className="sub-heading !max-w-3xl hero-element mb-8">
              Submit Ideas, Vote on Pitches, and Get Noticed in Virtual
              Competitions.
            </p>

            <div className="hero-element w-full max-w-2xl">
              <SearchForm query={query} />
            </div>
          </div>
        </HeroAnimation>
      </section>
      <section className="section_container">
        <p className="text-30-semibold mb-6">
          {query ? `Search results for "${query}"` : "Latest Pitches"}
        </p>
        <StartupList posts={POSTS} />
      </section>
      <SanityLive />
    </>
  );
}
