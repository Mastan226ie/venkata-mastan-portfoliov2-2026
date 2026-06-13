import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle, User, AtSign, Tag, MessageSquare, Terminal } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const socials = [
  {
    icon: Mail,
    label: 'EMAIL',
    value: 'venkatamastan.mudigonda@gmail.com',
    href: 'mailto:venkatamastan.mudigonda@gmail.com',
    color: 'var(--slate)',
    borderColor: 'var(--border)',
    bgColor: 'rgba(255, 255, 255, 0.02)',
  },
  {
    icon: FaGithub,
    label: 'GITHUB',
    value: 'github.com/Mastan226ie',
    href: 'https://github.com/Mastan226ie',
    color: 'var(--slate)',
    borderColor: 'var(--border)',
    bgColor: 'rgba(255, 255, 255, 0.02)',
  },
  {
    icon: FaLinkedin,
    label: 'LINKEDIN',
    value: 'venkatamastan-mudigonda1326',
    href: 'https://linkedin.com/in/venkatamastan-mudigonda1326',
    color: 'var(--slate)',
    borderColor: 'var(--border)',
    bgColor: 'rgba(255, 255, 255, 0.02)',
  },
];

const CodePulseWidget = () => {
  const username = 'Mastan226ie';
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    fetch(`https://github-contributions-api.deno.dev/${username}.json`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch contributions');
        return res.json();
      })
      .then((jsonData) => {
        if (isMounted) {
          setData(jsonData);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error(err);
        if (isMounted) {
          setError(true);
          setLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const getBgColor = (level) => {
    const rgb = '184, 151, 109'; 
    if (!level || level === 'NONE') return 'rgba(255,255,255,0.02)';
    if (level === 'FIRST_QUARTILE') return `rgba(${rgb}, 0.25)`;
    if (level === 'SECOND_QUARTILE') return `rgba(${rgb}, 0.5)`;
    if (level === 'THIRD_QUARTILE') return `rgba(${rgb}, 0.75)`;
    return `rgba(${rgb}, 1)`;
  };

  const getMonthName = (dateStr) => {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return '';
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    return d.toLocaleString('en-US', { month: 'short' });
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getTooltipStyle = (colIndex) => {
    if (colIndex >= 12) {
      return { right: 0, left: 'auto', transform: 'none' };
    }
    if (colIndex <= 1) {
      return { left: 0, right: 'auto', transform: 'none' };
    }
    return { left: '50%', transform: 'translateX(-50%)' };
  };

  const getArrowStyle = (colIndex) => {
    if (colIndex >= 12) {
      return { right: '2px', left: 'auto', transform: 'none' };
    }
    if (colIndex <= 1) {
      return { left: '2px', right: 'auto', transform: 'none' };
    }
    return { left: '50%', transform: 'translateX(-50%)' };
  };

  const generateSimulatedGrid = () => {
    const todayDayOfWeek = new Date().getDay();
    const columns = [];
    for (let colIndex = 0; colIndex < 14; colIndex++) {
      const week = [];
      for (let rowIndex = 0; rowIndex < 7; rowIndex++) {
        const i = colIndex * 7 + rowIndex;
        const daysAgo = (13 - colIndex) * 7 + todayDayOfWeek - rowIndex;
        if (daysAgo < 0) {
          week.push({ date: '', contributionCount: 0, contributionLevel: 'NONE', isFuture: true });
          continue;
        }
        
        const date = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const dateStr = `${year}-${month}-${day}`;
        
        const pseudoRandom = (seed) => {
          const x = Math.sin(seed) * 10000;
          return x - Math.floor(x);
        };
        
        const rand = pseudoRandom(i + 42);
        let level = 'NONE';
        let count = 0;
        if (rand > 0.5) { level = 'FIRST_QUARTILE'; count = Math.floor(pseudoRandom(i+1)*3) + 1; }
        if (rand > 0.75) { level = 'SECOND_QUARTILE'; count = Math.floor(pseudoRandom(i+2)*4) + 4; }
        if (rand > 0.90) { level = 'THIRD_QUARTILE'; count = Math.floor(pseudoRandom(i+3)*5) + 8; }
        if (rand > 0.96) { level = 'FOURTH_QUARTILE'; count = Math.floor(pseudoRandom(i+4)*10) + 13; }
        
        week.push({
          date: dateStr,
          contributionCount: count,
          contributionLevel: level
        });
      }
      columns.push(week);
    }
    return columns;
  };

  if (loading) {
    return (
      <div 
        className="rounded-2xl glass-panel p-6 relative group"
        style={{
          border: '1px solid var(--border)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.25)',
          background: 'var(--card-bg)',
        }}
      >
        <div className="flex items-center justify-between mb-6 relative z-10">
          <div className="flex items-center gap-2">
            <Terminal size={14} className="text-[var(--accent)]" />
            <span className="text-[10px] font-mono-custom tracking-widest uppercase font-bold text-[#a1a1aa]">
              Code Pulse
            </span>
          </div>
          <div className="text-[9px] font-mono-custom text-[#a1a1aa] animate-pulse">
            Fetching data...
          </div>
        </div>
        
        {/* Skeleton Grid */}
        <div className="flex">
          {/* Days Column */}
          <div className="flex flex-col gap-[3px] text-[8px] md:text-[10px] font-mono-custom text-[#a1a1aa] pr-2">
            <div className="h-4"></div>
            <div className="h-3 md:h-3.5 flex items-center justify-end"></div>
            <div className="h-3 md:h-3.5 flex items-center justify-end">Mon</div>
            <div className="h-3 md:h-3.5 flex items-center justify-end"></div>
            <div className="h-3 md:h-3.5 flex items-center justify-end">Wed</div>
            <div className="h-3 md:h-3.5 flex items-center justify-end"></div>
            <div className="h-3 md:h-3.5 flex items-center justify-end">Fri</div>
            <div className="h-3 md:h-3.5 flex items-center justify-end"></div>
          </div>
          
          <div className="flex gap-[3px] justify-between flex-1">
            {Array.from({ length: 14 }).map((_, colIndex) => (
              <div key={colIndex} className="flex flex-col gap-[3px]">
                <div className="h-4"></div>
                {Array.from({ length: 7 }).map((_, rowIndex) => (
                  <div 
                    key={rowIndex} 
                    className="w-3 h-3 md:w-3.5 md:h-3.5 rounded-[2px] bg-white/[0.03] animate-pulse"
                    style={{ animationDelay: `${(colIndex * 7 + rowIndex) * 15}ms` }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Parse weeks data
  let columns = [];
  let calendarYearContributions = 0;
  const currentYear = new Date().getFullYear();

  if (data && data.contributions) {
    const rawWeeks = data.contributions.slice(-14);
    
    // Sum contributions for the current calendar year
    data.contributions.forEach(week => {
      week.forEach(day => {
        if (day.date && day.date.startsWith(`${currentYear}-`)) {
          calendarYearContributions += day.contributionCount;
        }
      });
    });

    const weeksToPrepend = 14 - rawWeeks.length;
    for (let i = 0; i < weeksToPrepend; i++) {
      const emptyWeek = Array.from({ length: 7 }).map(() => ({
        date: '',
        contributionCount: 0,
        contributionLevel: 'NONE',
        isEmpty: true
      }));
      columns.push(emptyWeek);
    }
    rawWeeks.forEach((week, wIdx) => {
      const paddedWeek = [...week];
      if (wIdx === rawWeeks.length - 1 && paddedWeek.length < 7) {
        const lastDayStr = paddedWeek[paddedWeek.length - 1].date;
        const lastDayDate = new Date(lastDayStr);
        for (let i = paddedWeek.length; i < 7; i++) {
          const nextDate = new Date(lastDayDate.getFullYear(), lastDayDate.getMonth(), lastDayDate.getDate() + (i - paddedWeek.length + 1));
          const year = nextDate.getFullYear();
          const month = String(nextDate.getMonth() + 1).padStart(2, '0');
          const day = String(nextDate.getDate()).padStart(2, '0');
          paddedWeek.push({
            date: `${year}-${month}-${day}`,
            contributionCount: 0,
            contributionLevel: 'NONE',
            isFuture: true
          });
        }
      }
      columns.push(paddedWeek);
    });
  } else {
    // Error / Fallback case
    columns = generateSimulatedGrid();
  }

  return (
    <div 
      className="rounded-2xl glass-panel p-6 relative group"
      style={{
        border: '1px solid var(--border)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.25)',
        background: 'var(--card-bg)',
      }}
    >
      <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none z-0">
        <div 
          className="absolute -top-20 -left-10 w-48 h-48 rounded-full opacity-20 blur-3xl transition-opacity duration-700 group-hover:opacity-40"
          style={{ background: 'var(--accent)' }}
        />
      </div>
      
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-2">
          <Terminal size={14} className="text-[var(--accent)]" />
          <span className="text-[10px] font-mono-custom tracking-widest uppercase font-bold text-[#a1a1aa]">
            Code Pulse
          </span>
        </div>
        <div className="flex items-center gap-3">
          {data && (
            <span className="text-[9px] font-mono-custom text-[#a1a1aa]">
              {calendarYearContributions} commits this year
            </span>
          )}
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${error ? 'bg-amber-500' : 'bg-[var(--accent)]'}`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${error ? 'bg-amber-500' : 'bg-[var(--accent)]'}`}></span>
            </span>
            <span className="text-[9px] font-mono-custom" style={{ color: error ? '#f59e0b' : 'var(--accent)' }}>
              {error ? 'Demo' : 'Live'}
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-col">
        <div className="flex">
          {/* Days Column */}
          <div className="flex flex-col gap-[3px] text-[8px] md:text-[10px] font-mono-custom text-[#a1a1aa] pr-2">
            <div className="h-4"></div> {/* spacer to align with months row */}
            <div className="h-3 md:h-3.5 flex items-center justify-end"></div>
            <div className="h-3 md:h-3.5 flex items-center justify-end">Mon</div>
            <div className="h-3 md:h-3.5 flex items-center justify-end"></div>
            <div className="h-3 md:h-3.5 flex items-center justify-end">Wed</div>
            <div className="h-3 md:h-3.5 flex items-center justify-end"></div>
            <div className="h-3 md:h-3.5 flex items-center justify-end">Fri</div>
            <div className="h-3 md:h-3.5 flex items-center justify-end"></div>
          </div>

          {/* Graph Grid */}
          <div className="flex gap-[3px] justify-between flex-1">
            {(() => {
              let prevMonth = '';
              return columns.map((column, colIndex) => {
                const firstDayDate = column[0]?.date || column.find(d => d.date)?.date || '';
                const colMonth = getMonthName(firstDayDate);
                let showMonth = false;
                if (colMonth && colMonth !== prevMonth) {
                  showMonth = true;
                  prevMonth = colMonth;
                }

                return (
                  <div key={colIndex} className="flex flex-col gap-[3px] relative flex-1">
                    {/* Month label slot */}
                    <div className="h-4 relative">
                      {showMonth && (
                        <span className="absolute left-0 bottom-0 text-[8px] md:text-[10px] font-mono-custom text-[#a1a1aa] whitespace-nowrap">
                          {colMonth}
                        </span>
                      )}
                    </div>

                    {/* 7 squares */}
                    {column.map((day, rowIndex) => {
                      const isInactive = day.isFuture || day.isEmpty || !day.date;
                      return (
                        <div key={rowIndex} className="relative group/square w-3 h-3 md:w-3.5 md:h-3.5">
                          <div 
                            className={`w-full h-full rounded-[2px] transition-all duration-300 ${isInactive ? 'opacity-30 cursor-default' : 'cursor-pointer hover:ring-1 hover:ring-[var(--accent)]'}`}
                            style={{ 
                              background: isInactive ? 'rgba(255,255,255,0.02)' : getBgColor(day.contributionLevel),
                              boxShadow: (!isInactive && day.contributionLevel !== 'NONE' && day.contributionLevel !== 'FIRST_QUARTILE') ? '0 0 6px rgba(184, 151, 109, 0.3)' : 'none'
                            }}
                          />
                          {!isInactive && (
                            <div 
                              className="absolute bottom-full mb-1.5 px-3 py-1.5 bg-[#24292f] text-[#f0f6fc] text-[10px] md:text-xs rounded-md opacity-0 group-hover/square:opacity-100 pointer-events-none z-50 whitespace-nowrap shadow-xl transition-opacity duration-200 font-sans"
                              style={getTooltipStyle(colIndex)}
                            >
                              <strong>{day.contributionCount === 0 ? 'No' : day.contributionCount}</strong> contributions on {formatDate(day.date)}
                              <div 
                                className="absolute top-full border-[5px] border-transparent border-t-[#24292f]"
                                style={getArrowStyle(colIndex)}
                              ></div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              });
            })()}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-end mt-3 gap-1.5">
          <span className="text-[8px] md:text-[10px] font-mono-custom text-[#a1a1aa] mr-1">Less</span>
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-[2px]" style={{ background: getBgColor('NONE') }}></div>
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-[2px]" style={{ background: getBgColor('FIRST_QUARTILE') }}></div>
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-[2px]" style={{ background: getBgColor('SECOND_QUARTILE') }}></div>
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-[2px]" style={{ background: getBgColor('THIRD_QUARTILE') }}></div>
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-[2px]" style={{ background: getBgColor('FOURTH_QUARTILE') }}></div>
          <span className="text-[8px] md:text-[10px] font-mono-custom text-[#a1a1aa] ml-1">More</span>
        </div>
      </div>
    </div>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus]     = useState(null);
  const [sending, setSending]   = useState(false);

  const handleChange  = (e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    try {
      const dataToSubmit = new FormData(e.target);
      dataToSubmit.append('access_key', '1d461b44-a17b-4ec7-9cfb-b3eae65f01e1');
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: dataToSubmit });
      const resData = await response.json();
      if (resData.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setSending(false);
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-3">
            Let's <span style={{ color: 'var(--accent)' }}>Connect</span>
          </h2>
          <p className="text-sm md:text-base max-w-lg" style={{ color: '#71717a' }}>
            I'm open to full-stack, frontend, and data science opportunities — freelance,
            internship, or collaboration. I'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* ── LEFT: socials + code widget ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-4"
          >
            {/* Social cards */}
            {socials.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="group flex items-center justify-between rounded-2xl px-5 py-4 transition-all duration-300"
                  style={{
                    background: 'var(--card-bg)',
                    border: '1px solid var(--border)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--accent)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                    e.currentTarget.style.transform = 'translateX(4px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.background = 'var(--dark-2)';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--border)' }}>
                      <Icon size={18} style={{ color: 'var(--slate)' }} />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono-custom tracking-widest mb-0.5" style={{ color: '#52525b' }}>
                        {s.label}
                      </div>
                      <div className="text-sm font-medium" style={{ color: '#d4d4d8' }}>{s.value}</div>
                    </div>
                  </div>
                </motion.a>
              );
            })}

            {/* Interactive Code Pulse Planner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="w-full"
            >
              <CodePulseWidget />
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Contact Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-2xl p-7 flex flex-col gap-5"
            style={{
              background: 'var(--card-bg)',
              border: '1px solid var(--border)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
            }}
          >
            {/* Success / Error */}
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 p-4 rounded-xl"
                style={{ background: 'var(--accent-soft)', border: '1px solid var(--border)', color: 'var(--accent)' }}
              >
                <CheckCircle size={18} />
                <span className="text-sm">Message sent! I'll get back to you soon.</span>
              </motion.div>
            )}
            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 p-4 rounded-xl"
                style={{ background: 'rgba(248, 113, 113, 0.05)', border: '1px solid var(--border)', color: '#f87171' }}
              >
                <span className="text-sm">Something went wrong. Please try again or email me directly!</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* YOUR NAME */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-[10px] font-mono-custom tracking-widest font-semibold"
                  style={{ color: '#71717a' }}>YOUR NAME</label>
                <div className="relative">
                  <User size={14} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#52525b' }} />
                  <input
                    id="name" name="name" type="text" required
                    value={formData.name} onChange={handleChange}
                    placeholder="John Doe"
                    className="form-input pl-10"
                  />
                </div>
              </div>

              {/* YOUR EMAIL */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-[10px] font-mono-custom tracking-widest font-semibold"
                  style={{ color: '#71717a' }}>YOUR EMAIL</label>
                <div className="relative">
                  <AtSign size={14} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#52525b' }} />
                  <input
                    id="email" name="email" type="email" required
                    value={formData.email} onChange={handleChange}
                    placeholder="john@example.com"
                    className="form-input pl-10"
                  />
                </div>
              </div>

              {/* SUBJECT */}
              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-[10px] font-mono-custom tracking-widest font-semibold"
                  style={{ color: '#71717a' }}>SUBJECT</label>
                <div className="relative">
                  <Tag size={14} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#52525b' }} />
                  <input
                    id="subject" name="subject" type="text" required
                    value={formData.subject} onChange={handleChange}
                    placeholder="Project Inquiry"
                    className="form-input pl-10"
                  />
                </div>
              </div>

              {/* MESSAGE */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-[10px] font-mono-custom tracking-widest font-semibold"
                  style={{ color: '#71717a' }}>MESSAGE</label>
                <div className="relative">
                  <MessageSquare size={14} className="absolute left-4 top-4 pointer-events-none" style={{ color: '#52525b' }} />
                  <textarea
                    id="message" name="message" rows="5" required
                    value={formData.message} onChange={handleChange}
                    placeholder="Tell me about your project..."
                    className="form-input pl-10 resize-none"
                  />
                </div>
              </div>

              {/* Send Button */}
              <motion.button
                type="submit"
                disabled={sending}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-medium text-sm transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                style={{
                  background: 'var(--accent)',
                  border: '1px solid var(--accent)',
                  color: 'var(--dark)',
                }}
                onMouseEnter={e => {
                  if (!sending) {
                    e.currentTarget.style.background = 'var(--accent-soft)';
                    e.currentTarget.style.borderColor = 'var(--accent)';
                    e.currentTarget.style.color = 'var(--accent)';
                  }
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'var(--accent)';
                  e.currentTarget.style.borderColor = 'var(--accent)';
                  e.currentTarget.style.color = 'var(--dark)';
                }}
              >
                {sending ? (
                  <>
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
