import Link from "next/link";
import { BrandMark } from "./brand-mark";
import DownloadLessonButton from "./download-lesson-button";
import styles from "./financial-literacy.module.css";

const sections = [
  { id: "welcome", number: "01", label: "Welcome to money matters!!" },
  { id: "riya", number: "02", label: "Meet Riya" },
  { id: "money", number: "03", label: "What is money?" },
  { id: "needs-wants", number: "04", label: "Needs vs wants" },
  { id: "saving", number: "05", label: "The magic of saving" },
  { id: "shopping", number: "06", label: "Smart shopping" },
  { id: "budget", number: "07", label: "What is a budget?" },
  { id: "banks", number: "08", label: "Why do we need banks?" },
  { id: "digital-money", number: "09", label: "Digital money" },
  { id: "spend-save-share", number: "10", label: "Spend, Save, Share" },
  { id: "lets-play", number: "11", label: "Let’s Play" },
  { id: "responsibility", number: "12", label: "My money, my responsibility" },
];

const rupee = "₹";

function CoinIllustration() {
  return (
    <svg viewBox="0 0 310 230" role="img" aria-labelledby="coin-title">
      <title id="coin-title">A coin, a savings jar and a growing plant</title>
      <path d="M56 185h199" stroke="#1f3045" strokeWidth="4" strokeLinecap="round" />
      <path d="M117 80h83l-8 101h-67z" fill="#fff" stroke="#1f3045" strokeWidth="4" strokeLinejoin="round" />
      <path d="m138 80 4-14h33l4 14" fill="#eaf7fb" stroke="#1f3045" strokeWidth="4" strokeLinejoin="round" />
      <path d="M148 110c0-11 20-11 20 0s-20 11-20 22 20 11 20 0m-10-33v52" fill="none" stroke="#c87016" strokeWidth="5" strokeLinecap="round" />
      <path d="M155 157c0-19 2-36 11-49" fill="none" stroke="#287a4e" strokeWidth="4" strokeLinecap="round" />
      <path d="M161 128c-14-2-20-10-20-19 12 0 20 7 20 19Zm3-8c1-13 9-20 19-21 1 11-6 19-19 21Z" fill="#a4df9b" stroke="#287a4e" strokeWidth="2" />
      <circle cx="75" cy="142" r="31" fill="#ffcf65" stroke="#1f3045" strokeWidth="4" />
      <path d="M64 143h22m-11-11v22" stroke="#1f3045" strokeWidth="4" strokeLinecap="round" />
      <path d="M219 63c20-17 42-11 51 9-20 8-39 4-51-9Z" fill="#ff9a86" stroke="#1f3045" strokeWidth="3" />
      <path d="M235 70c-4 9-12 15-24 17" fill="none" stroke="#1f3045" strokeWidth="3" strokeLinecap="round" />
      <circle cx="89" cy="49" r="5" fill="#246b98" />
      <circle cx="222" cy="127" r="6" fill="#c4b5fd" />
    </svg>
  );
}

function LessonHeader() {
  return (
    <>
      <header className={styles.topbar}>
        <Link className={styles.brand} href="/" aria-label="Laxmi Katoch Workshop home">
          <span className={styles.brandMark}><BrandMark /></span>
          <span>Laxmi Katoch Workshop</span>
        </Link>
        <div className={styles.headerActions}>
          <span className={styles.edition}>CLASSROOM EDITION <b>01</b></span>
          <DownloadLessonButton />
        </div>
      </header>
      <nav className={styles.breadcrumb} aria-label="Course path">
        <Link href="/">Home</Link><span aria-hidden="true">/</span>
        <Link href="/class-5/">Class 5</Link><span aria-hidden="true">/</span>
        <strong>Financial Literacy</strong>
      </nav>
    </>
  );
}

function SectionHeading({
  number,
  eyebrow,
  title,
  intro,
}: {
  number: string;
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <div className={styles.sectionHeading}>
      <div>
        <p className={styles.eyebrow}>{number} / {eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <p className={styles.sectionIntro}>{intro}</p>
    </div>
  );
}

function Takeaway({ children }: { children: React.ReactNode }) {
  return (
    <aside className={styles.takeaway}>
      <span aria-hidden="true">✦</span>
      <p><strong>Remember:</strong> {children}</p>
    </aside>
  );
}

export default function FinancialLiteracyLesson() {
  return (
    <div className={styles.lessonShell}>
      <LessonHeader />
      <div className={styles.pageGrid}>
        <aside className={styles.rail} aria-label="Chapter navigation">
          <div className={styles.railHeading}>
            <span className={styles.eyebrow}>LIFE SKILLS · CHAPTER 01</span>
            <p>Financial<br />Literacy</p>
          </div>
          <nav aria-label="In this lesson">
            <span className={styles.railLabel}>IN THIS LESSON</span>
            {sections.map((section) => (
              <a className={styles.railLink} href={`#${section.id}`} key={section.id}>
                <span>{section.number}</span>{section.label}
              </a>
            ))}
          </nav>
          <div className={styles.teacherNote}>
            <span aria-hidden="true">✳</span>
            <p className={styles.eyebrow}>TEACHER’S NOTE</p>
            <p>Invite children to share ideas; there is no single “right” family budget.</p>
            <small>40 MIN · TALK + TRY</small>
          </div>
        </aside>

        <main className={styles.lessonContent}>
          <section className={styles.hero} id="welcome">
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}><span /> EVERYDAY SKILLS · CLASS 5</p>
              <h1>Welcome to<br /><em>money matters!!</em></h1>
              <p className={styles.heroLede}>
                Money helps us make choices. Let’s learn to use it thoughtfully, safely and kindly.
              </p>
              <div className={styles.heroTags}>
                <span>NOTICE</span><i>→</i><span>PLAN</span><i>→</i><span>CHOOSE</span>
              </div>
            </div>
            <div className={styles.heroArt}><CoinIllustration /></div>
            <p className={styles.heroCaption}>A LITTLE KNOWLEDGE GOES A LONG WAY <span>✦</span></p>
          </section>

          <section className={styles.welcomeNote}>
            <span className={styles.dropCap}>I</span>
            <p>
              Imagine you have <strong>{rupee}100</strong> to spend at a school fair. What would you do with it? You might buy a snack, save some for later, or share with a friend.
              <strong> Financial literacy is learning how to make those money choices well.</strong>
            </p>
            <span className={styles.sideNote}>YOUR MONEY<br />JOURNEY STARTS HERE</span>
          </section>

          <section className={styles.lessonSection} id="riya">
            <SectionHeading
              number="02"
              eyebrow="A STORY ABOUT CHOICES"
              title="Meet Riya"
              intro="Riya is in Class 5. She has a small goal and a plan to reach it."
            />
            <div className={styles.storyCard}>
              <div className={styles.storyAvatar} aria-hidden="true">R</div>
              <div>
                <p className={styles.cardEyebrow}>RIYA’S LITTLE MONEY PLAN</p>
                <p className={styles.storyQuote}>“I want to buy a storybook that costs {rupee}120. I get {rupee}30 each week for helping at home. I’ll save {rupee}20 each week and keep {rupee}10 for a snack.”</p>
                <p className={styles.muted}>After six weeks, Riya will have saved {rupee}120. Her family decides together what is appropriate for her.</p>
              </div>
            </div>
            <div className={styles.cardGrid}>
              <article className={styles.miniCard}><span>01</span><h3>She has a goal</h3><p>A storybook gives her saving a purpose.</p></article>
              <article className={styles.miniCard}><span>02</span><h3>She makes a plan</h3><p>She chooses how much to save and spend.</p></article>
              <article className={styles.miniCard}><span>03</span><h3>She keeps track</h3><p>She checks her plan with a trusted grown-up.</p></article>
            </div>
            <Takeaway>People and families make different money choices. Talk kindly and never tease someone about money.</Takeaway>
          </section>

          <section className={`${styles.lessonSection} ${styles.tintedSection}`} id="money">
            <SectionHeading
              number="03"
              eyebrow="THE BASICS"
              title="What is money?"
              intro="Money is something people agree to use when they buy or sell things."
            />
            <div className={styles.threeCards}>
              <article className={styles.conceptCard}><span className={styles.conceptIcon}>↔</span><h3>It helps us exchange</h3><p>Instead of swapping a toy for a pencil, we can use money to pay for each one.</p></article>
              <article className={styles.conceptCard}><span className={styles.conceptIcon}>₹</span><h3>It helps compare</h3><p>A price tells us how much money something costs, so we can compare choices.</p></article>
              <article className={styles.conceptCard}><span className={styles.conceptIcon}>◷</span><h3>It can be saved</h3><p>Money kept safely can be used later for a need or a goal.</p></article>
            </div>
            <div className={styles.noteStrip}><strong>In India</strong><span>We use rupees and paise. {rupee}1 = 100 paise. Money can be coins, notes or a digital record.</span></div>
            <Takeaway>Money is useful, but it is a tool—not a measure of how important a person is.</Takeaway>
          </section>

          <section className={styles.lessonSection} id="needs-wants">
            <SectionHeading
              number="04"
              eyebrow="PAUSE AND THINK"
              title="Needs vs wants"
              intro="A need helps us stay safe, healthy and ready to learn. A want is something nice to have."
            />
            <div className={styles.needsGrid}>
              <article className={`${styles.choiceCard} ${styles.needCard}`}>
                <span className={styles.choiceLabel}>NEEDS</span><h3>Important for everyday life</h3>
                <ul><li>Healthy food and clean water</li><li>A safe place to live</li><li>Clothes for the weather</li><li>Books and supplies for learning</li></ul>
              </article>
              <div className={styles.versus} aria-label="and">AND</div>
              <article className={`${styles.choiceCard} ${styles.wantCard}`}>
                <span className={styles.choiceLabel}>WANTS</span><h3>Fun extras we would enjoy</h3>
                <ul><li>A new game when one already works</li><li>A treat after school</li><li>A shiny sticker collection</li><li>The latest toy a friend has</li></ul>
              </article>
            </div>
            <div className={styles.questionBox}>
              <span aria-hidden="true">?</span>
              <p><strong>It can depend!</strong> A raincoat may be a need on a rainy day. A second raincoat in sunny weather might be a want. Ask: “Do I need it now? What happens if I wait?”</p>
            </div>
          </section>

          <section className={`${styles.lessonSection} ${styles.tintedSection}`} id="saving">
            <SectionHeading
              number="05"
              eyebrow="SMALL STEPS, BIG GOALS"
              title="The magic of saving"
              intro="Saving means keeping some money for later. Small amounts can add up over time."
            />
            <div className={styles.savingPath}>
              <div className={styles.jar} aria-label="A savings jar with coins"><span>{rupee}</span><i /><i /><i /></div>
              <div className={styles.pathSteps}>
                <div><b>1</b><p><strong>Choose a goal.</strong> What are you saving for?</p></div>
                <div><b>2</b><p><strong>Pick an amount.</strong> Save what you can, with your grown-up’s help.</p></div>
                <div><b>3</b><p><strong>Keep it safe.</strong> Use a safe place chosen with a trusted adult.</p></div>
                <div><b>4</b><p><strong>Check your progress.</strong> Count it together and celebrate patience.</p></div>
              </div>
            </div>
            <div className={styles.mathStrip}>
              <span>TRY THE MATH</span>
              <p>Save {rupee}10 each week for 5 weeks</p>
              <strong>{rupee}10 × 5 = {rupee}50</strong>
            </div>
            <Takeaway>You do not have to save a lot at once. A steady little habit can help you reach a goal.</Takeaway>
          </section>

          <section className={styles.lessonSection} id="shopping">
            <SectionHeading
              number="06"
              eyebrow="BE A THOUGHTFUL SHOPPER"
              title="Smart shopping"
              intro="A good choice is not always the cheapest one. Think about what you need, the price and the quality."
            />
            <div className={styles.shoppingList}>
              {[
                ["Make a list", "Know what you need before you shop."],
                ["Compare", "Look at prices, size and quality—not just the bright label."],
                ["Pause", "Ask: “Do I need it? Is it in my plan? Can it wait?”"],
                ["Check", "With a grown-up, check the change and keep the receipt."],
              ].map(([title, copy], index) => (
                <div className={styles.shoppingStep} key={title}>
                  <span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{copy}</p></div>
                </div>
              ))}
            </div>
            <div className={styles.pricePuzzle}>
              <p className={styles.cardEyebrow}>A QUICK PRICE PUZZLE</p>
              <p>One pencil costs {rupee}8. A pack of 3 pencils costs {rupee}21. If you need 3 pencils, which costs less?</p>
              <details><summary>Show the answer</summary><p>Three single pencils cost {rupee}24, so the pack costs {rupee}3 less. Only buy the pack if you really need all three!</p></details>
            </div>
          </section>

          <section className={`${styles.lessonSection} ${styles.tintedSection}`} id="budget">
            <SectionHeading
              number="07"
              eyebrow="MAKE A SIMPLE PLAN"
              title="What is a budget?"
              intro="A budget is a plan for money coming in and money going out. It helps us decide before we spend."
            />
            <div className={styles.budgetCard}>
              <div className={styles.budgetHeader}><div><span className={styles.cardEyebrow}>RIYA’S MADE-UP WEEKLY PLAN</span><h3>Money to plan: {rupee}30</h3></div><span className={styles.budgetStamp}>PLAN<br />AHEAD</span></div>
              <div className={styles.budgetRow}><span>Save toward her book</span><b>{rupee}20</b></div>
              <div className={styles.budgetRow}><span>Snack money</span><b>{rupee}10</b></div>
              <div className={`${styles.budgetRow} ${styles.budgetTotal}`}><span>Total planned</span><b>{rupee}30</b></div>
              <p className={styles.muted}>A pretend example only. Real family budgets are private and can look very different.</p>
            </div>
            <div className={styles.formula}><span>MONEY IN</span><b>−</b><span>MONEY OUT</span><b>=</b><span>WHAT’S LEFT</span></div>
            <Takeaway>A budget is a helpful plan, not a promise that everything will go perfectly. Plans can change.</Takeaway>
          </section>

          <section className={styles.lessonSection} id="banks">
            <SectionHeading
              number="08"
              eyebrow="WHERE MONEY CAN BE KEPT"
              title="Why do we need banks?"
              intro="A bank is a place that helps adults look after and use money."
            />
            <div className={styles.bankGrid}>
              <article><span aria-hidden="true">▣</span><h3>Keep money safer</h3><p>Adults can keep savings in a bank account instead of carrying lots of cash.</p></article>
              <article><span aria-hidden="true">↗</span><h3>Move money</h3><p>Banks help people send and receive money, including paying for things.</p></article>
              <article><span aria-hidden="true">◎</span><h3>Plan for later</h3><p>Some accounts help savings grow over time. Adults can ask the bank how it works.</p></article>
            </div>
            <div className={styles.adultNote}><strong>Grown-up guide:</strong> Bank accounts, cards and money decisions belong with a trusted adult. Never use someone else’s account or card without permission.</div>
          </section>

          <section className={`${styles.lessonSection} ${styles.tintedSection}`} id="digital-money">
            <SectionHeading
              number="09"
              eyebrow="MONEY WITHOUT NOTES"
              title="Digital money"
              intro="Digital money is shown on a screen instead of being held as coins or notes."
            />
            <div className={styles.digitalFlow} aria-label="A digital payment is checked, approved by an adult and confirmed">
              <div><span>01</span><b>CHECK</b><small>Right person?<br />Right amount?</small></div>
              <i aria-hidden="true">→</i>
              <div><span>02</span><b>ASK</b><small>A trusted adult<br />handles payment</small></div>
              <i aria-hidden="true">→</i>
              <div><span>03</span><b>CONFIRM</b><small>Check the screen<br />and receipt</small></div>
            </div>
            <div className={styles.safetyCard}>
              <p className={styles.cardEyebrow}>YOUR DIGITAL SAFETY RULES</p>
              <ul><li>Never share a PIN, password or one-time code—even with a friend.</li><li>Ask a trusted adult before tapping, scanning or paying.</li><li>Stop and tell an adult if a message asks for private details or feels strange.</li><li>Never keep or share another person’s payment details.</li></ul>
            </div>
            <Takeaway>A screen can make payment quick, but always check with a trusted grown-up first.</Takeaway>
          </section>

          <section className={styles.lessonSection} id="spend-save-share">
            <SectionHeading
              number="10"
              eyebrow="THREE WAYS TO MAKE A CHOICE"
              title="Spend, Save, Share"
              intro="When money comes your way, you can think about three thoughtful choices."
            />
            <div className={styles.threeChoices}>
              <article className={styles.spendChoice}><span>01</span><h3>Spend</h3><p>Use some for a need or a small treat in your plan.</p><i aria-hidden="true">↗</i></article>
              <article className={styles.saveChoice}><span>02</span><h3>Save</h3><p>Keep some for a goal or something you may need later.</p><i aria-hidden="true">◷</i></article>
              <article className={styles.shareChoice}><span>03</span><h3>Share</h3><p>If you choose, give or help in a way that feels right and is okay with your grown-up.</p><i aria-hidden="true">♡</i></article>
            </div>
            <p className={styles.balanceNote}>There is no magic percentage. Every family is different, and children should make choices with a trusted adult.</p>
          </section>

          <section className={`${styles.lessonSection} ${styles.activitySection}`} id="lets-play">
            <SectionHeading
              number="11"
              eyebrow="HANDS-ON ACTIVITY"
              title="Let’s Play"
              intro="Try this mini-market game with a friend, a family member or your class."
            />
            <div className={styles.gameBoard}>
              <div className={styles.gameIntro}><span>THE {rupee}50 MARKET</span><p>You have {rupee}50 in pretend money. Pick what you would buy, then see what is left.</p></div>
              <div className={styles.marketItems}>
                {[["Notebook", "Need", 20], ["Fruit", "Need", 15], ["Sticker sheet", "Want", 10], ["Toy car", "Want", 35], ["Pencil", "Need", 5]].map(([name, kind, price]) => (
                  <div className={styles.marketItem} key={name as string}><span>{kind}</span><strong>{name}</strong><b>{rupee}{price}</b></div>
                ))}
              </div>
              <ol className={styles.gameSteps}><li>Choose items without spending more than {rupee}50.</li><li>Write down your picks and add their prices.</li><li>Explain one need and one want you chose.</li><li>What would you do with any money left?</li></ol>
              <p className={styles.gamePrompt}><strong>Bonus round:</strong> A friend gives you {rupee}10 more. Does your plan change? Why or why not?</p>
            </div>
            <div className={styles.activityFooter}><span>YOU’LL NEED</span><p>Paper · pencil · pretend coins or counters</p><span>10 MINUTES</span></div>
          </section>

          <section className={styles.lessonSection} id="responsibility">
            <SectionHeading
              number="12"
              eyebrow="YOU’RE THE MONEY MANAGER"
              title="My money, my responsibility"
              intro="Being responsible means making careful choices, keeping money safe and asking for help when you need it."
            />
            <div className={styles.checklist}>
              <p className={styles.cardEyebrow}>MY MONEY-MATTERS CHECKLIST</p>
              {[
                "I can tell a need from a want.",
                "I can make a simple plan before spending.",
                "I can save toward a goal, one small step at a time.",
                "I keep money and private codes safe.",
                "I ask a trusted grown-up before a money decision.",
                "I respect that families make different choices.",
              ].map((item) => <p key={item}><span aria-hidden="true">□</span>{item}</p>)}
            </div>
            <div className={styles.reflection}>
              <span>ONE LAST QUESTION</span>
              <p>What is one money choice you want to practise this week?</p>
              <div />
            </div>
            <footer className={styles.footer}>
              <span><BrandMark /> LAXMI KATOCH WORKSHOP</span>
              <p>Notice · Plan · Choose</p>
            </footer>
          </section>
        </main>
      </div>
    </div>
  );
}
