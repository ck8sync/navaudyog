import type { Metadata } from 'next'
import LegalPageLayout, { type LegalTocItem } from '@/components/LegalPageLayout'

export const metadata: Metadata = {
  title: 'Privacy Policy | Nava Udyog',
  description:
    'Learn how Nava Udyog collects, uses, shares, and protects your personal data under India’s Digital Personal Data Protection Act, 2023.',
}

const privacyToc: LegalTocItem[] = [
  { id: 'section-1', number: '1', title: 'About this policy' },
  { id: 'section-2', number: '2', title: 'The short version' },
  { id: 'section-3', number: '3', title: 'Personal data we collect' },
  { id: 'section-4', number: '4', title: 'How we use your data' },
  { id: 'section-5', number: '5', title: 'How we use AI' },
  { id: 'section-6', number: '6', title: 'Who we share data with' },
  { id: 'section-7', number: '7', title: 'Events and QR sign-ups' },
  { id: 'section-8', number: '8', title: 'How long we keep data' },
  { id: 'section-9', number: '9', title: 'Security' },
  { id: 'section-10', number: '10', title: 'Your rights and choices' },
  { id: 'section-11', number: '11', title: 'Cookies and analytics' },
  { id: 'section-12', number: '12', title: 'Where data is stored' },
  { id: 'section-13', number: '13', title: 'Children' },
  { id: 'section-14', number: '14', title: 'Upcoming HR services' },
  { id: 'section-15', number: '15', title: 'Changes to this policy' },
  { id: 'section-16', number: '16', title: 'Contact and Grievance Officer' },
]

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      activePage="privacy"
      title="Nava Udyog Privacy Policy"
      effectiveDate="[date]"
      lastUpdated="3 November 2026"
      draftNote="Draft for legal review. Text in [square brackets] needs your details or a decision before you publish."
      toc={privacyToc}
    >
      <section>
        <h2 id="section-1">1. About this policy</h2>
        <p>
          Nava Udyog (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is operated by [legal
          company name], [registered address], India. This policy explains what personal data we
          collect, why we use it, who we share it with, and the choices you have when you use our
          website, apps and events (the &ldquo;Services&rdquo;).
        </p>
        <p>
          For personal data whose use we decide, we are the &ldquo;Data Fiduciary&rdquo; under
          India&rsquo;s Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;). We aim
          to follow the DPDP Rules, 2025, including their phased start dates.
        </p>
      </section>

      <section>
        <h2 id="section-2">2. The short version</h2>
        <ul>
          <li>
            We collect only what we need to match workers with jobs and help employers hire.
          </li>
          <li>
            Your profile is shared with an employer only when you apply, or when you ask us to share
            it.
          </li>
          <li>We use AI to suggest matches. People, not AI alone, make hiring decisions.</li>
          <li>We do not sell your personal data.</li>
          <li>You can see, correct or delete your data, and withdraw consent, at any time.</li>
          <li>You must be 18 or older to use our Services.</li>
        </ul>
      </section>

      <section>
        <h2 id="section-3">3. Personal data we collect</h2>

        <h3>From job seekers</h3>
        <ul>
          <li>
            Account details: name, mobile number, email address, and a password (stored in protected
            form).
          </li>
          <li>
            Work profile: trade or industry, skills, years of experience, qualification, current and
            preferred location, and preferred employment type and work mode.
          </li>
          <li>Applications you send and employers&rsquo; responses.</li>
        </ul>

        <h3>From employers</h3>
        <ul>
          <li>
            The contact person&rsquo;s name, mobile number and email address, and the
            company&rsquo;s name, industry and size.
          </li>
          <li>Job posts: role, pay, location, number of openings and description.</li>
        </ul>

        <h3>From event sign-ups (QR forms)</h3>
        <ul>
          <li>
            The details you enter on the form, the event you signed up at, and how you reached us
            (for example, a QR code).
          </li>
        </ul>

        <h3>Collected automatically</h3>
        <ul>
          <li>
            Device and usage data such as IP address, browser type, pages viewed and time of use.
          </li>
          <li>
            Cookies and similar tools (see{' '}
            <a href="#section-11" className="font-semibold text-primary underline underline-offset-2">
              section 11
            </a>
            ).
          </li>
        </ul>

        <h3>Records we keep</h3>
        <ul>
          <li>
            Your consent choices, the version of this policy you accepted, and your messages with
            our support team.
          </li>
        </ul>

        <p>
          We do not ask for Aadhaar, PAN, bank account or health details when you sign up. If we
          launch services that need them (such as payroll), we will ask separately and give you a
          new notice first.
        </p>
      </section>

      <section>
        <h2 id="section-4">4. How we use your data</h2>
        <p>We use personal data to:</p>
        <ul>
          <li>create and secure your account, and verify your mobile number or email;</li>
          <li>show you jobs, suggest matches and let you apply in one tap;</li>
          <li>share your profile with an employer when you apply or ask us to;</li>
          <li>help employers post jobs, review applicants and contact them;</li>
          <li>contact you about your account, applications, hiring requests and event follow-ups;</li>
          <li>run, fix and improve the Services, and protect them from fraud and misuse;</li>
          <li>meet our legal duties and handle disputes;</li>
          <li>send marketing messages, only if you have said yes.</li>
        </ul>
        <p>
          Our main basis is your consent, given through a clear notice when you sign up or submit a
          form. We may also process data without consent where the DPDP Act allows it, for example
          to follow the law, or when you voluntarily give data for a purpose and have not objected
          to its use. You can withdraw consent at any time (see{' '}
          <a href="#section-10" className="font-semibold text-primary underline underline-offset-2">
            section 10
          </a>
          ).
        </p>
      </section>

      <section>
        <h2 id="section-5">5. How we use AI</h2>
        <p>
          We use AI tools to read the skills and preferences you give us and to suggest jobs or
          candidates that fit. AI suggestions can be wrong or incomplete.
        </p>
        <ul>
          <li>
            Employers and job seekers make their own decisions. AI does not make final hiring
            decisions. [Confirm]
          </li>
          <li>You can ask a person at Nava Udyog to review a match or ranking that affects you.</li>
          <li>
            We do not allow our AI providers to use your personal data to train their own models.
            [Confirm against your AI provider&rsquo;s terms]
          </li>
          <li>
            We do not use AI to infer sensitive traits such as religion, caste or health. [Confirm]
          </li>
        </ul>
      </section>

      <section>
        <h2 id="section-6">6. Who we share data with</h2>
        <ul>
          <li>
            <strong>Employers.</strong> When you apply for a job or ask us to share your profile,
            that employer receives your name, contact details and work profile. Employers must use
            this only to consider you for work. Each employer is responsible for the data it
            receives.
          </li>
          <li>
            <strong>Job seekers.</strong> Your company details and job posts are visible to job
            seekers.
          </li>
          <li>
            <strong>Service providers</strong> that work for us under contract, such as cloud
            hosting [for example, Vercel], database, SMS and email delivery, analytics and AI
            providers. They may use data only to provide their service to us.
          </li>
          <li>
            <strong>Authorities and courts</strong>, when the law requires it or to protect rights
            and safety.
          </li>
          <li>
            <strong>A buyer or successor</strong>, if we merge with or sell the business. We will
            tell you, and the same protections will apply.
          </li>
        </ul>
        <p>We do not sell personal data or share it for third-party advertising.</p>
      </section>

      <section>
        <h2 id="section-7">7. Events and QR sign-ups</h2>
        <p>
          When you sign up at an event, we use your details to respond to your request and to follow
          up about jobs, hiring or services. We ask for your consent with a checkbox on the form. If
          you do not create an account, we keep event details for [12 months] and then delete them.
        </p>
      </section>

      <section>
        <h2 id="section-8">8. How long we keep data</h2>
        <ul>
          <li>
            Account data: while your account is active, and deleted within [90] days after you close
            it.
          </li>
          <li>
            Inactive accounts: after [3 years] without activity we will email you, and we will give
            you at least 48 hours&rsquo; notice before deleting the account.
          </li>
          <li>Event sign-ups without an account: [12 months].</li>
          <li>Security and access logs: at least one year, as the law requires.</li>
          <li>
            Records we must keep by law, such as for tax or legal disputes: for as long as the law
            requires.
          </li>
        </ul>
      </section>

      <section>
        <h2 id="section-9">9. Security</h2>
        <p>
          We use encryption in transit, access controls and [protected password storage]. No system
          is perfectly secure. If a data breach affects you, we will tell you and the Data
          Protection Board of India as the law requires.
        </p>
      </section>

      <section>
        <h2 id="section-10">10. Your rights and choices</h2>
        <p>You can:</p>
        <ul>
          <li>ask for a summary of the personal data we hold and how we use it;</li>
          <li>
            correct, complete or update your data (most of it can be edited in your profile);
          </li>
          <li>ask us to erase your data;</li>
          <li>
            withdraw your consent at any time. This is as easy as giving it: use your account
            settings or email us. Withdrawing does not affect lawful use before you withdrew;
          </li>
          <li>raise a grievance with us;</li>
          <li>nominate another person to exercise your rights if you die or cannot act for yourself.</li>
        </ul>
        <p>
          To use a right, write to [privacy email] from the email address or mobile number on your
          account. We reply within [30] days. If you are not satisfied after using our grievance
          process, you can complain to the Data Protection Board of India.
        </p>
        <p>
          If you withdraw consent or ask for erasure, some Services, such as applying for jobs, may
          stop working.
        </p>
      </section>

      <section>
        <h2 id="section-11">11. Cookies and analytics</h2>
        <p>
          We use essential cookies to keep you signed in and secure. We use [analytics tools] to
          understand how the Services are used. [We do not use advertising cookies.] You can block
          cookies in your browser, but parts of the Services may not work.
        </p>
      </section>

      <section>
        <h2 id="section-12">12. Where data is stored</h2>
        <p>
          Our providers may store data on servers in [India / other countries]. We transfer data
          outside India only as the law allows.
        </p>
      </section>

      <section>
        <h2 id="section-13">13. Children</h2>
        <p>
          Our Services are for people aged 18 and over. We do not knowingly collect data from anyone
          under 18. If we find that we have, we will delete it. Please tell us at [privacy email] if
          you think a child has signed up.
        </p>
      </section>

      <section>
        <h2 id="section-14">14. Upcoming HR services</h2>
        <p>
          We plan to add attendance, payroll, leave management and training tools for employers.
          When these launch, the employer will usually decide how its employees&rsquo; data is used,
          and we will process it on the employer&rsquo;s behalf. We will update this policy and give
          you a clear notice before we collect new kinds of data.
        </p>
      </section>

      <section>
        <h2 id="section-15">15. Changes to this policy</h2>
        <p>
          We may update this policy. For important changes we will tell you by email, SMS or in the
          app before they apply, and we will ask for fresh consent where the law requires it.
        </p>
      </section>

      <section>
        <h2 id="section-16">16. Contact and Grievance Officer</h2>
        <p>
          [Name], Grievance Officer, [legal company name], [address]. Email: [privacy email]. Phone:
          [number]. Hours: [days and times].
        </p>
        <p>
          We acknowledge grievances within [3] days and resolve them within [30] days, and in every
          case within the time the law allows (no more than 90 days).
        </p>
      </section>
    </LegalPageLayout>
  )
}
