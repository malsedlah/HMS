import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AboutPage() {
  const teamImage = PlaceHolderImages.find((img) => img.id === 'staff-scheduling-feature');

  return (
    <div className="bg-background">
      <div className="container py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="max-w-xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              We build intuitive hospitality systems that fit real workflows.
            </h1>
            <p className="mt-8 text-xl text-muted-foreground">
              At Golden Swan, we're not just software developers; we're hospitality veterans. We've experienced the late-night check-ins, the frantic search for a free conference room, and the pain of piecing together guest data from a dozen different systems.
            </p>
            <p className="mt-6 text-lg text-muted-foreground">
              That's why we built Golden Swan HMS. Our system is designed from the ground up to address the unique challenges of modern resorts, especially those with multi-channel bookings and dynamic, seasonal staffing. We believe powerful technology should feel effortless, empowering your team to focus on what matters most: creating unforgettable guest experiences.
            </p>
          </div>
          {teamImage && (
            <div className="w-full">
              <Image
                src={teamImage.imageUrl}
                alt={teamImage.description}
                width={600}
                height={400}
                className="rounded-2xl shadow-xl"
                data-ai-hint={teamImage.imageHint}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
