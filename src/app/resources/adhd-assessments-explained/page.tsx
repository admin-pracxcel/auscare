import type { Metadata } from "next";
import { ArticleHeader } from "@/components/resources/article-header";
import { ArticleProse } from "@/components/resources/article-prose";
import { ArticleAuthor } from "@/components/resources/article-author";
import { FaqGroup } from "@/components/faqs/faq-group";
import { AudienceCta } from "@/components/audience/audience-cta";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title:
    "ADHD Assessments Explained: What to Expect | AusCare Psychology",
  description:
    "A plain-English guide to ADHD assessments, including the signs, what the process involves and how a diagnosis can help. From the psychologists at AusCare in Berwick.",
};

export default function AdhdAssessmentsExplainedPage() {
  return (
    <>
      <ArticleHeader
        title="ADHD assessments explained: what to expect and who they help"
        image="/images/concern-adhd.jpg"
      />

      <ArticleProse>
        <p>
          If you have ever wondered whether ADHD might explain some
          long-standing struggles with focus, organisation or
          restlessness, you are in good company. More and more adults and
          families are seeking answers, and a proper assessment is the way
          to get them. This article explains what an ADHD assessment
          actually involves, the signs that one might help, and how a
          clear diagnosis can change things for the better.
        </p>

        <h2>What is ADHD, really?</h2>
        <p>
          ADHD, or attention deficit hyperactivity disorder, is a difference
          in how the brain manages attention, activity and impulse. It is
          not a matter of laziness or a lack of intelligence, and it is not
          something a person simply grows out of, although it can look
          quite different at different ages. Some people mainly experience
          inattention, some mainly experience restlessness and impulsivity,
          and many experience a mix of both. Because it is so often
          misunderstood, plenty of people reach adulthood without ever
          being recognised.
        </p>

        <h2>Signs an assessment might help</h2>
        <p>
          There is no single picture of ADHD, but some patterns come up
          again and again. Adults often describe difficulty starting or
          finishing tasks, losing track of time, forgetting appointments,
          feeling restless or easily bored, making impulsive decisions, or
          a lifelong sense of not performing to their potential despite
          real effort. In children and teenagers, it can show as trouble
          sitting still, difficulty following instructions, forgetfulness,
          big emotions, or struggling to stay on task at school. If several
          of these feel familiar and they are getting in the way of daily
          life, an assessment can bring clarity.
        </p>

        <h2>What the assessment process involves</h2>
        <p>
          A reliable ADHD assessment is thorough, because several other
          things, including anxiety and poor sleep, can look a little like
          ADHD. Your psychologist gathers information from more than one
          source to be sure. The process usually starts with a conversation
          about your history and current concerns, followed by structured
          questionnaires and one or more assessment sessions. Where it
          helps, information is also gathered from someone who knows you
          well, such as a parent, partner or teacher. Everything is then
          drawn together into a written report, and you sit down with your
          psychologist for a feedback session to talk through what it all
          means.
        </p>

        <h2>How a diagnosis can help</h2>
        <p>
          For many people, an assessment brings a profound sense of relief
          and self-understanding, replacing years of self-criticism with a
          clearer explanation. Beyond that, it opens doors. A diagnosis can
          guide practical strategies for focus and organisation, support
          adjustments at school or work, and, where appropriate, inform a
          conversation with a GP or psychiatrist about medication. Even
          when the answer is that ADHD is not present, the assessment
          still points you toward what is going on and how to address it.
        </p>
      </ArticleProse>

      <ArticleAuthor
        name="Firstname Lastname"
        role="Psychologist, AusCare Psychology"
        bio="A registered psychologist at AusCare with a special interest in attention, learning and development. Works with children, teenagers and adults across assessment and therapy."
        image="/images/team-plate-1.jpg"
      />

      <FaqGroup
        tone="mist"
        heading="Frequently asked"
        emphasis="questions."
        items={[
          {
            q: "Can adults really be assessed for ADHD?",
            a: (
              <>
                Yes, and many are. Adult assessment is common and
                valuable, often prompted by recognising the signs after a
                child or friend is diagnosed.
              </>
            ),
          },
          {
            q: "How long does it take?",
            a: (
              <>
                The process generally spans a few appointments over a
                couple of weeks, followed by your report and a feedback
                session.
              </>
            ),
          },
          {
            q: "Do I need a referral?",
            a: (
              <>
                No referral is needed to book an assessment with a
                psychologist. A GP or psychiatrist becomes involved only
                if you later choose to discuss medication.
              </>
            ),
          },
        ]}
      />

      <AudienceCta
        heading="Ready to find out"
        emphasis="more?"
        intro="Our psychologists provide comprehensive ADHD assessments in Berwick and across Melbourne, with the same care and clarity described here."
        ctas={[
          {
            label: "Enquire about an ADHD assessment",
            href: "/assessments/adhd-assessment/",
          },
          { label: "Book an appointment", href: site.bookingUrl },
        ]}
      />
    </>
  );
}
