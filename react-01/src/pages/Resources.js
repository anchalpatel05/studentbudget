import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import AppItem from '../components/AppItem';
import AppModal from '../components/AppModal';
import AppForm from '../components/AppForm';
import DiscountCard from '../components/DiscountCard';
import GovCard from '../components/GovCard';
import MoneyWin from '../components/MoneyWin';
import MapCard from '../components/MapCard';
import ContactForm from '../components/ContactForm';
import { API_URL } from '../config';
import './Resources.css';

const discounts = [
  { icon: '🎵', name: 'Spotify Student', tag: '50% off', text: 'Half-price premium subscription with your .edu email. Also includes Hulu and Showtime.' },
  { icon: '🍎', name: 'Apple Music Student', tag: '50% off', text: 'Student pricing available with university verification through UNiDAYS.' },
  { icon: '📦', name: 'Amazon Prime Student', tag: '50% off', text: '6-month free trial, then half price. Free shipping, Prime Video, and free Grubhub+ for a year.' },
  { icon: '🎨', name: 'Adobe Creative Cloud', tag: '60% off', text: 'Check if your school provides it free first. Otherwise, the student plan is deeply discounted.' },
  { icon: '💻', name: 'Microsoft 365', tag: 'Free', text: "Most schools provide free Microsoft Office. Check your school's IT portal before paying." },
  { icon: '🧘', name: 'Headspace', tag: 'Free', text: 'The mental wellness app is free for students. Stress management is part of financial wellness too.' },
  { icon: '📰', name: 'New York Times', tag: 'Free', text: "Many universities offer free NYT and WSJ digital access. Check your library's digital resources." },
  { icon: '🏷️', name: 'UNiDAYS', tag: 'Various', text: 'Free app with hundreds of student discounts at popular brands — clothing, tech, food, and more.' },
];

const govResources = [
  { icon: '🎓', name: 'FAFSA', link: 'https://studentaid.gov', linkText: 'studentaid.gov', text: 'Apply for federal student aid every year. Covers grants, work-study, and low-interest loans.' },
  { icon: '📋', name: 'studentaid.gov', link: 'https://studentaid.gov', linkText: 'studentaid.gov', text: 'Manage your federal student loans, apply for repayment plans, and track your aid history.' },
  { icon: '📄', name: 'AnnualCreditReport.com', link: 'https://www.annualcreditreport.com', linkText: 'annualcreditreport.com', text: "Get your free credit report from all three bureaus once per year. Federally mandated — it's free." },
  { icon: '🛡️', name: 'Consumer Financial Protection Bureau', link: 'https://www.consumerfinance.gov', linkText: 'consumerfinance.gov', text: 'Government agency with free financial education tools, calculators, and complaint resolution.' },
  { icon: '💰', name: 'IRS Free File', link: 'https://www.irs.gov/freefile', linkText: 'irs.gov/freefile', text: "File your taxes for free if you earn under $79,000. Many students qualify. Don't pay to file." },
  { icon: '🔍', name: 'BenefitsFinder', link: 'https://www.benefits.gov', linkText: 'benefits.gov', text: 'Find government benefits you may qualify for — food assistance, housing, health insurance, and more.' },
];

const moneyWins = [
  'Eat before grocery shopping — hunger leads to impulse buys',
  'Use incognito mode when shopping online — prices can vary',
  'Buy textbooks used, rent them, or find PDFs through your library',
  'Negotiate your phone plan — carriers offer student deals not advertised',
  'Walk or bike for trips under 2 miles instead of ridesharing',
  'Cook in batches on Sundays to avoid expensive last-minute takeout',
  'Use the campus gym instead of paying for an off-campus membership',
  'Check Facebook Marketplace and Craigslist before buying furniture new',
  'Apply for every scholarship — small ones ($500–2K) go unclaimed constantly',
  'Turn off auto-renew on all subscriptions and review them quarterly',
  'Get a library card — free ebooks, audiobooks, movies, and magazines',
  'Open a high-yield savings account and put your emergency fund there',
];

function Resources() {
  const [apps, setApps] = useState([]);
  const [status, setStatus] = useState('loading');
  const [selectedApp, setSelectedApp] = useState(null);
  const [notice, setNotice] = useState('');

  // Pull the list of apps from the server
  useEffect(() => {
    const loadApps = async () => {
      try {
        const response = await fetch(`${API_URL}/api/apps`);
        if (!response.ok) throw new Error('Request failed');
        setApps(await response.json());
        setStatus('loaded');
      } catch (error) {
        setStatus('error');
      }
    };
    loadApps();
  }, []);

  // Hide the success notice after a few seconds
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 5000);
    return () => clearTimeout(timer);
  }, [notice]);

  // New, edited and deleted apps go straight into state, so the list updates without a refresh
  const handleAppAdded = (newApp) => {
    setApps((currentApps) => [...currentApps, newApp]);
    setStatus('loaded');
  };

  const handleAppEdited = (updatedApp) => {
    setApps((currentApps) => currentApps.map((item) => (item._id === updatedApp._id ? updatedApp : item)));
    setSelectedApp(updatedApp);
    setNotice(`${updatedApp.name} was updated.`);
  };

  const handleAppDeleted = (deletedApp) => {
    setApps((currentApps) => currentApps.filter((item) => item._id !== deletedApp._id));
    setSelectedApp(null);
    setNotice(`${deletedApp.name} was deleted.`);
  };

  return (
    <>
      <PageHero
        className="resources-hero"
        title="Resources"
        text="The best apps, student discounts, government tools, and quick tips to help you manage money smarter — all in one place."
      />

      <section className="res-section">
        <div className="res-content">
          <h2>Best Finance Apps for Students</h2>
          <p>Tested, trusted, and student-friendly. Click any app to see its details, or to edit or delete it.</p>
          {notice && <p className="res-status notice" role="status">&#10003; {notice}</p>}
          {/* SERVER DATA: these apps are pulled from the Render server (/api/apps) */}
          {status === 'loading' && <p className="res-status">Loading apps&hellip; the server may take a few seconds to wake up.</p>}
          {status === 'error' && <p className="res-status error">Sorry, the apps could not be loaded right now. Please try again later.</p>}
          <div className="res-list">
            {apps.map((app) => (
              <AppItem
                key={app._id}
                name={app.name}
                category={app.category}
                price={app.price}
                description={app.description}
                color={app.color}
                img_name={app.img_name}
                onSelect={() => setSelectedApp(app)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ADD DATA FORM: posts a new app to the server (components/AppForm.js) */}
      <section className="add-app-section">
        <div className="add-app-content">
          <div className="add-app-text">
            <p className="add-app-label">Help other students</p>
            <h2>Know an app we&rsquo;re missing?</h2>
            <p>Share a money app that has helped you. Once it passes the checks, it&rsquo;s added to the list above for everyone to see.</p>
            <ul className="add-app-rules">
              <li>Name between 2 and 40 characters</li>
              <li>Pick a category and whether it&rsquo;s free or paid</li>
              <li>Explain why it helps in 10&ndash;200 characters</li>
              <li>Optional website link and icon under 2MB</li>
            </ul>
          </div>
          <AppForm onSaved={handleAppAdded} />
        </div>
      </section>

      {/* EDIT + DELETE: open any app, then use Edit or Delete (components/AppModal.js, PUT / DELETE requests) */}
      {selectedApp && (
        <AppModal
          app={selectedApp}
          onClose={() => setSelectedApp(null)}
          onSaved={handleAppEdited}
          onDeleted={handleAppDeleted}
        />
      )}

      <section className="res-section white-section">
        <div className="res-content">
          <h2>Student Discounts Worth Using</h2>
          <p>Your .edu email is worth hundreds of dollars a year — use it.</p>
          <div className="res-list">
            {discounts.map((discount) => (
              <DiscountCard key={discount.name} icon={discount.icon} name={discount.name} tag={discount.tag} text={discount.text} />
            ))}
          </div>
        </div>
      </section>

      <section className="res-section">
        <div className="res-content">
          <h2>Government &amp; Official Resources</h2>
          <p>Free, reliable, and often overlooked by students.</p>
          <div className="res-list">
            {govResources.map((gov) => (
              <GovCard
                key={gov.name}
                icon={gov.icon}
                name={gov.name}
                link={gov.link}
                linkText={gov.linkText}
                text={gov.text}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="money-section">
        <h2>12 Quick Money Wins</h2>
        <p>Pick three and start this week.</p>
        <div className="money-list">
          {moneyWins.map((win, index) => (
            <MoneyWin key={win} number={index + 1} text={win} />
          ))}
        </div>
      </section>

      {/* NEW FEATURES: iframe (components/MapCard.js) and working contact form (components/ContactForm.js) */}
      <section className="res-section white-section">
        <div className="res-content">
          <h2>Get Help</h2>
          <p>Visit the financial aid office in person, or send me a message with your questions.</p>
          <div className="contact-content">
            <MapCard title="USC Office of Student Financial Aid" address="1244 Blossom St, Columbia, SC 29208" />
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="together-section">
        <h2>Ready to put it all together?</h2>
        <p>Use our interactive tools to build your budget, track spending, and hit your savings goals.</p>
        <div className="together-actions">
          <Link className="button button-dark" to="/budget-planner">Budget Planner &rarr;</Link>
          <Link className="button button-red" to="/spending-tracker">Spending Tracker &rarr;</Link>
          <Link className="button button-gold" to="/savings-goals">Savings Goals &rarr;</Link>
        </div>
      </section>
    </>
  );
}

export default Resources;
