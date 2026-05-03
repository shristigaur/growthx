'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

type StoredUser = {
  name: string;
  email: string;
};

type DashboardPopup = {
  title: string;
  message: string;
};

const sessionCookieName = 'growthx_session';
const authLogCookieName = 'growthx_auth_data';

const navItems = [
  { label: 'Home', icon: '⌂' },
  { label: 'All Content', icon: '%' },
  { label: 'Live Events', icon: '▱' },
  { label: 'Ask GrowthX', icon: '✦' },
];

const techItems = [
  { label: 'Product Analytics', icon: '</>' },
  { label: 'Web Analytics', icon: '◎' },
  { label: 'Users', icon: '☷' },
  { label: 'Session Replay', icon: '↻' },
  { label: 'Experiment', icon: '◇' },
];

const marketingItems = [
  { label: 'Data', icon: '▰' },
  { label: 'Release', icon: '◒' },
];

const sourceItems = [...navItems, ...techItems, ...marketingItems];

const pageIcons: Record<string, string> = {
  Home: '',
  'All Content': '%',
  'Live Events': '▱',
  'Ask GrowthX': '✦',
  'Product Analytics': '</>',
  'Web Analytics': '◎',
  Users: '☷',
  'Session Replay': '↻',
  Experiment: '◇',
  Data: '▰',
  Release: '◒',
};

const pageSummaries: Record<string, string> = {
  'All Content': 'Track every asset, campaign, and content source in one place.',
  'Live Events': 'Monitor launches, broadcasts, webinars, and campaign moments.',
  'Ask GrowthX': 'Review saved questions, AI recommendations, and growth prompts.',
  'Product Analytics': 'Understand product activity, funnels, adoption, and feature usage.',
  'Web Analytics': 'See traffic sources, visits, page performance, and conversion trends.',
  Users: 'Explore accounts, profiles, user groups, and engagement status.',
  'Session Replay': 'Watch user journeys and identify where sessions need attention.',
  Experiment: 'Compare test variants and measure experiment performance.',
  Data: 'Review marketing datasets, source quality, and import health.',
  Release: 'Plan campaign releases and track launch readiness.',
};

const usageBars = [92, 78, 58, 45, 58, 68, 62, 45, 58, 68, 62];
const sourceBars = [64, 82, 55, 74, 88, 70, 94, 62, 80, 76, 90];
const behaviorDots = [
  'w-9 bg-[#3498f5]',
  'w-6 bg-[#3498f5]',
  'w-6 bg-[#3498f5]',
  'w-8 bg-[#3498f5]',
  'w-8 bg-[#3498f5]',
  'w-10 bg-[#3498f5]',
  'w-6 bg-[#3498f5]',
  'w-8 bg-[#6557b8]',
  'w-7 bg-[#3498f5]',
  'w-9 bg-[#3498f5]',
  'w-6 bg-[#3498f5]',
  'w-7 bg-[#3498f5]',
];

function deleteCookie(name: string) {
  document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax`;
}

export default function Dashboard({ user }: { user: StoredUser }) {
  const router = useRouter();
  const [activePage, setActivePage] = useState('Home');
  const [activePeriod, setActivePeriod] = useState('Monthly');
  const [searchQuery, setSearchQuery] = useState('');
  const [popup, setPopup] = useState<DashboardPopup | null>(null);

  const showPopup = (title: string, message: string) => {
    setPopup({ title, message });
  };

  const openSource = (label: string) => {
    setActivePage(label);
  };

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      showPopup('Search', 'Enter a source name like Data, Users, Web Analytics, or Live Events.');
      return;
    }

    const matchedSource = sourceItems.find((item) => item.label.toLowerCase().includes(query));

    if (!matchedSource) {
      showPopup('No source found', `No source matched "${searchQuery}".`);
      return;
    }

    setActivePage(matchedSource.label);
  };

  const handleLogout = () => {
    deleteCookie(sessionCookieName);
    deleteCookie(authLogCookieName);
    router.push('/');
  };

  return (
    <main className="min-h-screen bg-[#efedf2] p-4 text-[#111318] sm:p-8 lg:p-14">
      <div className="mx-auto grid max-w-440 overflow-hidden rounded-[22px] border border-white bg-white shadow-[0_22px_70px_rgba(26,30,38,0.12)] lg:grid-cols-[96px_290px_1fr]">
        <aside className="hidden bg-[#f7f8fb] py-5 lg:flex lg:flex-col lg:items-center lg:gap-5">
          {['◑', '◒', '●'].map((item, index) => (
            <div
              key={item}
              className={`grid h-16 w-16 place-items-center rounded-2xl text-2xl shadow-lg ${
                index === 0
                  ? 'bg-linear-to-br from-[#2eb8ff] to-[#1768e8] text-white'
                  : index === 1
                    ? 'bg-[#10143b] text-white'
                    : 'bg-linear-to-br from-[#9b7bff] via-[#ff5a9a] to-[#ffd166] text-white'
              }`}
            >
              {item}
            </div>
          ))}
          <div className="mt-auto grid gap-3 text-center">
            <span className="rounded-full bg-[#f2d7ff] px-3 py-1 text-xs font-black text-[#a248cb]">TRIAL</span>
            <div className="grid h-14 w-14 place-items-center rounded-full border-4 border-[#e7e8ee] bg-white text-xs font-black">
              10/100
            </div>
          </div>
        </aside>

        <aside className="border-r border-[#e7e8ee] bg-white">
          <div className="border-b border-[#e7e8ee] px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-linear-to-br from-[#2eb8ff] to-[#1768e8] text-lg font-black text-white">
                {(user.name || user.email || 'G').trim().charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <Link href="/" className="block text-2xl font-black tracking-tight">
                  GrowthX
                </Link>
                <p className="truncate text-sm font-bold text-[#6e737c]">{user.name || 'GrowthX User'}</p>
              </div>
              <button onClick={handleLogout} className="ml-auto text-xl text-[#8e9299]" aria-label="Logout">
                ⋮
              </button>
            </div>
          </div>

          <div className="px-6 py-6">
            <form onSubmit={handleSearchSubmit} className="mb-6 flex items-center gap-3 rounded-xl border border-[#e7e8ee] px-4 py-3 text-[#a2a5ad]">
              <span>⌕</span>
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search"
                className="min-w-0 flex-1 bg-transparent text-[#111318] outline-none placeholder:text-[#a2a5ad]"
              />
              <button type="submit" className="text-sm font-black text-[#258bf2]">Go</button>
            </form>

            <nav className="space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => openSource(item.label)}
                  className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-lg ${
                    activePage === item.label ? 'bg-[#f0f1f3] font-black text-[#111318]' : 'text-[#6e737c]'
                  }`}
                >
                  <span className="w-5 text-center text-base">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </nav>

            <p className="mb-3 mt-8 text-sm font-bold uppercase text-[#8e9299]">Tech</p>
            <nav className="space-y-2">
              {techItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => openSource(item.label)}
                  className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-lg ${
                    activePage === item.label ? 'bg-[#f0f1f3] font-black text-[#111318]' : 'text-[#6e737c]'
                  }`}
                >
                  <span className="w-5 text-center text-base text-[#a2a5ad]">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </nav>

            <p className="mb-3 mt-8 text-sm font-bold uppercase text-[#8e9299]">Marketing</p>
            <nav className="space-y-2">
              {marketingItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => openSource(item.label)}
                  className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-lg ${
                    activePage === item.label ? 'bg-[#f0f1f3] font-black text-[#111318]' : 'text-[#6e737c]'
                  }`}
                >
                  <span className="w-5 text-center text-base text-[#a2a5ad]">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-12 border-t border-[#e7e8ee] px-6 py-6">
            <p className="text-lg font-black">Need help?</p>
            <p className="text-lg font-black">We&apos;re here for you</p>
            <p className="mt-4 leading-7 text-[#7b8089]">Chat live with our support team or call us at (+1) 590-43</p>
            <button
              type="button"
              onClick={() => showPopup('Support Chat', 'A GrowthX support popup is ready for your message.')}
              className="mt-5 w-full rounded-xl border border-[#e7e8ee] px-4 py-3 font-black"
            >
              Chat with us
            </button>
          </div>

          <div className="border-t border-[#e7e8ee] px-6 py-5">
            <button onClick={handleLogout} className="w-full rounded-xl border border-[#e7e8ee] px-4 py-3 font-black">
              Logout
            </button>
          </div>
        </aside>

        <section className="bg-[#fcfcfd]">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e7e8ee] px-8 py-5">
            <div className="text-sm text-[#a2a5ad]">
              GrowthX <span className="mx-4">/</span> <span className="font-black text-[#111318] underline">{activePage}</span>
            </div>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => showPopup('Invite Members', 'Invite teammates to GrowthX with email access and role permissions.')}
                className="rounded-xl border border-[#e7e8ee] bg-white px-4 py-2 font-bold"
              >
                Invite Members⌄
              </button>
              <button type="button" onClick={() => showPopup('Notifications', 'No new notifications right now.')} className="text-[#7b8089]">●</button>
              <button type="button" onClick={() => showPopup('Settings', 'Dashboard settings popup opened.')} className="text-[#7b8089]">⚙</button>
              <button type="button" onClick={() => showPopup('Help', 'GrowthX help popup opened for this page.')} className="text-[#7b8089]">?</button>
              <button
                type="button"
                onClick={() => showPopup('Upgrade Plan', 'Upgrade GrowthX to unlock more seats, reports, and automation.')}
                className="font-black text-[#258bf2]"
              >
                ϟ Upgrade Plan
              </button>
            </div>
          </header>

          <div className="px-6 py-8 sm:px-10">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <h1 className="text-4xl font-black">
                {pageIcons[activePage]} {activePage}
              </h1>
              <div className="rounded-xl bg-[#f0f1f5] p-1 text-sm font-bold text-[#777b83]">
                {['Daily', 'Weekly', 'Monthly', 'Years'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setActivePeriod(item);
                      showPopup('Timeline Updated', `${activePage} is now showing ${item.toLowerCase()} data.`);
                    }}
                    className={`rounded-lg px-4 py-2 ${item === activePeriod ? 'bg-white text-[#111318] shadow-sm' : ''}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {activePage !== 'Home' ? (
              <SourceDashboard
                pageName={activePage}
                summary={pageSummaries[activePage] || 'Review this GrowthX source and its latest dashboard activity.'}
                onPopup={showPopup}
              />
            ) : (
              <>
            <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
              <section className="rounded-2xl border border-[#e7e8ee] bg-white p-6 shadow-sm">
                <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-black">Daily Usage</h2>
                    <p className="mt-2 text-[#7b8089]">7.15M Request · 9%</p>
                  </div>
                  <div className="flex items-center gap-6 text-sm">
                    <span className="flex items-center gap-2"><i className="h-3 w-3 rounded-sm bg-[#b8e0ff]" />User Actions</span>
                    <span className="flex items-center gap-2"><i className="h-3 w-3 rounded-sm bg-[#258bf2]" />Automated Tasks</span>
                    <button type="button" onClick={() => showPopup('Open Analysis', 'Daily usage analysis popup opened.')} className="font-black text-[#258bf2]">Open Analysis →</button>
                  </div>
                </div>
                <div className="grid min-h-72 grid-cols-[70px_1fr]">
                  <div className="grid content-between py-2 text-sm text-[#111318]">
                    {['0h 50m', '0h 40m', '0h 30m', '0h 20m', '0h 10m'].map((item) => <span key={item}>{item}</span>)}
                  </div>
                  <div className="relative flex items-end justify-between gap-3 border-l border-[#f0f1f5] bg-[linear-gradient(to_bottom,#ffffff_0,#ffffff_19%,#eef0f3_20%,#ffffff_20%,#ffffff_39%,#eef0f3_40%,#ffffff_40%,#ffffff_59%,#eef0f3_60%,#ffffff_60%,#ffffff_79%,#eef0f3_80%,#ffffff_80%)] px-6 pb-8">
                    {usageBars.map((bar, index) => (
                      <div key={`${bar}-${index}`} className="flex w-8 flex-col overflow-hidden rounded-t-md">
                        <span className="bg-[#b8e0ff]" style={{ height: `${bar * 2}px` }} />
                        <span className="h-16 bg-[#258bf2]" />
                      </div>
                    ))}
                    <div className="absolute bottom-0 left-6 right-6 flex justify-between text-sm text-[#111318]">
                      {['Jan 25', 'Mar 25', 'May 25', 'Jul 25', 'Sep 25', 'Dec 25'].map((item) => <span key={item}>{item}</span>)}
                    </div>
                  </div>
                </div>
              </section>

              <section className="rounded-2xl border border-[#e7e8ee] bg-white shadow-sm">
                <div className="p-6">
                  <h2 className="text-xl font-black">Activation</h2>
                  <p className="mt-3 text-[#7b8089]">7.15M Request</p>
                  <div className="mt-8 grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-[#7b8089]">Percentage</p>
                      <p className="mt-2 text-4xl font-black">20.3%</p>
                      <p className="mt-2 text-sm text-[#45a845]">down from 19.6%</p>
                    </div>
                    <div>
                      <p className="text-[#7b8089]">Max CHR</p>
                      <p className="mt-2 text-4xl font-black">72.3%</p>
                      <p className="mt-2 text-sm text-[#7b8089]">CHR Impact +5.4%</p>
                    </div>
                  </div>
                </div>
                <div className="border-t border-[#e7e8ee] p-6">
                  <div className="mb-5 flex justify-between text-[#7b8089]">
                    <span>Channels</span>
                    <span>Avg.</span>
                  </div>
                  {[
                    ['Signed up', '20%', 'w-16'],
                    ['Setup', '14%', 'w-11'],
                    ['Used', '5%', 'w-7'],
                    ['Activated', '5%', 'w-7'],
                  ].map(([label, value, width]) => (
                    <div key={label} className="mb-4 grid grid-cols-[1fr_100px_54px] items-center gap-4">
                      <span>{label}</span>
                      <span className="h-2 rounded-full bg-[#eceef3]"><i className={`block h-2 rounded-full bg-[#258bf2] ${width}`} /></span>
                      <span>{value}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="mt-6 grid gap-6 xl:grid-cols-3">
              <MetricCard title="Daily New User" subtitle="Recent sign ups" value="240" variant="spike" />
              <MetricCard title="Daily Active User" subtitle="An overview of your active users" value="120" variant="curve" />

              <section className="rounded-2xl border border-[#e7e8ee] bg-white p-6 shadow-sm">
                <h2 className="text-xl font-black">User Behavior Map</h2>
                <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-[#7b8089]">
                  <span>◆ Bottleneck</span>
                  <span className="text-[#f4a340]">◆ Queued</span>
                  <span className="text-[#258bf2]">◆ Background</span>
                  <span className="text-[#b8e0ff]">◆ Active</span>
                </div>
                <div className="mt-14 rounded-4xl bg-[#eaf5ff] p-4">
                  <div className="flex h-16 items-center justify-between">
                    {behaviorDots.map((dot, index) => (
                      <span key={`${dot}-${index}`} className={`h-3 rounded-full ${dot}`} />
                    ))}
                  </div>
                </div>
                <div className="mt-10 flex justify-between text-[#8e9299]">
                  {[1, 2, 3, 4, 5, 6, 7].map((item) => <span key={item}>{item}</span>)}
                </div>
              </section>
            </div>

            <section className="mt-6 rounded-2xl border border-[#e7e8ee] bg-white p-6 shadow-sm">
              <div className="mb-7 flex items-center justify-between">
                <h2 className="text-xl font-black">Top 5 Features</h2>
                <button type="button" onClick={() => showPopup('Top Features', 'Full feature table popup opened.')} className="font-black text-[#258bf2]">View all →</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-190 text-left">
                  <thead className="border-b border-[#e7e8ee] text-xs uppercase text-[#9ca0a8]">
                    <tr>
                      <th className="py-4">Feature</th>
                      <th>Adoption</th>
                      <th>Users</th>
                      <th>Usage</th>
                      <th>Retention</th>
                      <th>Launched</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Invoice Created', '82%', '3.5K', '20.0K', '23%', '10 months'],
                      ['Campaign Audit', '76%', '2.9K', '18.4K', '31%', '8 months'],
                      ['SEO Insights', '69%', '2.1K', '13.7K', '27%', '6 months'],
                    ].map((row) => (
                      <tr key={row[0]} className="border-b border-[#f0f1f5]">
                        <td className="py-5 font-bold">{row[0]}</td>
                        <td><span className="mr-3 inline-block h-2 w-24 rounded-full bg-[#258bf2]" />{row[1]}</td>
                        <td>{row[2]}</td>
                        <td>{row[3]}</td>
                        <td><span className="mr-3 inline-block h-2 w-8 rounded-full bg-[#258bf2]" />{row[4]}</td>
                        <td>{row[5]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
              </>
            )}
          </div>
        </section>
      </div>
      {popup && <DashboardPopup title={popup.title} message={popup.message} onClose={() => setPopup(null)} />}
    </main>
  );
}

function SourceDashboard({ pageName, summary, onPopup }: { pageName: string; summary: string; onPopup: (title: string, message: string) => void }) {
  const rows = [
    [`${pageName} Pipeline`, '88%', '4.8K', '32.4K', '41%', '12 months'],
    [`${pageName} Segment`, '79%', '3.4K', '24.8K', '34%', '9 months'],
    [`${pageName} Report`, '71%', '2.7K', '19.6K', '29%', '7 months'],
    [`${pageName} Automation`, '64%', '1.9K', '14.2K', '21%', '4 months'],
  ];

  return (
    <>
      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <section className="rounded-2xl border border-[#e7e8ee] bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-black uppercase text-[#258bf2]">{pageName}</p>
              <h2 className="mt-3 text-xl font-black">{pageName} Usage</h2>
              <p className="mt-2 max-w-xl text-[#7b8089]">{summary}</p>
            </div>
            <button type="button" onClick={() => onPopup(`${pageName} Analysis`, `${pageName} full analysis popup opened.`)} className="font-black text-[#258bf2]">
              Open Analysis →
            </button>
          </div>
          <div className="grid min-h-72 grid-cols-[70px_1fr]">
            <div className="grid content-between py-2 text-sm text-[#111318]">
              {['0h 50m', '0h 40m', '0h 30m', '0h 20m', '0h 10m'].map((item) => <span key={item}>{item}</span>)}
            </div>
            <div className="relative flex items-end justify-between gap-3 border-l border-[#f0f1f5] bg-[linear-gradient(to_bottom,#ffffff_0,#ffffff_19%,#eef0f3_20%,#ffffff_20%,#ffffff_39%,#eef0f3_40%,#ffffff_40%,#ffffff_59%,#eef0f3_60%,#ffffff_60%,#ffffff_79%,#eef0f3_80%,#ffffff_80%)] px-6 pb-8">
              {sourceBars.map((bar, index) => (
                <button key={`${pageName}-${bar}-${index}`} type="button" onClick={() => onPopup(`${pageName} Bar`, `Month ${index + 1} has ${bar}% activity.`)} className="flex w-8 flex-col overflow-hidden rounded-t-md">
                  <span className="bg-[#b8e0ff]" style={{ height: `${bar * 2}px` }} />
                  <span className="h-16 bg-[#258bf2]" />
                </button>
              ))}
              <div className="absolute bottom-0 left-6 right-6 flex justify-between text-sm text-[#111318]">
                {['Jan 25', 'Mar 25', 'May 25', 'Jul 25', 'Sep 25', 'Dec 25'].map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-[#e7e8ee] bg-white shadow-sm">
          <div className="p-6">
            <h2 className="text-xl font-black">{pageName} Health</h2>
            <p className="mt-3 text-[#7b8089]">8.42M tracked events</p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <button type="button" onClick={() => onPopup('Conversion', `${pageName} conversion is 36.8%.`)} className="text-left">
                <p className="text-[#7b8089]">Conversion</p>
                <p className="mt-2 text-4xl font-black">36.8%</p>
                <p className="mt-2 text-sm text-[#45a845]">up from 22.4%</p>
              </button>
              <button type="button" onClick={() => onPopup('Quality', `${pageName} quality score is 81.6%.`)} className="text-left">
                <p className="text-[#7b8089]">Quality</p>
                <p className="mt-2 text-4xl font-black">81.6%</p>
                <p className="mt-2 text-sm text-[#7b8089]">impact +8.2%</p>
              </button>
            </div>
          </div>
          <div className="border-t border-[#e7e8ee] p-6">
            <div className="mb-5 flex justify-between text-[#7b8089]">
              <span>Channels</span>
              <span>Avg.</span>
            </div>
            {[
              ['Direct', '34%', 'w-24'],
              ['Organic', '28%', 'w-20'],
              ['Paid', '18%', 'w-14'],
              ['Referral', '12%', 'w-10'],
            ].map(([label, value, width]) => (
              <button key={label} type="button" onClick={() => onPopup(label, `${label} contributes ${value} to ${pageName}.`)} className="mb-4 grid w-full grid-cols-[1fr_100px_54px] items-center gap-4 text-left">
                <span>{label}</span>
                <span className="h-2 rounded-full bg-[#eceef3]"><i className={`block h-2 rounded-full bg-[#258bf2] ${width}`} /></span>
                <span>{value}</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <MetricCard title={`${pageName} Leads`} subtitle="Recent qualified actions" value="318" variant="spike" />
        <MetricCard title={`${pageName} Active Users`} subtitle="Engaged audience this period" value="1.2K" variant="curve" />
        <section className="rounded-2xl border border-[#e7e8ee] bg-white p-6 shadow-sm">
          <h2 className="text-xl font-black">{pageName} Behavior Map</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-[#7b8089]">
            <span>◆ Bottleneck</span>
            <span className="text-[#f4a340]">◆ Queued</span>
            <span className="text-[#258bf2]">◆ Background</span>
            <span className="text-[#b8e0ff]">◆ Active</span>
          </div>
          <div className="mt-14 rounded-4xl bg-[#eaf5ff] p-4">
            <div className="flex h-16 items-center justify-between">
              {behaviorDots.map((dot, index) => (
                <button key={`${pageName}-${dot}-${index}`} type="button" onClick={() => onPopup(`${pageName} Step ${index + 1}`, `Behavior step ${index + 1} opened.`)} className={`h-3 rounded-full ${dot}`} />
              ))}
            </div>
          </div>
          <div className="mt-10 flex justify-between text-[#8e9299]">
            {[1, 2, 3, 4, 5, 6, 7].map((item) => <span key={item}>{item}</span>)}
          </div>
        </section>
      </div>

      <section className="mt-6 rounded-2xl border border-[#e7e8ee] bg-white p-6 shadow-sm">
        <div className="mb-7 flex items-center justify-between">
          <h2 className="text-xl font-black">{pageName} Top Data</h2>
          <button type="button" onClick={() => onPopup(`${pageName} Data`, `${pageName} complete data popup opened.`)} className="font-black text-[#258bf2]">View all →</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-190 text-left">
            <thead className="border-b border-[#e7e8ee] text-xs uppercase text-[#9ca0a8]">
              <tr>
                <th className="py-4">Source</th>
                <th>Adoption</th>
                <th>Users</th>
                <th>Usage</th>
                <th>Retention</th>
                <th>Launched</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]} className="border-b border-[#f0f1f5]">
                  <td className="py-5 font-bold">{row[0]}</td>
                  <td><span className="mr-3 inline-block h-2 w-24 rounded-full bg-[#258bf2]" />{row[1]}</td>
                  <td>{row[2]}</td>
                  <td>{row[3]}</td>
                  <td><span className="mr-3 inline-block h-2 w-8 rounded-full bg-[#258bf2]" />{row[4]}</td>
                  <td>{row[5]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function DashboardPopup({ title, message, onClose }: { title: string; message: string; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-[#253566]/35 px-4 py-8 backdrop-blur-md">
      <div className="relative w-full max-w-lg overflow-hidden rounded-[34px] bg-white p-6 text-[#253566] shadow-[0_35px_100px_rgba(38,52,95,0.28)] sm:p-8">
        <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#ffe7f6]" />
        <div className="absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-[#e4fff0]" />
        <div className="relative">
          <div className="mb-8 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#ffe1c2] px-4 py-2 text-sm font-black text-[#253566] transition-colors hover:bg-[#fff7ee]"
            >
              Back
            </button>
            <button
              type="button"
              onClick={onClose}
              className="grid h-10 w-10 place-items-center rounded-full bg-[#fff7ee] text-xl font-black text-[#ff6b00] transition-transform hover:scale-105"
              aria-label="Close dashboard popup"
            >
              ×
            </button>
          </div>
          <div className="float-fast mx-auto mb-6 grid h-16 w-16 place-items-center rounded-3xl bg-linear-to-br from-[#f02fb3] to-[#ff6b00] text-2xl font-black text-white">
            G
          </div>
          <p className="mb-3 text-center text-sm font-black text-[#ff6b00]">GrowthX Dashboard</p>
          <h2 className="text-center text-4xl font-black leading-tight">{title}</h2>
          <p className="mx-auto mt-4 max-w-sm text-center text-sm leading-6 text-[#6f7895]">{message}</p>
          <button
            type="button"
            onClick={onClose}
            className="mt-8 w-full rounded-full bg-linear-to-r from-[#f02fb3] to-[#ff6b00] px-8 py-4 text-sm font-black text-white shadow-[0_16px_34px_rgba(240,47,179,0.22)] transition-transform hover:-translate-y-1"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, subtitle, value, variant }: { title: string; subtitle: string; value: string; variant: 'spike' | 'curve' }) {
  return (
    <section className="rounded-2xl border border-[#e7e8ee] bg-white p-6 shadow-sm">
      <h2 className="text-xl font-black">{title}</h2>
      <p className="mt-2 text-[#8e9299]">{subtitle}</p>
      <p className="mt-7 text-4xl font-black">{value}</p>
      <div className="relative mt-10 h-36 overflow-hidden rounded-xl">
        <div className="absolute inset-x-0 bottom-6 h-28 bg-linear-to-t from-[#fff1df] to-transparent" />
        {variant === 'spike' ? (
          <div className="absolute bottom-7 left-0 h-px w-full bg-[#ffa64d]">
            <span className="absolute left-[48%] -top-24 h-24 w-36 rounded-t-[60px] border-t-4 border-[#ffa64d]" />
            <span className="absolute left-[72%] -top-16 h-16 w-24 rounded-t-[40px] border-t-4 border-[#ffa64d]" />
          </div>
        ) : (
          <div className="absolute bottom-8 left-0 h-28 w-full rounded-t-full border-t-4 border-[#ffa64d]" />
        )}
        <div className="absolute bottom-0 left-0 right-0 flex justify-between text-sm text-[#8e9299]">
          <span>Jan 21, 12am</span>
          <span>Feb 21, 12am</span>
        </div>
      </div>
    </section>
  );
}
