import { CreativeWorkSections } from "@/app/comics/_components/CreativeWorkSections"
import { EditionSection } from "@/app/comics/_components/EditionSection"
import { EditionsSection } from "@/app/comics/_components/EditionsSection"
import { PreviewSection } from "@/app/comics/_components/PreviewSection"
import { SectionsContainer } from "@/app/comics/_components/SectionsContainer"
import { createCrumbsForIssue } from "@/app/comics/_lib/createCrumbsForIssue"
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { CTA } from "@/components/CTA"
import { generateCreativeWorkMetadata } from "@/lib/schema/generateCreativeWorkMetadata"
import { Schema } from "@/lib/schema/Schema"
import { PALEOCENE_06 } from "./schema"
import { MIKE_KEESEY } from "@/app/creators/mike-keesey/schema"
import type { Metadata } from "next"
import {
  Definition,
  Definitions,
  DefinitionTerm,
} from "@/components/Definitions"
import { Price } from "@/components/Price"

export const metadata: Metadata = {
  ...generateCreativeWorkMetadata(PALEOCENE_06),
  alternates: { canonical: "/comics/paleocene/issues/06" },
  openGraph: { siteName: "Keesey Comics", url: "/comics/paleocene/issues/06" },
}
export default function Paleocene06() {
  return (
    <>
      <Schema thing={PALEOCENE_06} />
      <Breadcrumbs
        crumbs={createCrumbsForIssue("Paleocene", "/comics/paleocene", 6)}
      />
      <SectionsContainer>
        <CreativeWorkSections subject={PALEOCENE_06} creator={MIKE_KEESEY} />
        <PreviewSection
          images={[
            {
              alt: "Paleocene #6 - Front Cover",
              imgSrc: "/comics/paleocene/issues/06/front_cover.png",
            },
            {
              alt: "Paleocene #6 - Page1",
              imgSrc: "/comics/paleocene/issues/06/01.png",
            },
            {
              alt: "Paleocene #6 - Back Cover",
              imgSrc: "/comics/paleocene/issues/06/back_cover.png",
            },
          ]}
        />
        <EditionsSection>
          <EditionSection title="Coming in 2027">
            <a
              href="https://www.patreon.com/tmkeesey/posts?filters%5Btag%5D=paleocene6"
              rel="noopener roreferrer"
              target="_blank"
            >
              <CTA>Follow Progress</CTA>
            </a>
          </EditionSection>
          <EditionSection title="Black-and-White Preview">
            <Definitions className="flex-grow-1">
              <DefinitionTerm>Unit Price</DefinitionTerm>
              <Definition>
                <Price amount={3} abbreviate /> (<Price amount={4.5} /> on iOS)
              </Definition>
              <DefinitionTerm>File Format</DefinitionTerm>
              <Definition>PDF</Definition>
            </Definitions>
            <a
              href="https://www.patreon.com/tmkeesey/posts/paleocene-6-and-178623246?source=storefront"
              rel="noopener roreferrer"
              target="_blank"
            >
              <CTA>Read It Now</CTA>
            </a>
          </EditionSection>
          <EditionSection title="Get the latest updates!">
            <a href="/newsletter">
              <CTA>Subscribe Now</CTA>
            </a>
          </EditionSection>
        </EditionsSection>
      </SectionsContainer>
    </>
  )
}
