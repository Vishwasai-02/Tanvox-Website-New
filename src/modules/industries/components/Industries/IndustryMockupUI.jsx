export function IndustryMockupUI({ slug }) {
  switch (slug) {
    case 'fintech':
      return (
        <div className="tanvox-home-industries-ui" style={{ '--c': '#E3263B' }}>
          <div className="tanvox-home-industries-ui-top">
            <span className="tanvox-home-industries-ui-title">Wallet</span>
            <span className="tanvox-home-industries-ui-pill">KYC verified ✓</span>
          </div>
          <div className="tanvox-home-industries-ui-grid2">
            <div className="tanvox-home-industries-ui-ccard">
              <i className="tanvox-home-industries-chip" />
              <span className="tanvox-home-industries-cc-num">•••• 4821</span>
              <span className="tanvox-home-industries-cc-meta">
                <b>Tanvox Pay</b>
                <b>12/29</b>
              </span>
            </div>
            <div className="tanvox-home-industries-ui-card">
              <span className="tanvox-home-industries-ui-k">Balance</span>
              <span className="tanvox-home-industries-ui-v">₹4,82,190</span>
              <span className="tanvox-home-industries-ui-up">▲ 2.4% this week</span>
            </div>
          </div>
          <div className="tanvox-home-industries-ui-card tanvox-home-industries-ui-list">
            <div className="tanvox-home-industries-ui-li">
              <span className="tanvox-home-industries-ui-av" style={{ '--a': '#16a34a' }}>
                S
              </span>
              <b>Salary credit</b>
              <span className="tanvox-home-industries-r tanvox-home-industries-pos">+₹1,20,000</span>
            </div>
            <div className="tanvox-home-industries-ui-li">
              <span className="tanvox-home-industries-ui-av" style={{ '--a': '#6366f1' }}>
                R
              </span>
              <b>Rent · Auto-pay</b>
              <span className="tanvox-home-industries-r">−₹28,000</span>
            </div>
            <div className="tanvox-home-industries-ui-li">
              <span className="tanvox-home-industries-ui-av" style={{ '--a': '#f59e0b' }}>
                L
              </span>
              <b>Loan EMI 7/24</b>
              <span className="tanvox-home-industries-r">−₹14,560</span>
            </div>
          </div>
        </div>
      );

    case 'health':
      return (
        <div className="tanvox-home-industries-ui" style={{ '--c': '#3B82F6' }}>
          <div className="tanvox-home-industries-ui-top">
            <span className="tanvox-home-industries-ui-title">Patient dashboard</span>
            <span className="tanvox-home-industries-ui-pill">
              <i className="tanvox-home-industries-live" />
              Telehealth live
            </span>
          </div>
          <div className="tanvox-home-industries-ui-grid2">
            <div className="tanvox-home-industries-ui-card">
              <span className="tanvox-home-industries-ui-k">Heart rate</span>
              <span className="tanvox-home-industries-ui-v">
                72 <small>bpm</small>
              </span>
              <svg className="tanvox-home-industries-ecg" viewBox="0 0 120 32" preserveAspectRatio="none">
                <polyline points="0,18 18,18 24,18 28,6 33,28 38,14 44,18 62,18 68,18 72,4 77,30 82,14 88,18 120,18" />
              </svg>
            </div>
            <div className="tanvox-home-industries-ui-card">
              <span className="tanvox-home-industries-ui-k">SpO₂</span>
              <span className="tanvox-home-industries-ui-v">
                98<small>%</small>
              </span>
              <div className="tanvox-home-industries-ui-bar">
                <i style={{ '--w': '98%' }} />
              </div>
              <span className="tanvox-home-industries-ui-k">Normal range</span>
            </div>
          </div>
          <div className="tanvox-home-industries-ui-card tanvox-home-industries-ui-appt">
            <span className="tanvox-home-industries-ui-av tanvox-home-industries-lg" style={{ '--a': '#3B82F6' }}>
              AM
            </span>
            <div>
              <b>Dr. A. Mehta · Cardiology</b>
              <span className="tanvox-home-industries-ui-k">Today, 10:30 AM · Video consult</span>
            </div>
            <span className="tanvox-home-industries-ui-btn">Join</span>
          </div>
        </div>
      );

    case 'saas':
      return (
        <div className="tanvox-home-industries-ui" style={{ '--c': '#8B5CF6' }}>
          <div className="tanvox-home-industries-ui-top">
            <span className="tanvox-home-industries-ui-title">Revenue</span>
            <span className="tanvox-home-industries-ui-pill">Last 30 days</span>
          </div>
          <div className="tanvox-home-industries-ui-card">
            <div className="tanvox-home-industries-ui-row-sb">
              <div>
                <span className="tanvox-home-industries-ui-k">MRR</span>
                <span className="tanvox-home-industries-ui-v">$84.2k</span>
              </div>
              <span className="tanvox-home-industries-ui-up">▲ 12.4%</span>
            </div>
            <svg className="tanvox-home-industries-area" viewBox="0 0 200 60" preserveAspectRatio="none">
              <path
                className="tanvox-home-industries-fill"
                d="M0,52 L20,48 L40,50 L60,40 L80,42 L100,32 L120,34 L140,22 L160,24 L180,12 L200,8 L200,60 L0,60Z"
              />
              <path
                className="tanvox-home-industries-line"
                d="M0,52 L20,48 L40,50 L60,40 L80,42 L100,32 L120,34 L140,22 L160,24 L180,12 L200,8"
              />
            </svg>
          </div>
          <div className="tanvox-home-industries-ui-grid2">
            <div className="tanvox-home-industries-ui-card">
              <span className="tanvox-home-industries-ui-k">Active users</span>
              <span className="tanvox-home-industries-ui-v">12,480</span>
              <span className="tanvox-home-industries-ui-up">▲ 860 new</span>
            </div>
            <div className="tanvox-home-industries-ui-card">
              <span className="tanvox-home-industries-ui-k">Churn</span>
              <span className="tanvox-home-industries-ui-v">1.8%</span>
              <span className="tanvox-home-industries-ui-up">▼ 0.4 pts</span>
            </div>
          </div>
        </div>
      );

    case 'commerce':
      return (
        <div className="tanvox-home-industries-ui" style={{ '--c': '#F59E0B' }}>
          <div className="tanvox-home-industries-ui-top">
            <span className="tanvox-home-industries-ui-title">Storefront</span>
            <span className="tanvox-home-industries-ui-pill">Cart · 3</span>
          </div>
          <div className="tanvox-home-industries-ui-grid2">
            <div className="tanvox-home-industries-ui-card tanvox-home-industries-ui-prod">
              <div className="tanvox-home-industries-prod-img tanvox-home-industries-p1">
                <i />
              </div>
              <b>Aero Runner</b>
              <div className="tanvox-home-industries-ui-row-sb">
                <span className="tanvox-home-industries-ui-price">₹3,499</span>
                <span className="tanvox-home-industries-ui-btn tanvox-home-industries-sm">Add</span>
              </div>
            </div>
            <div className="tanvox-home-industries-ui-card tanvox-home-industries-ui-prod">
              <div className="tanvox-home-industries-prod-img tanvox-home-industries-p2">
                <i />
              </div>
              <b>Smart Watch S2</b>
              <div className="tanvox-home-industries-ui-row-sb">
                <span className="tanvox-home-industries-ui-price">₹6,999</span>
                <span className="tanvox-home-industries-ui-btn tanvox-home-industries-sm">Add</span>
              </div>
            </div>
          </div>
          <div className="tanvox-home-industries-ui-card">
            <div className="tanvox-home-industries-ui-row-sb">
              <b>Order #TX-2048</b>
              <span className="tanvox-home-industries-ui-k">Arrives Fri</span>
            </div>
            <div className="tanvox-home-industries-ui-steps">
              <span className="tanvox-home-industries-on">Placed</span>
              <span className="tanvox-home-industries-on">Packed</span>
              <span className="tanvox-home-industries-on tanvox-home-industries-cur">Shipped</span>
              <span>Delivered</span>
            </div>
          </div>
        </div>
      );

    case 'edu':
      return (
        <div className="tanvox-home-industries-ui" style={{ '--c': '#10B981' }}>
          <div className="tanvox-home-industries-ui-top">
            <span className="tanvox-home-industries-ui-title">My learning</span>
            <span className="tanvox-home-industries-ui-pill">🔥 12-day streak</span>
          </div>
          <div className="tanvox-home-industries-ui-card tanvox-home-industries-ui-courses">
            <div>
              <div className="tanvox-home-industries-ui-row-sb">
                <b>Full-Stack Development</b>
                <span className="tanvox-home-industries-ui-k">Module 4/8</span>
              </div>
              <div className="tanvox-home-industries-ui-bar">
                <i style={{ '--w': '50%' }} />
              </div>
            </div>
            <div>
              <div className="tanvox-home-industries-ui-row-sb">
                <b>UI Design Basics</b>
                <span className="tanvox-home-industries-ui-k">Module 7/9</span>
              </div>
              <div className="tanvox-home-industries-ui-bar">
                <i style={{ '--w': '78%' }} />
              </div>
            </div>
          </div>
          <div className="tanvox-home-industries-ui-grid2">
            <div className="tanvox-home-industries-ui-card tanvox-home-industries-ui-ring-card">
              <svg className="tanvox-home-industries-ui-ring" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.9" />
                <circle className="tanvox-home-industries-val" cx="18" cy="18" r="15.9" style={{ '--p': 76 }} />
              </svg>
              <div>
                <span className="tanvox-home-industries-ui-v">76%</span>
                <span className="tanvox-home-industries-ui-k">Quiz score</span>
              </div>
            </div>
            <div className="tanvox-home-industries-ui-card">
              <span className="tanvox-home-industries-ui-k">Next class</span>
              <b>Data Structures</b>
              <span className="tanvox-home-industries-ui-k">Today · 4:00 PM</span>
            </div>
          </div>
        </div>
      );

    case 'factory':
      return (
        <div className="tanvox-home-industries-ui" style={{ '--c': '#0891B2' }}>
          <div className="tanvox-home-industries-ui-top">
            <span className="tanvox-home-industries-ui-title">Plant floor · Line A</span>
            <span className="tanvox-home-industries-ui-pill">
              <i className="tanvox-home-industries-live" />
              Running
            </span>
          </div>
          <div className="tanvox-home-industries-ui-grid2">
            <div className="tanvox-home-industries-ui-card tanvox-home-industries-ui-gauge">
              <svg viewBox="0 0 100 56">
                <path className="tanvox-home-industries-g-bg" d="M8,50 A42,42 0 0 1 92,50" />
                <path className="tanvox-home-industries-g-val" d="M8,50 A42,42 0 0 1 92,50" style={{ '--p': 87 }} />
              </svg>
              <span className="tanvox-home-industries-ui-v">87%</span>
              <span className="tanvox-home-industries-ui-k">OEE</span>
            </div>
            <div className="tanvox-home-industries-ui-card">
              <span className="tanvox-home-industries-ui-k">Units today</span>
              <span className="tanvox-home-industries-ui-v">3,412</span>
              <span className="tanvox-home-industries-ui-up">▲ 6% vs target</span>
              <div className="tanvox-home-industries-ui-machines">
                <i />
                <i />
                <i />
                <i className="tanvox-home-industries-warn" />
                <i />
              </div>
            </div>
          </div>
          <div className="tanvox-home-industries-ui-card tanvox-home-industries-ui-courses">
            <div>
              <div className="tanvox-home-industries-ui-row-sb">
                <b>Steel coils</b>
                <span className="tanvox-home-industries-ui-k">72%</span>
              </div>
              <div className="tanvox-home-industries-ui-bar">
                <i style={{ '--w': '72%' }} />
              </div>
            </div>
            <div>
              <div className="tanvox-home-industries-ui-row-sb">
                <b>Bearings</b>
                <span className="tanvox-home-industries-ui-k tanvox-home-industries-warn-t">Low · 24%</span>
              </div>
              <div className="tanvox-home-industries-ui-bar tanvox-home-industries-warn">
                <i style={{ '--w': '24%' }} />
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="tanvox-home-industries-ui" style={{ '--c': '#DB2777' }}>
          <div className="tanvox-home-industries-ui-top">
            <span className="tanvox-home-industries-ui-title">Access control</span>
            <span className="tanvox-home-industries-ui-pill">Zero Trust</span>
          </div>
          <div className="tanvox-home-industries-ui-card tanvox-home-industries-ui-list">
            <div className="tanvox-home-industries-ui-li">
              <span className="tanvox-home-industries-ui-av" style={{ '--a': '#6366f1' }}>
                FA
              </span>
              <b>Finance Admin</b>
              <span className="tanvox-home-industries-r tanvox-home-industries-tag tanvox-home-industries-ok">MFA ✓</span>
            </div>
            <div className="tanvox-home-industries-ui-li">
              <span className="tanvox-home-industries-ui-av" style={{ '--a': '#0891b2' }}>
                FO
              </span>
              <b>Field Officer</b>
              <span className="tanvox-home-industries-r tanvox-home-industries-tag tanvox-home-industries-ok">SSO ✓</span>
            </div>
            <div className="tanvox-home-industries-ui-li">
              <span className="tanvox-home-industries-ui-av" style={{ '--a': '#9ca3af' }}>
                CT
              </span>
              <b>Contractor</b>
              <span className="tanvox-home-industries-r tanvox-home-industries-tag tanvox-home-industries-bad">Blocked</span>
            </div>
          </div>
          <div className="tanvox-home-industries-ui-grid2">
            <div className="tanvox-home-industries-ui-card">
              <span className="tanvox-home-industries-ui-k">Threats blocked</span>
              <span className="tanvox-home-industries-ui-v">1,204</span>
              <span className="tanvox-home-industries-ui-up">This month</span>
            </div>
            <div className="tanvox-home-industries-ui-card">
              <span className="tanvox-home-industries-ui-k">Audit score</span>
              <span className="tanvox-home-industries-ui-v">A+</span>
              <span className="tanvox-home-industries-ui-up">ISO 27001 ready</span>
            </div>
          </div>
        </div>
      );
  }
}
